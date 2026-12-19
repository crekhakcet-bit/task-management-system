import { RotateCcw } from 'lucide-react';

const FilterBar = ({
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  dueFilter,
  onDueFilterChange,
  sort,
  onSortChange,
  onClear,
  hideStatus = false,
}) => {
  const hasFilters = (!hideStatus && status) || priority || dueFilter || sort !== 'latest';

  return (
    <div className="filter-bar">
      {!hideStatus && (
        <select
          className="filter-select"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      )}

      <select
        className="filter-select"
        value={priority}
        onChange={(e) => onPriorityChange(e.target.value)}
        aria-label="Filter by priority"
      >
        <option value="">All Priorities</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <select
        className="filter-select"
        value={dueFilter}
        onChange={(e) => onDueFilterChange(e.target.value)}
        aria-label="Filter by due date"
      >
        <option value="">All Due Dates</option>
        <option value="overdue">Overdue</option>
        <option value="today">Due Today</option>
        <option value="upcoming">Upcoming</option>
      </select>

      <select
        className="filter-select"
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Sort tasks"
      >
        <option value="latest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="dueDate">Due Date</option>
      </select>

      {hasFilters && (
        <button type="button" className="btn btn-secondary" onClick={onClear}>
          <RotateCcw size={14} />
          Clear
        </button>
      )}
    </div>
  );
};

export default FilterBar;
