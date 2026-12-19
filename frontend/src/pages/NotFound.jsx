import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="empty-state" style={{ marginTop: 40 }}>
      <h1 style={{ fontSize: '2rem', color: 'var(--text-primary)' }}>404</h1>
      <h3>Page not found</h3>
      <p style={{ marginBottom: 16 }}>The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">
        Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
