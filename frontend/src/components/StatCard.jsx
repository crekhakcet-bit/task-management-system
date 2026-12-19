const StatCard = ({ label, value, icon: Icon, variant = 'total' }) => {
  return (
    <div className="stat-card">
      <div>
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
      </div>
      {Icon && (
        <div className={`stat-icon ${variant}`}>
          <Icon size={20} />
        </div>
      )}
    </div>
  );
};

export default StatCard;
