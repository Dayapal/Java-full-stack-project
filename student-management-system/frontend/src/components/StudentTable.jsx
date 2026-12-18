import { EditIcon, EyeIcon, PlusIcon, TrashIcon, UsersIcon } from './Icons';

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function StudentTable({
  students,
  loading,
  hasActiveFilter,
  onView,
  onEdit,
  onDelete,
  onAddClick,
  onClearFilters,
}) {
  if (loading) {
    return (
      <div className="state-box">
        <div className="spinner" aria-label="Loading students" />
        <h3>Loading students...</h3>
        <p>Fetching records from the server.</p>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="state-box">
        <UsersIcon size={36} />
        <h3>{hasActiveFilter ? 'No matching students' : 'No students yet'}</h3>
        <p>
          {hasActiveFilter
            ? 'Try adjusting your search query or course filter.'
            : 'Get started by adding your first student record.'}
        </p>
        {hasActiveFilter ? (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClearFilters}
          >
            Clear Filters
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={onAddClick}
          >
            <PlusIcon />
            Add First Student
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="student-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Phone</th>
            <th>Course</th>
            <th>Gender</th>
            <th>Address</th>
            <th>Enrolled</th>
            <th style={{ width: 120 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <div className="student-name-cell">
                  <div className="avatar" aria-hidden="true">
                    {getInitials(student.fullName)}
                  </div>
                  <div>
                    <div className="student-name">{student.fullName}</div>
                    <div className="student-sub">{student.email}</div>
                  </div>
                </div>
              </td>
              <td>{student.phoneNumber}</td>
              <td>
                <span className="pill">{student.course}</span>
              </td>
              <td>
                <span className="pill pill-neutral">{student.gender}</span>
              </td>
              <td>
                <div className="truncate" title={student.address}>
                  {student.address}
                </div>
              </td>
              <td style={{ whiteSpace: 'nowrap' }}>{student.enrollmentDate}</td>
              <td>
                <div className="actions-cell">
                  <button
                    type="button"
                    className="btn-icon"
                    title="View details"
                    aria-label={`View ${student.fullName}`}
                    onClick={() => onView(student)}
                  >
                    <EyeIcon />
                  </button>
                  <button
                    type="button"
                    className="btn-icon"
                    title="Edit student"
                    aria-label={`Edit ${student.fullName}`}
                    onClick={() => onEdit(student)}
                  >
                    <EditIcon />
                  </button>
                  <button
                    type="button"
                    className="btn-icon btn-icon-danger"
                    title="Delete student"
                    aria-label={`Delete ${student.fullName}`}
                    onClick={() => onDelete(student)}
                  >
                    <TrashIcon />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
