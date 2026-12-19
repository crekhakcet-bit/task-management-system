import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ListTodo, Clock, Loader, CheckCircle2 } from 'lucide-react';
import StatCard from '../components/StatCard';
import SearchBar from '../components/SearchBar';
import StatusBadge from '../components/StatusBadge';
import PriorityBadge from '../components/PriorityBadge';
import { formatDate, isOverdue } from '../utils/formatDate';

const Dashboard = ({ tasks, stats, loading, error }) => {
  const [search, setSearch] = useState('');

  const completionPercent = useMemo(() => {
    if (!stats.totalTasks) return 0;
    return Math.round((stats.completedTasks / stats.totalTasks) * 100);
  }, [stats]);

  const priorityCounts = useMemo(() => {
    const counts = { High: 0, Medium: 0, Low: 0 };
    tasks.forEach((t) => {
      if (counts[t.priority] !== undefined) counts[t.priority] += 1;
    });
    return counts;
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (!search.trim()) return tasks;
    const q = search.toLowerCase();
    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        (t.description && t.description.toLowerCase().includes(q))
    );
  }, [tasks, search]);

  const recentTasks = useMemo(() => {
    return [...filteredTasks]
      .sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt))
      .slice(0, 5);
  }, [filteredTasks]);

  const upcomingDeadlines = useMemo(() => {
    return tasks
      .filter((t) => t.dueDate && t.status !== 'Completed')
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
      .slice(0, 5);
  }, [tasks]);

  if (loading) {
    return (
      <div className="skeleton-grid">
        <div className="skeleton-box" style={{ height: 90 }} />
        <div className="skeleton-box" style={{ height: 220 }} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="empty-state">
        <h3>Unable to load dashboard</h3>
        <p>{error}</p>
      </div>
    );
  }

  const totalForBars = tasks.length || 1;

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <h1>Dashboard</h1>
          <p className="page-subtitle">Overview of your tasks, priorities, and upcoming deadlines.</p>
        </div>
        <SearchBar value={search} onChange={setSearch} placeholder="Quick search tasks..." />
      </div>

      <div className="stats-grid">
        <StatCard label="Total Tasks" value={stats.totalTasks} icon={ListTodo} variant="total" />
        <StatCard label="Pending" value={stats.pendingTasks} icon={Clock} variant="pending" />
        <StatCard
          label="In Progress"
          value={stats.inProgressTasks}
          icon={Loader}
          variant="progress"
        />
        <StatCard
          label="Completed"
          value={stats.completedTasks}
          icon={CheckCircle2}
          variant="completed"
        />
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-stack">
          <div className="panel-card">
            <div className="panel-header">
              <h2 className="panel-title">Recent Tasks</h2>
              <Link to="/tasks" className="panel-link">
                View all
              </Link>
            </div>
            {recentTasks.length === 0 ? (
              <p className="page-subtitle">No tasks found.</p>
            ) : (
              <div className="compact-list">
                {recentTasks.map((task) => (
                  <div key={task._id} className="compact-item">
                    <div style={{ minWidth: 0 }}>
                      <div className="compact-item-title">{task.title}</div>
                      <div className="compact-item-sub">
                        Updated {formatDate(task.updatedAt || task.createdAt)}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                      <PriorityBadge priority={task.priority} />
                      <StatusBadge status={task.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <h2 className="panel-title">Upcoming Deadlines</h2>
            </div>
            {upcomingDeadlines.length === 0 ? (
              <p className="page-subtitle">No upcoming deadlines.</p>
            ) : (
              <div className="compact-list">
                {upcomingDeadlines.map((task) => {
                  const overdue = isOverdue(task.dueDate, task.status);
                  return (
                    <div key={task._id} className="compact-item">
                      <div style={{ minWidth: 0 }}>
                        <div className="compact-item-title">{task.title}</div>
                        <div className={`compact-item-sub ${overdue ? 'overdue-text' : ''}`}>
                          {overdue ? 'Overdue: ' : 'Due: '}
                          {formatDate(task.dueDate)}
                        </div>
                      </div>
                      <PriorityBadge priority={task.priority} />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="dashboard-stack">
          <div className="panel-card">
            <div className="panel-header">
              <h2 className="panel-title">Completion Progress</h2>
            </div>
            <div className="progress-header">
              <span className="progress-percent">{completionPercent}%</span>
              <span className="progress-meta">
                {stats.completedTasks} of {stats.totalTasks} tasks
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${completionPercent}%` }} />
            </div>
            <p className="progress-meta">
              {stats.pendingTasks} pending · {stats.inProgressTasks} in progress
            </p>
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <h2 className="panel-title">Priority Overview</h2>
            </div>
            <div className="priority-list">
              {[
                { label: 'High', count: priorityCounts.High, cls: 'high' },
                { label: 'Medium', count: priorityCounts.Medium, cls: 'medium' },
                { label: 'Low', count: priorityCounts.Low, cls: 'low' },
              ].map((item) => (
                <div key={item.label} className="priority-row">
                  <div className="priority-row-top">
                    <span>{item.label}</span>
                    <span>{item.count}</span>
                  </div>
                  <div className="priority-bar-track">
                    <div
                      className={`priority-bar-fill ${item.cls}`}
                      style={{ width: `${Math.round((item.count / totalForBars) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
