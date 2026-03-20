/**
 * Notes Controller
 * Handles note CRUD operations, stars, and comments
 */

const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const Note = require('../models/Note');
const User = require('../models/User');

/**
 * Upload a new note
 * POST /api/notes/upload
 */
exports.uploadNote = async (req, res) => {
  try {
    const { title, subject, description } = req.body;
    const file = req.file;

    // Validation
    if (!title || !subject) {
      if (file) fs.unlinkSync(file.path);
      return res.status(400).json({ message: 'Title and subject are required' });
    }

    if (!file) {
      return res.status(400).json({ message: 'PDF file is required' });
    }

    // Validate file type
    if (file.mimetype !== 'application/pdf') {
      fs.unlinkSync(file.path);
      return res.status(400).json({ message: 'Only PDF files are allowed' });
    }

    // Create note document
    const note = await Note.create({
      institutionId: req.user.institutionId,
      userId: req.user.id,
      title,
      subject,
      description: description || '',
      pdfUrl: `/uploads/${file.filename}`,
      fileName: file.originalname,
      fileSize: file.size,
      shareToken: uuidv4(),
    });

    res.status(201).json({
      message: 'Note uploaded successfully',
      note: {
        id: note._id,
        title: note.title,
        subject: note.subject,
        pdfUrl: note.pdfUrl,
        shareToken: note.shareToken,
      },
    });
  } catch (error) {
    if (req.file) fs.unlinkSync(req.file.path);
    console.error('Upload error:', error);
    res.status(500).json({ message: 'Failed to upload note' });
  }
};

/**
 * Get all notes for current institution
 * GET /api/notes
 */
exports.getNotes = async (req, res) => {
  try {
    const { subject, search, page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    // Build query
    const query = { institutionId: req.user.institutionId, isPublic: true };

    if (subject) {
      query.subject = subject;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } },
      ];
    }

    // Get total count
    const total = await Note.countDocuments(query);

    // Get notes with pagination
    const notes = await Note.find(query)
      .populate('userId', 'username firstName lastName')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({
      notes: notes.map(note => ({
        id: note._id,
        title: note.title,
        subject: note.subject,
        description: note.description,
        pdfUrl: note.pdfUrl,
        coverImage: note.coverImage,
        stars: note.stars.length,
        views: note.views,
        author: {
          id: note.userId._id,
          username: note.userId.username,
          name: `${note.userId.firstName} ${note.userId.lastName}`,
        },
        createdAt: note.createdAt,
      })),
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get notes error:', error);
    res.status(500).json({ message: 'Failed to fetch notes' });
  }
};

/**
 * Get single note by ID
 * GET /api/notes/:id
 */
exports.getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id)
      .populate('userId', 'username firstName lastName profileImage batch department')
      .populate('stars', 'username');

    if (!note || !note.isPublic) {
      return res.status(404).json({ message: 'Note not found' });
    }

    // Increment view count
    note.views += 1;
    await note.save();

    res.status(200).json({
      note: {
        id: note._id,
        title: note.title,
        subject: note.subject,
        description: note.description,
        pdfUrl: note.pdfUrl,
        coverImage: note.coverImage,
        fileName: note.fileName,
        fileSize: note.fileSize,
        stars: note.stars.length,
        views: note.views,
        author: {
          id: note.userId._id,
          username: note.userId.username,
          name: `${note.userId.firstName} ${note.userId.lastName}`,
          image: note.userId.profileImage,
          batch: note.userId.batch,
          department: note.userId.department,
        },
        createdAt: note.createdAt,
      },
    });
  } catch (error) {
    console.error('Get note error:', error);
    res.status(500).json({ message: 'Failed to fetch note' });
  }
};

/**
 * Star/Like a note
 * POST /api/notes/:id/star
 */
exports.starNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    const userId = req.user.id;
    const isStarred = note.stars.includes(userId);

    if (isStarred) {
      // Remove star
      note.stars = note.stars.filter(id => id.toString() !== userId);
    } else {
      // Add star
      note.stars.push(userId);
    }

    await note.save();

    res.status(200).json({
      message: isStarred ? 'Star removed' : 'Note starred',
      stars: note.stars.length,
      isStarred: !isStarred,
    });
  } catch (error) {
    console.error('Star note error:', error);
    res.status(500).json({ message: 'Failed to star note' });
  }
};

/**
 * Get user's notes
 * GET /api/notes/user/:userId
 */
exports.getUserNotes = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const total = await Note.countDocuments({
      userId: req.params.userId,
      isPublic: true,
    });

    const notes = await Note.find({
      userId: req.params.userId,
      isPublic: true,
    })
      .populate('userId', 'username firstName lastName')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({
      notes: notes.map(note => ({
        id: note._id,
        title: note.title,
        subject: note.subject,
        description: note.description,
        pdfUrl: note.pdfUrl,
        stars: note.stars.length,
        views: note.views,
        createdAt: note.createdAt,
      })),
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get user notes error:', error);
    res.status(500).json({ message: 'Failed to fetch user notes' });
  }
};

/**
 * Delete a note (only by owner)
 * DELETE /api/notes/:id
 */
exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    // Check if user is owner
    if (note.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this note' });
    }

    // Delete PDF file
    const filePath = path.join(__dirname, '..', note.pdfUrl);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await Note.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Note deleted successfully' });
  } catch (error) {
    console.error('Delete note error:', error);
    res.status(500).json({ message: 'Failed to delete note' });
  }
};

/**
 * Get subjects list
 * GET /api/notes/subjects
 */
exports.getSubjects = async (req, res) => {
  try {
    const subjects = await Note.distinct('subject', {
      institutionId: req.user.institutionId,
      isPublic: true,
    });

    res.status(200).json({ subjects: subjects.sort() });
  } catch (error) {
    console.error('Get subjects error:', error);
    res.status(500).json({ message: 'Failed to fetch subjects' });
  }
};
