import { GraduationCapIcon, PlusIcon } from './Icons';

export function Header({ onAddClick }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <div className="brand-icon" aria-hidden="true">
            <GraduationCapIcon />
          </div>
          <div>
            <h1>Student Management System</h1>
            <p>Manage enrollments, courses, and student records</p>
          </div>
        </div>

        <button type="button" className="btn btn-primary" onClick={onAddClick}>
          <PlusIcon />
          Add Student
        </button>
      </div>
    </header>
  );
}
