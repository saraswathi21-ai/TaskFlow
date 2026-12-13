
const Task = require('../models/Task');

// @desc    Create a task
// @route   POST /api/tasks
const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      priority,
      status,
      category,
      dueDate
    } = req.body;

    const task = await Task.create({
      title,
      description,
      priority,
      status,
      category,
      dueDate: dueDate || null,
      user: req.user._id
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully.',
      task
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create task.'
    });
  }
};

// @desc    Get all tasks with search, filters and pagination
// @route   GET /api/tasks
const getTasks = async (req, res) => {
  try {
    const {
      search = '',
      status,
      priority,
      sortBy = 'createdAt',
      order = 'desc',
      page = 1,
      limit = 10
    } = req.query;

    const filter = { user: req.user._id };

    if (search.trim()) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.title = {
        $regex: escapedSearch,
        $options: 'i'
      };
    }

    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    const allowedSortFields = [
      'createdAt',
      'dueDate',
      'title',
      'priority'
    ];

    const safeSortBy = allowedSortFields.includes(sortBy)
      ? sortBy
      : 'createdAt';

    const safeOrder = order === 'asc' ? 1 : -1;

    const currentPage = Math.max(1, Number(page) || 1);
    const currentLimit = Math.min(50, Math.max(1, Number(limit) || 10));

    const total = await Task.countDocuments(filter);

    const tasks = await Task.find(filter)
      .sort({ [safeSortBy]: safeOrder })
      .skip((currentPage - 1) * currentLimit)
      .limit(currentLimit);

    res.status(200).json({
      success: true,
      count: tasks.length,
      total,
      page: currentPage,
      totalPages: Math.ceil(total / currentLimit),
      tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tasks.'
    });
  }
};

// @desc    Get task statistics
// @route   GET /api/tasks/stats
const getTaskStats = async (req, res) => {
  try {
    const stats = await Task.aggregate([
      {
        $match: {
          user: req.user._id
        }
      },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const result = {
      total: 0,
      pending: 0,
      inProgress: 0,
      completed: 0
    };

    stats.forEach(item => {
      result.total += item.count;

      if (item._id === 'Pending') {
        result.pending = item.count;
      } else if (item._id === 'In Progress') {
        result.inProgress = item.count;
      } else if (item._id === 'Completed') {
        result.completed = item.count;
      }
    });

    res.status(200).json({
      success: true,
      stats: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch task statistics.'
    });
  }
};

// @desc    Get one task
// @route   GET /api/tasks/:id
const getTaskById = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.'
      });
    }

    res.status(200).json({
      success: true,
      task
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch task.'
    });
  }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
const updateTask = async (req, res) => {
  try {
    const allowedFields = [
      'title',
      'description',
      'priority',
      'status',
      'category',
      'dueDate'
    ];

    const updates = {};

    allowedFields.forEach(field => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = field === 'dueDate'
          ? (req.body[field] || null)
          : req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided for update.'
      });
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id
      },
      updates,
      {
        returnDocument: 'after',
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully.',
      task
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update task.'
    });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete task.'
    });
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskStats,
  getTaskById,
  updateTask,
  deleteTask
};
