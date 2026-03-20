/**
 * Comments Routes
 */

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  addComment,
  getComments,
  deleteComment,
} = require('../controllers/commentsController');

// Public routes
router.get('/:noteId', getComments);

// Protected routes
router.post('/', authMiddleware, addComment);
router.delete('/:id', authMiddleware, deleteComment);

module.exports = router;
