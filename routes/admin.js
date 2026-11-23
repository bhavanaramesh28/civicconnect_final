// routes/admin.js - every route here needs an admin session.
const express = require('express');
const db = require('../database');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();
router.use(requireAdmin); // protects ALL routes in this file

const STATUSES = ['Pending', 'In Progress', 'Resolved'];

// GET /api/admin/stats - numbers for the dashboard cards
router.get('/stats', (req, res) => {
  const count = (status) => db.prepare('SELECT COUNT(*) AS n FROM complaints WHERE status = ?').get(status).n;
  res.json({
    total: db.prepare('SELECT COUNT(*) AS n FROM complaints').get().n,
    pending: count('Pending'),
    inProgress: count('In Progress'),
    resolved: count('Resolved')
  });
});

// GET /api/admin/complaints?search=CC-2026&category=Road damage&status=Pending
router.get('/complaints', (req, res) => {
  const { search = '', category = '', status = '' } = req.query;
  const where = [];
  const params = [];
  if (search.trim()) { where.push('c.complaint_id LIKE ?'); params.push(`%${search.trim()}%`); }
  if (category) { where.push('c.category = ?'); params.push(category); }
  if (status) { where.push('c.status = ?'); params.push(status); }

  const sql = `SELECT c.*, u.name AS citizen_name, u.email AS citizen_email
               FROM complaints c JOIN users u ON u.id = c.user_id
               ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
               ORDER BY c.created_at DESC, c.id DESC`;
  res.json({ complaints: db.prepare(sql).all(...params) });
});

// PUT /api/admin/complaints/:complaintId - change status and/or write a response
router.put('/complaints/:complaintId', (req, res) => {
  const status = req.body.status;
  const response = (req.body.admin_response || '').trim();

  if (!STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status.' });
  if (response.length > 1000) return res.status(400).json({ error: 'Response must be 1000 characters or less.' });

  const result = db.prepare(`UPDATE complaints SET status = ?, admin_response = ?, updated_at = datetime('now')
                             WHERE complaint_id = ?`)
    .run(status, response || null, req.params.complaintId);
  if (result.changes === 0) return res.status(404).json({ error: 'Complaint not found.' });
  res.json({ message: 'Complaint updated.' });
});

module.exports = router;
