import { useState } from 'react';
import { CloseIcon } from './Icons';

export function ConfirmDeleteModal({ student, onClose, onConfirm }) {
  const [deleting, setDeleting] = useState(false);

  if (!student) return null;

  const handleConfirm = async () => {
    setDeleting(true);
    try {
      await onConfirm(student);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
    >
      <div className="modal modal-sm">
        <div className="modal-header">
          <h2 id="confirm-delete-title">Delete Student</h2>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            aria-label="Close modal"
            disabled={deleting}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ margin: 0 }}>
            Are you sure you want to delete{' '}
            <strong>{student.fullName}</strong> ({student.email})? This action
            cannot be undone.
          </p>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
            disabled={deleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleConfirm}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete Student'}
          </button>
        </div>
      </div>
    </div>
  );
}
