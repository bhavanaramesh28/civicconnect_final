// server.js - starts the Express app and connects everything together.
const express = require('express');
const session = require('express-session');
const path = require('path');
const fs = require('fs');
require('./database'); // opening the file creates the tables

const app = express();
const PORT = process.env.PORT || 3000;

fs.mkdirSync(path.join(__dirname, 'uploads'), { recursive: true });

// Read JSON and form bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sessions: a cookie that remembers who is logged in (2 hours)
app.use(session({
  secret: process.env.SESSION_SECRET || 'change-this-secret-before-deploying',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 2 * 60 * 60 * 1000 }
}));

// Page guards: redirect visitors away from pages they may not open.
function guardPage(role) {
  return (req, res, next) => {
    const user = req.session.user;
    if (role === 'admin') {
      if (!user || user.role !== 'admin') return res.redirect('/admin-login');
    } else {
      if (!user) return res.redirect('/login');
      if (user.role === 'admin') return res.redirect('/admin');
    }
    next();
  };
}

// Friendly dedicated routes for every page: typing /home, /track, /admin, etc. loads that specific page
app.get(['/', '/home', '/index', '/home.html', '/index.html'], (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get(['/track', '/track.html'], (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'track.html'));
});

app.get(['/report', '/report.html'], guardPage('citizen'), (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'report.html'));
});

app.get(['/my-complaints', '/my-complaints.html', '/citizen', '/citizen-portal'], guardPage('citizen'), (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'my-complaints.html'));
});

app.get(['/admin', '/admin-dashboard', '/admin-dashboard.html', '/dashboard'], guardPage('admin'), (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin-dashboard.html'));
});

app.get(['/admin-login', '/admin-login.html'], (req, res) => {
  if (req.session.user && req.session.user.role === 'admin') return res.redirect('/admin');
  res.sendFile(path.join(__dirname, 'public', 'admin-login.html'));
});

app.get(['/login', '/login.html'], (req, res) => {
  if (req.session.user) {
    return res.redirect(req.session.user.role === 'admin' ? '/admin' : '/my-complaints');
  }
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.get(['/register', '/register.html'], (req, res) => {
  if (req.session.user) {
    return res.redirect(req.session.user.role === 'admin' ? '/admin' : '/my-complaints');
  }
  res.sendFile(path.join(__dirname, 'public', 'register.html'));
});

app.get(['/about', '/about.html'], (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get(['/contact', '/contact.html'], (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// API routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/complaints', require('./routes/complaints'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api', require('./routes/public'));

// Static files: the website and uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname, 'public')));

// Unknown API URL -> JSON 404
app.use('/api', (req, res) => res.status(404).json({ error: 'API route not found.' }));

// Central error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server.' });
});

app.listen(PORT, () => console.log(`CivicConnect running at http://localhost:${PORT}`));
