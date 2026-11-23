// routes/public.js - endpoints that need no login: homepage stats and the contact form.
const express = require('express');
const db = require('../database');

const router = express.Router();

router.get('/stats', (req, res) => {
  const n = (sql) => db.prepare(sql).get().n;
  res.json({
    total: n('SELECT COUNT(*) AS n FROM complaints'),
    resolved: n("SELECT COUNT(*) AS n FROM complaints WHERE status = 'Resolved'"),
    inProgress: n("SELECT COUNT(*) AS n FROM complaints WHERE status = 'In Progress'"),
    citizens: n("SELECT COUNT(*) AS n FROM users WHERE role = 'citizen'")
  });
});

router.post('/contact', (req, res) => {
  const name = (req.body.name || '').trim();
  const email = (req.body.email || '').trim();
  const message = (req.body.message || '').trim();
  if (name.length < 2) return res.status(400).json({ error: 'Please enter your name.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
  if (message.length < 10 || message.length > 1000) return res.status(400).json({ error: 'Message must be 10 to 1000 characters.' });

  db.prepare('INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)').run(name, email, message);
  res.status(201).json({ message: 'Thanks! Your message has been received.' });
});

module.exports = router;
