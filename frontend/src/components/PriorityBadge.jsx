const PriorityBadge = ({ priority }) => {
  const getPriorityClass = () => {
    switch (priority) {
      case 'High':
        return 'badge badge-priority-high';
      case 'Low':
        return 'badge badge-priority-low';
      case 'Medium':
      default:
        return 'badge badge-priority-medium';
    }
  };

  return <span className={getPriorityClass()}>{priority || 'Medium'}</span>;
};

export default PriorityBadge;
