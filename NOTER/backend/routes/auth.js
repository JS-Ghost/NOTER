/**
 * Authentication Routes
 */

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  register,
  login,
  getProfile,
  getInstitutions,
} = require('../controllers/authController');

// Public routes
router.post('/register', register);
router.post('/login', login);
router.get('/institutions', getInstitutions);

// Protected routes
router.get('/profile', authMiddleware, getProfile);

module.exports = router;
