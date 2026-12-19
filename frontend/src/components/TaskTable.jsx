import { Pencil, Trash2 } from 'lucide-react';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';
import { formatDate, isOverdue } from '../utils/formatDate';

const TaskTable = ({ tasks, onEdit, onDelete }) => {
  return (
    <div className="table-container">
      <table className="task-table">
        <thead>
          <tr>
            <th>Task Title</th>
            <th>Description</th>
            <th>Created</th>
            <th>Due Date</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => {
            const overdue = isOverdue(task.dueDate, task.status);
            return (
              <tr key={task._id}>
                <td className="table-title">{task.title}</td>
                <td>
                  <div className="table-desc" title={task.description || ''}>
                    {task.description || '—'}
                  </div>
                </td>
                <td>{formatDate(task.createdAt)}</td>
                <td className={overdue ? 'overdue-text' : ''}>{formatDate(task.dueDate)}</td>
                <td>
                  <PriorityBadge priority={task.priority} />
                </td>
                <td>
                  <StatusBadge status={task.status} />
                </td>
                <td>
                  <div className="actions-cell">
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => onEdit(task)}
                      aria-label={`Edit ${task.title}`}
                      title="Edit task"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn danger"
                      onClick={() => onDelete(task)}
                      aria-label={`Delete ${task.title}`}
                      title="Delete task"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TaskTable;
