
const express = require('express');
const { body, param, query, validationResult } = require('express-validator');

const router = express.Router();

const {
  createTask,
  getTasks,
  getTaskStats,
  getTaskById,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

const { protect } = require('../middleware/authMiddleware');

// Return validation errors in a consistent format
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors: errors.array().map(error => ({
        field: error.path,
        message: error.msg
      }))
    });
  }

  next();
};

// All task routes require authentication
router.use(protect);

// Task statistics
router.get('/stats', getTaskStats);

// Create task
router.post(
  '/',
  [
    body('title')
      .trim()
      .notEmpty().withMessage('Task title is required.')
      .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters.'),

    body('description')
      .optional()
      .isString().withMessage('Description must be text.')
      .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters.'),

    body('priority')
      .optional()
      .isIn(['Low', 'Medium', 'High']).withMessage('Invalid priority.'),

    body('status')
      .optional()
      .isIn(['Pending', 'In Progress', 'Completed']).withMessage('Invalid status.'),

    body('category')
      .optional()
      .isString().withMessage('Category must be text.')
      .isLength({ max: 50 }).withMessage('Category cannot exceed 50 characters.'),

    body('dueDate')
      .optional({ values: 'falsy' })
      .isISO8601().withMessage('Due date must be a valid date.')
  ],
  validateRequest,
  createTask
);

// Get tasks with search and filters
router.get(
  '/',
  [
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be at least 1.'),
    query('limit').optional().isInt({ min: 1, max: 50 }).withMessage('Limit must be between 1 and 50.'),
    query('status').optional().isIn(['Pending', 'In Progress', 'Completed']).withMessage('Invalid status filter.'),
    query('priority').optional().isIn(['Low', 'Medium', 'High']).withMessage('Invalid priority filter.')
  ],
  validateRequest,
  getTasks
);

// Get one task
router.get('/:id', param('id').isMongoId().withMessage('Invalid task ID.'), validateRequest, getTaskById);

// Update task
router.put(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid task ID.'),

    body('title')
      .optional()
      .trim()
      .notEmpty().withMessage('Title cannot be empty.')
      .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters.'),

    body('description')
      .optional()
      .isString().withMessage('Description must be text.')
      .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters.'),

    body('priority')
      .optional()
      .isIn(['Low', 'Medium', 'High']).withMessage('Invalid priority.'),

    body('status')
      .optional()
      .isIn(['Pending', 'In Progress', 'Completed']).withMessage('Invalid status.'),

    body('category')
      .optional()
      .isString().withMessage('Category must be text.')
      .isLength({ max: 50 }).withMessage('Category cannot exceed 50 characters.'),

    body('dueDate')
      .optional({ values: 'falsy' })
      .isISO8601().withMessage('Due date must be a valid date.')
  ],
  validateRequest,
  updateTask
);

// Delete task
router.delete(
  '/:id',
  param('id').isMongoId().withMessage('Invalid task ID.'),
  validateRequest,
  deleteTask
);

module.exports = router;
