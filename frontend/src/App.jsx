import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TaskModal from './components/TaskModal';
import ConfirmDialog from './components/ConfirmDialog';
import Toast from './components/Toast';
import Dashboard from './pages/Dashboard';
import AllTasks from './pages/AllTasks';
import PendingTasks from './pages/PendingTasks';
import InProgressTasks from './pages/InProgressTasks';
import CompletedTasks from './pages/CompletedTasks';
import NotFound from './pages/NotFound';
import { useTasks } from './hooks/useTasks';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error.message || 'Unexpected error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="empty-state" style={{ margin: 32 }}>
          <h3>Something went wrong</h3>
          <p>{this.state.message}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

const AppContent = () => {
  const { tasks, stats, loading, error, createTask, updateTask, deleteTask } = useTasks();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const handleOpenCreate = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSubmitTask = async (formData) => {
    setSubmitting(true);
    try {
      if (editingTask) {
        await updateTask(editingTask._id, formData);
        showToast('Task updated successfully');
      } else {
        await createTask(formData);
        showToast('Task created successfully');
      }
      setModalOpen(false);
      setEditingTask(null);
    } catch (err) {
      showToast(err.message || 'Operation failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingTask) return;
    setSubmitting(true);
    try {
      await deleteTask(deletingTask._id);
      showToast('Task deleted successfully');
      setDeletingTask(null);
    } catch (err) {
      showToast(err.message || 'Failed to delete task', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const pageProps = {
    tasks,
    stats,
    loading,
    error,
    onEdit: handleOpenEdit,
    onDelete: (task) => setDeletingTask(task),
  };

  return (
    <div className={`app-layout ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="main-wrapper">
        <Header
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onNewTask={handleOpenCreate}
        />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard {...pageProps} />} />
            <Route path="/tasks" element={<AllTasks {...pageProps} />} />
            <Route path="/pending" element={<PendingTasks {...pageProps} />} />
            <Route path="/in-progress" element={<InProgressTasks {...pageProps} />} />
            <Route path="/completed" element={<CompletedTasks {...pageProps} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>

      <TaskModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleSubmitTask}
        initialTask={editingTask}
        loading={submitting}
      />

      <ConfirmDialog
        isOpen={Boolean(deletingTask)}
        title="Delete Task"
        message={`Are you sure you want to delete "${deletingTask?.title}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingTask(null)}
        loading={submitting}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
