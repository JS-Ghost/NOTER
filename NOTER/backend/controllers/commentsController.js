/**
 * Comments Controller
 * Handles comment operations on notes
 */

const Comment = require('../models/Comment');
const Note = require('../models/Note');

/**
 * Add a comment to a note
 * POST /api/comments
 */
exports.addComment = async (req, res) => {
  try {
    const { noteId, text } = req.body;

    // Validation
    if (!noteId || !text || text.trim() === '') {
      return res.status(400).json({ message: 'noteId and text are required' });
    }

    // Check if note exists
    const note = await Note.findById(noteId);
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    // Create comment
    const comment = await Comment.create({
      noteId,
      userId: req.user.id,
      text: text.trim(),
    });

    // Populate user info
    await comment.populate('userId', 'username firstName lastName profileImage');

    res.status(201).json({
      message: 'Comment added successfully',
      comment: {
        id: comment._id,
        text: comment.text,
        user: {
          id: comment.userId._id,
          username: comment.userId.username,
          name: `${comment.userId.firstName} ${comment.userId.lastName}`,
          image: comment.userId.profileImage,
        },
        createdAt: comment.createdAt,
      },
    });
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({ message: 'Failed to add comment' });
  }
};

/**
 * Get comments for a note
 * GET /api/comments/:noteId
 */
exports.getComments = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    // Get total count
    const total = await Comment.countDocuments({ noteId: req.params.noteId });

    // Get comments
    const comments = await Comment.find({ noteId: req.params.noteId })
      .populate('userId', 'username firstName lastName profileImage')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({
      comments: comments.map(comment => ({
        id: comment._id,
        text: comment.text,
        user: {
          id: comment.userId._id,
          username: comment.userId.username,
          name: `${comment.userId.firstName} ${comment.userId.lastName}`,
          image: comment.userId.profileImage,
        },
        createdAt: comment.createdAt,
      })),
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({ message: 'Failed to fetch comments' });
  }
};

/**
 * Delete a comment (only by owner)
 * DELETE /api/comments/:id
 */
exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    // Check if user is owner
    if (comment.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this comment' });
    }

    await Comment.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Comment deleted successfully' });
  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json({ message: 'Failed to delete comment' });
  }
};
