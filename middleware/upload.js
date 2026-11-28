// middleware/upload.js - Multer setup that validates and stores complaint images.
const multer = require('multer');
const path = require('path');
const crypto = require('crypto');
const os = require('os');
const fs = require('fs');

const ALLOWED_TYPES = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif' };
const MAX_SIZE = 3 * 1024 * 1024; // 3 MB

// On Vercel, the filesystem is read-only; save uploads in /tmp
const isVercel = Boolean(process.env.VERCEL);
const uploadDir = isVercel
  ? path.join(os.tmpdir(), 'civicconnect_uploads')
  : path.join(__dirname, '..', 'uploads');

try {
  fs.mkdirSync(uploadDir, { recursive: true });
} catch (e) {
  console.warn('Could not create upload directory:', e.message);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  // Random file name so users can never overwrite each other's files.
  filename: (req, file, cb) => cb(null, crypto.randomBytes(12).toString('hex') + ALLOWED_TYPES[file.mimetype])
});

const upload = multer({
  storage,
  limits: { fileSize: MAX_SIZE, files: 1 },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_TYPES[file.mimetype]) return cb(new Error('Only JPG, PNG, WEBP or GIF images are allowed.'));
    cb(null, true);
  }
});

// Wrapper so upload errors become a friendly JSON message instead of a crash.
function handleUpload(req, res, next) {
  upload.single('image')(req, res, (err) => {
    if (!err) return next();
    const message = err.code === 'LIMIT_FILE_SIZE' ? 'Image is too large. Maximum size is 3 MB.' : err.message;
    res.status(400).json({ error: message });
  });
}

module.exports = { handleUpload, uploadDir };
