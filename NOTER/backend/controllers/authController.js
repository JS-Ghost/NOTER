/**
 * Authentication Controller
 * Handles user registration and login
 */

const jwt = require('jwt-simple');
const User = require('../models/User');
const Institution = require('../models/Institution');

/**
 * Register new user
 * POST /api/auth/register
 */
exports.register = async (req, res) => {
  try {
    const { 
      institutionName, 
      studentId, 
      email, 
      username, 
      password, 
      department, 
      batch,
      firstName,
      lastName,
    } = req.body;

    // Validation
    if (!institutionName || !studentId || !email || !username || !password || !department || !batch) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Validate email format
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    // Check if username already exists
    const existingUser = await User.findOne({ username: username.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ message: 'Username already taken' });
    }

    // Find or create institution
    let institution = await Institution.findOne({ name: institutionName.toLowerCase() });
    
    if (!institution) {
      institution = await Institution.create({
        name: institutionName.toLowerCase(),
        displayName: institutionName,
      });
    }

    // Check if student ID is unique in this institution
    const existingStudent = await User.findOne({
      institutionId: institution._id,
      studentId: studentId,
    });

    if (existingStudent) {
      return res.status(400).json({ 
        message: 'Student ID already exists in this institution' 
      });
    }

    // Create new user
    const user = await User.create({
      institutionId: institution._id,
      studentId,
      email,
      username: username.toLowerCase(),
      password,
      department,
      batch,
      firstName: firstName || '',
      lastName: lastName || '',
    });

    // Generate JWT token
    const token = jwt.encode({
      id: user._id,
      username: user.username,
      email: user.email,
      institutionId: user.institutionId,
    }, process.env.JWT_SECRET);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        department: user.department,
        batch: user.batch,
        institutionId: user.institutionId,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: error.message || 'Registration failed' });
  }
};

/**
 * Login user
 * POST /api/auth/login
 */
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validation
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password required' });
    }

    // Find user
    const user = await User.findOne({ username: username.toLowerCase() }).populate('institutionId');

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isPasswordValid = await user.matchPassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.encode({
      id: user._id,
      username: user.username,
      email: user.email,
      institutionId: user.institutionId,
    }, process.env.JWT_SECRET);

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        department: user.department,
        batch: user.batch,
        institutionId: user.institutionId,
        institution: user.institutionId.displayName,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Login failed' });
  }
};

/**
 * Get current user profile
 * GET /api/auth/profile
 */
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('institutionId');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        department: user.department,
        batch: user.batch,
        studentId: user.studentId,
        profileImage: user.profileImage,
        bio: user.bio,
        institutionId: user.institutionId._id,
        institution: user.institutionId.displayName,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch profile' });
  }
};

/**
 * Get all institutions (for registration form)
 * GET /api/auth/institutions
 */
exports.getInstitutions = async (req, res) => {
  try {
    const institutions = await Institution.find().sort({ displayName: 1 });
    res.status(200).json({ institutions });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch institutions' });
  }
};
