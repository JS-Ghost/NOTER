/**
 * Notes Routes
 */

const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  uploadNote,
  getNotes,
  getNoteById,
  starNote,
  getUserNotes,
  deleteNote,
  getSubjects,
} = require('../controllers/notesController');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.random().toString(36).substring(7)}.pdf`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: process.env.FILE_UPLOAD_LIMIT || 10485760, // 10MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== 'application/pdf') {
      return cb(new Error('Only PDF files are allowed'));
    }
    cb(null, true);
  },
});

// Public routes
router.get('/', authMiddleware, getNotes);
router.get('/subjects', authMiddleware, getSubjects);
router.get('/:id', getNoteById);
router.get('/user/:userId', getUserNotes);

// Protected routes
router.post('/upload', authMiddleware, upload.single('pdf'), uploadNote);
router.post('/:id/star', authMiddleware, starNote);
router.delete('/:id', authMiddleware, deleteNote);

module.exports = router;
