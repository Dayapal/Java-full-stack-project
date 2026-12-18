import { BookIcon, CalendarIcon, UsersIcon } from './Icons';

export function StatsCards({ students }) {
  const totalStudents = students.length;
  const uniqueCourses = new Set(
    students.map((s) => s.course?.trim()).filter(Boolean)
  ).size;

  const latestEnrollment = students.reduce((latest, student) => {
    if (!student.enrollmentDate) return latest;
    if (!latest || student.enrollmentDate > latest) {
      return student.enrollmentDate;
    }
    return latest;
  }, null);

  return (
    <section className="stats-grid" aria-label="Student statistics">
      <div className="stat-card">
        <div>
          <div className="stat-label">Total Students</div>
          <div className="stat-value">{totalStudents}</div>
          <div className="stat-sub">Currently displayed records</div>
        </div>
        <div className="stat-badge" aria-hidden="true">
          <UsersIcon />
        </div>
      </div>

      <div className="stat-card">
        <div>
          <div className="stat-label">Active Courses</div>
          <div className="stat-value">{uniqueCourses}</div>
          <div className="stat-sub">Distinct enrolled programs</div>
        </div>
        <div className="stat-badge" aria-hidden="true">
          <BookIcon />
        </div>
      </div>

      <div className="stat-card">
        <div>
          <div className="stat-label">Latest Enrollment</div>
          <div className="stat-value" style={{ fontSize: '1.3rem' }}>
            {latestEnrollment || '—'}
          </div>
          <div className="stat-sub">Most recent enrollment date</div>
        </div>
        <div className="stat-badge" aria-hidden="true">
          <CalendarIcon />
        </div>
      </div>
    </section>
  );
}
