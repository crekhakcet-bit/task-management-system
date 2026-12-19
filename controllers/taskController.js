const mongoose = require('mongoose');
const {
  Task,
  VALID_STATUSES,
  VALID_PRIORITIES,
  VALID_CATEGORIES,
} = require('../models/taskModel');

/**
 * Helper to create an error with an HTTP status code.
 */
const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

/**
 * Validates enum fields and dueDate if present in the payload.
 */
const validateTaskFields = ({ status, priority, category, dueDate }) => {
  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    throw createError(`Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}`, 400);
  }
  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    throw createError(`Invalid priority. Must be one of: ${VALID_PRIORITIES.join(', ')}`, 400);
  }
  if (category !== undefined && !VALID_CATEGORIES.includes(category)) {
    throw createError(`Invalid category. Must be one of: ${VALID_CATEGORIES.join(', ')}`, 400);
  }
  if (dueDate !== undefined && dueDate !== null && dueDate !== '') {
    const parsedDate = Date.parse(dueDate);
    if (Number.isNaN(parsedDate)) {
      throw createError('Invalid dueDate format. Please provide a valid date.', 400);
    }
  }
};

/**
 * @desc    Create a new task
 * @route   POST /api/tasks
 */
const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate, category } = req.body;

    if (title === undefined || typeof title !== 'string' || title.trim() === '') {
      throw createError('Task title is required and cannot be empty.', 400);
    }

    validateTaskFields({ status, priority, category, dueDate });

    const taskData = {
      title: title.trim(),
      description: typeof description === 'string' ? description.trim() : '',
      ...(status !== undefined && { status }),
      ...(priority !== undefined && { priority }),
      ...(category !== undefined && { category }),
      ...(dueDate !== undefined && dueDate !== '' && { dueDate }),
    };

    const task = await Task.create(taskData);

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all tasks with filtering, searching, sorting, and pagination
 * @route   GET /api/tasks
 */
const getAllTasks = async (req, res, next) => {
  try {
    const { status, priority, category, search, sort, page = 1, limit = 10 } = req.query;

    validateTaskFields({ status, priority, category });

    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;
    if (search && search.trim() !== '') {
      filter.title = { $regex: search.trim(), $options: 'i' };
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    } else if (sort === 'dueDate') {
      sortOption = { dueDate: 1, createdAt: -1 };
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, parseInt(limit, 10) || 10);
    const skip = (pageNum - 1) * limitNum;

    const [tasks, totalTasks] = await Promise.all([
      Task.find(filter).sort(sortOption).skip(skip).limit(limitNum),
      Task.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(totalTasks / limitNum) || 1;

    res.status(200).json({
      success: true,
      message: 'Tasks retrieved successfully',
      data: {
        currentPage: pageNum,
        totalTasks,
        totalPages,
        tasks,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single task by ID
 * @route   GET /api/tasks/:id
 */
const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw createError('Invalid task ID format.', 400);
    }

    const task = await Task.findById(id);
    if (!task) {
      throw createError('Task not found.', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Task retrieved successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a task by ID
 * @route   PATCH /api/tasks/:id
 */
const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw createError('Invalid task ID format.', 400);
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      throw createError('Update request body cannot be empty.', 400);
    }

    const { title, description, status, priority, dueDate, category } = req.body;

    if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
      throw createError('Task title cannot be empty.', 400);
    }

    validateTaskFields({ status, priority, category, dueDate });

    const updates = {};
    if (title !== undefined) updates.title = title.trim();
    if (description !== undefined) updates.description = typeof description === 'string' ? description.trim() : '';
    if (status !== undefined) updates.status = status;
    if (priority !== undefined) updates.priority = priority;
    if (category !== undefined) updates.category = category;
    if (dueDate !== undefined) updates.dueDate = dueDate === '' ? null : dueDate;

    const updatedTask = await Task.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedTask) {
      throw createError('Task not found.', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a task by ID
 * @route   DELETE /api/tasks/:id
 */
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw createError('Invalid task ID format.', 400);
    }

    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      throw createError('Task not found.', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: deletedTask,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get task statistics grouped by status
 * @route   GET /api/tasks/stats
 */
const getTaskStats = async (req, res, next) => {
  try {
    const stats = await Task.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const summary = {
      totalTasks: 0,
      pendingTasks: 0,
      inProgressTasks: 0,
      completedTasks: 0,
    };

    stats.forEach((item) => {
      summary.totalTasks += item.count;
      if (item._id === 'Pending') summary.pendingTasks = item.count;
      if (item._id === 'In Progress') summary.inProgressTasks = item.count;
      if (item._id === 'Completed') summary.completedTasks = item.count;
    });

    res.status(200).json({
      success: true,
      message: 'Task statistics retrieved successfully',
      data: summary,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get overdue tasks (dueDate < now and status !== 'Completed')
 * @route   GET /api/tasks/overdue
 */
const getOverdueTasks = async (req, res, next) => {
  try {
    const overdueTasks = await Task.find({
      dueDate: { $lt: new Date() },
      status: { $ne: 'Completed' },
    }).sort({ dueDate: 1 });

    res.status(200).json({
      success: true,
      message: 'Overdue tasks retrieved successfully',
      data: overdueTasks,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
  getOverdueTasks,
};
