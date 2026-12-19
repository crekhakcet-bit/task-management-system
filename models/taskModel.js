const mongoose = require('mongoose');

const VALID_STATUSES = ['Pending', 'In Progress', 'Completed'];
const VALID_PRIORITIES = ['Low', 'Medium', 'High'];
const VALID_CATEGORIES = ['Personal', 'Work', 'Study', 'General', 'Other'];

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Task title is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: {
        values: VALID_STATUSES,
        message: 'Status must be one of: Pending, In Progress, Completed',
      },
      default: 'Pending',
    },
    priority: {
      type: String,
      enum: {
        values: VALID_PRIORITIES,
        message: 'Priority must be one of: Low, Medium, High',
      },
      default: 'Medium',
    },
    dueDate: {
      type: Date,
    },
    category: {
      type: String,
      enum: {
        values: VALID_CATEGORIES,
        message: 'Category must be one of: Personal, Work, Study, General, Other',
      },
      default: 'General',
    },
  },
  {
    timestamps: true,
    collection: 'tasks',
  }
);

const Task = mongoose.model('Task', taskSchema);

module.exports = {
  Task,
  VALID_STATUSES,
  VALID_PRIORITIES,
  VALID_CATEGORIES,
};
