// routes/complaints.js - citizen complaint endpoints.
const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const db = require('../database');
const { requireCitizen, requireLogin } = require('../middleware/auth');
const { handleUpload } = require('../middleware/upload');

const router = express.Router();

const CATEGORIES = ['Road damage', 'Garbage collection', 'Water supply', 'Streetlight problems',
  'Drainage problems', 'Traffic issues', 'Other civic problems'];

// Makes IDs like CC-2026-4F9A2C and checks that the ID is not already used.
function newComplaintId() {
  const exists = db.prepare('SELECT 1 FROM complaints WHERE complaint_id = ?');
  let id;
  do {
    id = `CC-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  } while (exists.get(id));
  return id;
}

// POST /api/complaints - submit a new complaint (citizens only)
router.post('/', requireCitizen, handleUpload, (req, res) => {
  const category = (req.body.category || '').trim();
  const title = (req.body.title || '').trim();
  const description = (req.body.description || '').trim();
  const location = (req.body.location || '').trim();

  let error = null;
  if (!CATEGORIES.includes(category)) error = 'Please choose a valid category.';
  else if (title.length < 5 || title.length > 100) error = 'Title must be 5 to 100 characters.';
  else if (description.length < 10 || description.length > 1000) error = 'Description must be 10 to 1000 characters.';
  else if (location.length < 3 || location.length > 150) error = 'Location must be 3 to 150 characters.';

  if (error) {
    if (req.file) fs.unlink(req.file.path, () => {}); // do not keep the image of a rejected form
    return res.status(400).json({ error });
  }

  const complaintId = newComplaintId();
  db.prepare(`INSERT INTO complaints (complaint_id, user_id, category, title, description, location, image)
              VALUES (?, ?, ?, ?, ?, ?, ?)`)
    .run(complaintId, req.session.user.id, category, title, description, location, req.file ? req.file.filename : null);

  res.status(201).json({ message: 'Complaint submitted successfully.', complaintId });
});

// GET /api/complaints/mine - the logged-in citizen's complaints
router.get('/mine', requireLogin, (req, res) => {
  const rows = db.prepare('SELECT * FROM complaints WHERE user_id = ? ORDER BY created_at DESC, id DESC')
    .all(req.session.user.id);
  res.json({ complaints: rows });
});

// GET /api/complaints/track/:complaintId - anyone with the ID can see its status
router.get('/track/:complaintId', (req, res) => {
  const row = db.prepare(`SELECT complaint_id, category, title, description, location, image, status,
                                 admin_response, created_at, updated_at
                          FROM complaints WHERE complaint_id = ?`)
    .get(req.params.complaintId.trim().toUpperCase());
  if (!row) return res.status(404).json({ error: 'No complaint found with that ID.' });
  res.json({ complaint: row });
});

module.exports = router;
