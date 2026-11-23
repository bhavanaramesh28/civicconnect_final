// routes/auth.js - register, login, admin login, logout, current user.
const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../database');

const router = express.Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Saves the user in the session (a new session id each login stops session fixation).
function startSession(req, res, user) {
  req.session.regenerate((err) => {
    if (err) return res.status(500).json({ error: 'Could not start your session.' });
    req.session.user = { id: user.id, name: user.name, email: user.email, role: user.role };
    res.json({ message: 'Logged in successfully.', user: req.session.user });
  });
}

// POST /api/auth/register
router.post('/register', (req, res) => {
  const name = (req.body.name || '').trim();
  const email = (req.body.email || '').trim().toLowerCase();
  const password = req.body.password || '';

  if (name.length < 2 || name.length > 60) return res.status(400).json({ error: 'Name must be 2 to 60 characters.' });
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
  if (password.length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters.' });
  if (db.prepare('SELECT id FROM users WHERE email = ?').get(email)) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }

  db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)')
    .run(name, email, bcrypt.hashSync(password, 10), 'citizen');
  res.status(201).json({ message: 'Account created. You can log in now.' });
});

// Shared login logic. expectedRole keeps citizen and admin logins separate.
function login(expectedRole) {
  return (req, res) => {
    const email = (req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required.' });

    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user || !bcrypt.compareSync(password, user.password_hash)) {
      return res.status(401).json({ error: 'Incorrect email or password.' });
    }
    if (user.role !== expectedRole) {
      return res.status(403).json({
        error: expectedRole === 'admin' ? 'This account is not an administrator.' : 'Administrators must use the admin login page.'
      });
    }
    startSession(req, res, user);
  };
}

router.post('/login', login('citizen'));
router.post('/admin-login', login('admin'));

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.json({ message: 'Logged out.' });
  });
});

// GET /api/auth/me - lets the frontend know who is logged in
router.get('/me', (req, res) => {
  res.json({ user: req.session.user || null });
});

module.exports = router;
