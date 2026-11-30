import React from 'react';
import { useApp } from '../../context/AppContext';
import { CloseIcon, CheckCircleIcon, InfoIcon } from './Icons';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          <span className="toast-icon" aria-hidden="true">
            {toast.type === 'success' ? <CheckCircleIcon size={18} /> : <InfoIcon size={18} />}
          </span>
          <div className="toast-content">
            <strong className="toast-title">{toast.title}</strong>
            {toast.description && <p className="toast-desc">{toast.description}</p>}
          </div>
          <button
            type="button"
            className="toast-close"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
          >
            <CloseIcon size={15} />
          </button>
        </div>
      ))}
    </div>
  );
};
