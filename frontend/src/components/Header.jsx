import { Menu, Plus } from 'lucide-react';
import { getFormattedToday } from '../utils/formatDate';

const Header = ({ onOpenMobileMenu, onNewTask }) => {
  return (
    <header className="top-header">
      <div className="header-left">
        <button
          type="button"
          className="icon-btn mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>
        <div>
          <div className="header-greeting">Welcome back</div>
          <div className="header-date">{getFormattedToday()}</div>
        </div>
      </div>

      <div className="header-actions">
        <button type="button" className="btn btn-primary" onClick={onNewTask}>
          <Plus size={16} />
          Add New Task
        </button>
      </div>
    </header>
  );
};

export default Header;
