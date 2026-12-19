import api from './api';

const taskService = {
  /**
   * Fetch tasks with optional query params: status, priority, category, search, sort, page, limit
   */
  getAllTasks: async (params = {}) => {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, v]) => v !== '' && v !== undefined && v !== null)
    );
    const response = await api.get('/api/tasks', { params: cleanParams });
    return response.data;
  },

  /**
   * Fetch a single task by ID
   */
  getTaskById: async (id) => {
    const response = await api.get(`/api/tasks/${id}`);
    return response.data;
  },

  /**
   * Create a new task
   */
  createTask: async (taskData) => {
    const response = await api.post('/api/tasks', taskData);
    return response.data;
  },

  /**
   * Update an existing task
   */
  updateTask: async (id, updates) => {
    const response = await api.patch(`/api/tasks/${id}`, updates);
    return response.data;
  },

  /**
   * Delete a task by ID
   */
  deleteTask: async (id) => {
    const response = await api.delete(`/api/tasks/${id}`);
    return response.data;
  },

  /**
   * Fetch task statistics grouped by status
   */
  getTaskStats: async () => {
    const response = await api.get('/api/tasks/stats');
    return response.data;
  },

  /**
   * Fetch overdue non-completed tasks
   */
  getOverdueTasks: async () => {
    const response = await api.get('/api/tasks/overdue');
    return response.data;
  },
};

export default taskService;
