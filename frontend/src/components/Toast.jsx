import { CheckCircle2, AlertCircle, X } from 'lucide-react';

const Toast = ({ toast, onClose }) => {
  if (!toast) return null;

  return (
    <div className="toast-container" role="status" aria-live="polite">
      <div className={`toast ${toast.type || 'success'}`}>
        {toast.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
        <span>{toast.message}</span>
        <button
          type="button"
          className="icon-btn"
          style={{ color: '#ffffff', marginLeft: 4 }}
          onClick={onClose}
          aria-label="Close notification"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};

export default Toast;
