import { useMemo, useState } from 'react';
import { ClipboardList } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import TaskTable from '../components/TaskTable';
import TaskCard from '../components/TaskCard';

export const TaskPageView = ({
  title,
  subtitle,
  tasks,
  loading,
  error,
  onEdit,
  onDelete,
  fixedStatus = '',
}) => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState(fixedStatus);
  const [priority, setPriority] = useState('');
  const [dueFilter, setDueFilter] = useState('');
  const [sort, setSort] = useState('latest');

  const handleClear = () => {
    setSearch('');
    if (!fixedStatus) setStatus('');
    setPriority('');
    setDueFilter('');
    setSort('latest');
  };

  const filteredTasks = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return tasks
      .filter((task) => {
        if (fixedStatus && task.status !== fixedStatus) return false;
        if (!fixedStatus && status && task.status !== status) return false;
        if (priority && task.priority !== priority) return false;

        if (search.trim()) {
          const q = search.toLowerCase();
          const matchTitle = task.title.toLowerCase().includes(q);
          const matchDesc = task.description && task.description.toLowerCase().includes(q);
          if (!matchTitle && !matchDesc) return false;
        }

        if (dueFilter) {
          if (!task.dueDate) return false;
          const due = new Date(task.dueDate);
          if (dueFilter === 'overdue') {
            if (!(due < today && task.status !== 'Completed')) return false;
          } else if (dueFilter === 'today') {
            if (!(due >= today && due < tomorrow)) return false;
          } else if (dueFilter === 'upcoming') {
            if (!(due >= tomorrow)) return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sort === 'oldest') {
          return new Date(a.createdAt) - new Date(b.createdAt);
        }
        if (sort === 'dueDate') {
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        }
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
  }, [tasks, fixedStatus, status, priority, search, dueFilter, sort]);

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <h1>
            {title} ({filteredTasks.length})
          </h1>
          <p className="page-subtitle">{subtitle}</p>
        </div>
      </div>

      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <FilterBar
          status={status}
          onStatusChange={setStatus}
          priority={priority}
          onPriorityChange={setPriority}
          dueFilter={dueFilter}
          onDueFilterChange={setDueFilter}
          sort={sort}
          onSortChange={setSort}
          onClear={handleClear}
          hideStatus={Boolean(fixedStatus)}
        />
      </div>

      {loading ? (
        <div className="skeleton-grid">
          <div className="skeleton-box" />
          <div className="skeleton-box" />
          <div className="skeleton-box" />
        </div>
      ) : error ? (
        <div className="empty-state">
          <h3>Failed to load tasks</h3>
          <p>{error}</p>
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="empty-state">
          <ClipboardList size={36} style={{ color: 'var(--text-muted)' }} />
          <h3>No tasks found</h3>
          <p>Try adjusting your search or filters, or create a new task.</p>
        </div>
      ) : (
        <>
          <div className="desktop-table-view">
            <TaskTable tasks={filteredTasks} onEdit={onEdit} onDelete={onDelete} />
          </div>
          <div className="tasks-card-grid" style={{ marginTop: 16 }}>
            {filteredTasks.map((task) => (
              <TaskCard key={task._id} task={task} onEdit={onEdit} onDelete={onDelete} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const AllTasks = (props) => (
  <TaskPageView
    title="All Tasks"
    subtitle="Manage and organize all your tasks in one place."
    {...props}
  />
);

export default AllTasks;
