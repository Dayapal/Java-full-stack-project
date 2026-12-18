import { CloseIcon, EditIcon } from './Icons';

export function StudentDetailModal({ student, onClose, onEdit }) {
  if (!student) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-detail-title"
    >
      <div className="modal">
        <div className="modal-header">
          <h2 id="student-detail-title">Student Details</h2>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            aria-label="Close modal"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-grid">
            <div className="detail-item">
              <div className="detail-label">Student ID</div>
              <div className="detail-value">#{student.id}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Full Name</div>
              <div className="detail-value">{student.fullName}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Email</div>
              <div className="detail-value">{student.email}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Phone Number</div>
              <div className="detail-value">{student.phoneNumber}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Course</div>
              <div className="detail-value">{student.course}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Gender</div>
              <div className="detail-value">{student.gender}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Enrollment Date</div>
              <div className="detail-value">{student.enrollmentDate}</div>
            </div>

            <div className="detail-item detail-item-full">
              <div className="detail-label">Address</div>
              <div className="detail-value">{student.address}</div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onEdit(student)}
          >
            <EditIcon />
            Edit Student
          </button>
        </div>
      </div>
    </div>
  );
}
