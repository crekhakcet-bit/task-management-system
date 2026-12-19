const express = require('express');
const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
  getOverdueTasks,
} = require('../controllers/taskController');

const router = express.Router();

// Register /stats and /overdue before /:id to prevent route conflicts
router.get('/stats', getTaskStats);
router.get('/overdue', getOverdueTasks);

router.route('/').post(createTask).get(getAllTasks);
router.route('/:id').get(getTaskById).patch(updateTask).delete(deleteTask);

module.exports = router;
