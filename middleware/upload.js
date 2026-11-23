// middleware/upload.js - Multer setup that validates and stores complaint images.
const multer = require('multer');
const path = require('path');
const crypto = require('crypto');

const ALLOWED_TYPES = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif' };
const MAX_SIZE = 3 * 1024 * 1024; // 3 MB

const storage = multer.diskStorage({
  destination: path.join(__dirname, '..', 'uploads'),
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

module.exports = { handleUpload };
