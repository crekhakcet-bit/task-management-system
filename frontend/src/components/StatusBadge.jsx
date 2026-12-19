const StatusBadge = ({ status }) => {
  const getStatusClass = () => {
    switch (status) {
      case 'In Progress':
        return 'badge badge-status-progress';
      case 'Completed':
        return 'badge badge-status-completed';
      case 'Pending':
      default:
        return 'badge badge-status-pending';
    }
  };

  return <span className={getStatusClass()}>{status || 'Pending'}</span>;
};

export default StatusBadge;
