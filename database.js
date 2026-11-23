// database.js - opens the SQLite file, creates tables and seeds the admin account.
let Database;
try {
  Database = require('better-sqlite3');
} catch {
  const { DatabaseSync } = require('node:sqlite');
  Database = class extends DatabaseSync {
    constructor(file, options) {
      if (options) super(file, options);
      else super(file);
    }
    prepare(sql) {
      const stmt = super.prepare(sql);
      const origRun = stmt.run.bind(stmt);
      const origGet = stmt.get.bind(stmt);
      const origAll = stmt.all.bind(stmt);
      const sanitize = (params) => params.map((p) => (p === undefined ? null : p));
      stmt.run = (...params) => origRun(...sanitize(params));
      stmt.get = (...params) => origGet(...sanitize(params));
      stmt.all = (...params) => origAll(...sanitize(params));
      return stmt;
    }
    pragma(sql) {
      return this.exec(`PRAGMA ${sql};`);
    }
  };
}
const bcrypt = require('bcryptjs');
const path = require('path');

// The database is one file. It is created automatically the first time you run the server.
const db = new Database(path.join(__dirname, 'civicconnect.db'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON'); // makes the user -> complaints relationship enforced

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    name          TEXT NOT NULL,
    email         TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role          TEXT NOT NULL DEFAULT 'citizen' CHECK (role IN ('citizen','admin'))
  );

  CREATE TABLE IF NOT EXISTS complaints (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    complaint_id   TEXT NOT NULL UNIQUE,
    user_id        INTEGER NOT NULL,
    category       TEXT NOT NULL,
    title          TEXT NOT NULL,
    description    TEXT NOT NULL,
    location       TEXT NOT NULL,
    image          TEXT,
    status         TEXT NOT NULL DEFAULT 'Pending'
                   CHECK (status IN ('Pending','In Progress','Resolved')),
    admin_response TEXT,
    created_at     TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at     TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS contact_messages (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT NOT NULL,
    email      TEXT NOT NULL,
    message    TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

// Create a default admin the first time only.
const ADMIN_EMAIL = 'admin@civicconnect.com';
const ADMIN_PASSWORD = 'Admin@123';
if (!db.prepare('SELECT id FROM users WHERE role = ?').get('admin')) {
  db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)')
    .run('CivicConnect Admin', ADMIN_EMAIL, bcrypt.hashSync(ADMIN_PASSWORD, 10), 'admin');
  console.log(`Default admin created -> ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
}

module.exports = db;
