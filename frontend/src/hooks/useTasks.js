import { useState, useEffect, useCallback } from 'react';
import taskService from '../services/taskService';

export const useTasks = (initialStatus = '') => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    totalTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    completedTasks: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [tasksRes, statsRes] = await Promise.all([
        taskService.getAllTasks({
          ...(initialStatus && { status: initialStatus }),
          limit: 100,
        }),
        taskService.getTaskStats(),
      ]);

      setTasks(tasksRes.data?.tasks || []);
      if (statsRes.data) {
        setStats(statsRes.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [initialStatus]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const createTask = async (taskData) => {
    const res = await taskService.createTask(taskData);
    await fetchAll();
    return res;
  };

  const updateTask = async (id, updates) => {
    const res = await taskService.updateTask(id, updates);
    await fetchAll();
    return res;
  };

  const deleteTask = async (id) => {
    const res = await taskService.deleteTask(id);
    await fetchAll();
    return res;
  };

  return {
    tasks,
    stats,
    loading,
    error,
    refreshTasks: fetchAll,
    createTask,
    updateTask,
    deleteTask,
  };
};
