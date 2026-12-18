import { useEffect } from 'react';
import { CloseIcon } from './Icons';

export function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(onClose, 3800);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const variantClass =
    toast.type === 'error' ? 'toast-error' : 'toast-success';

  return (
    <div className={`toast ${variantClass}`} role="status" aria-live="polite">
      <span style={{ flex: 1 }}>{toast.message}</span>
      <button
        type="button"
        className="search-clear"
        style={{ position: 'static', transform: 'none' }}
        onClick={onClose}
        aria-label="Dismiss notification"
      >
        <CloseIcon size={15} />
      </button>
    </div>
  );
}
