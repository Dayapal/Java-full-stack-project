import { useMemo, useState } from 'react';
import { ConfirmDeleteModal } from '../components/ConfirmDeleteModal';
import { Header } from '../components/Header';
import { CloseIcon, RefreshIcon, SearchIcon } from '../components/Icons';
import { StatsCards } from '../components/StatsCards';
import { StudentDetailModal } from '../components/StudentDetailModal';
import { StudentFormModal } from '../components/StudentFormModal';
import { StudentTable } from '../components/StudentTable';
import { Toast } from '../components/Toast';
import { useStudents } from '../hooks/useStudents';

export function StudentsPage() {
  const {
    students,
    searchQuery,
    setSearchQuery,
    loading,
    error,
    refreshStudents,
    addStudent,
    editStudent,
    removeStudent,
  } = useStudents();

  const [courseFilter, setCourseFilter] = useState('ALL');
  const [formModalState, setFormModalState] = useState({
    open: false,
    student: null,
  });
  const [viewingStudent, setViewingStudent] = useState(null);
  const [deletingStudent, setDeletingStudent] = useState(null);
  const [toast, setToast] = useState(null);

  const courseOptions = useMemo(() => {
    const unique = new Set(
      students.map((s) => s.course?.trim()).filter(Boolean)
    );
    return Array.from(unique).sort((a, b) => a.localeCompare(b));
  }, [students]);

  const filteredStudents = useMemo(() => {
    if (courseFilter === 'ALL') {
      return students;
    }
    return students.filter((s) => s.course?.trim() === courseFilter);
  }, [students, courseFilter]);

  const hasActiveFilter =
    searchQuery.trim().length > 0 || courseFilter !== 'ALL';

  const openCreateModal = () => {
    setFormModalState({ open: true, student: null });
  };

  const openEditModal = (student) => {
    setViewingStudent(null);
    setFormModalState({ open: true, student });
  };

  const closeFormModal = () => {
    setFormModalState({ open: false, student: null });
  };

  const handleFormSubmit = async (payload) => {
    if (formModalState.student) {
      await editStudent(formModalState.student.id, payload);
      setToast({
        type: 'success',
        message: `Updated "${payload.fullName}" successfully.`,
      });
    } else {
      await addStudent(payload);
      setToast({
        type: 'success',
        message: `Added "${payload.fullName}" successfully.`,
      });
    }
    closeFormModal();
  };

  const handleDeleteConfirm = async (student) => {
    try {
      await removeStudent(student.id);
      setDeletingStudent(null);
      setToast({
        type: 'success',
        message: `Deleted "${student.fullName}".`,
      });
    } catch (err) {
      setDeletingStudent(null);
      setToast({
        type: 'error',
        message: err.message || 'Failed to delete student.',
      });
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setCourseFilter('ALL');
  };

  return (
    <div className="app-shell">
      <Header onAddClick={openCreateModal} />

      <main className="main-content">
        <StatsCards students={filteredStudents} />

        <section className="panel" aria-label="Students directory">
          <div className="panel-toolbar">
            <div className="toolbar-left">
              <div className="search-box">
                <span className="search-icon" aria-hidden="true">
                  <SearchIcon />
                </span>
                <input
                  type="text"
                  className="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name or email..."
                  aria-label="Search students by name or email"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    <CloseIcon size={15} />
                  </button>
                )}
              </div>
            </div>

            <div className="toolbar-right">
              <select
                className="select-filter"
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
                aria-label="Filter by course"
              >
                <option value="ALL">All Courses</option>
                {courseOptions.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={refreshStudents}
                disabled={loading}
              >
                <RefreshIcon />
                Refresh
              </button>
            </div>
          </div>

          {error && (
            <div className="error-banner" role="alert">
              <span>{error}</span>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={refreshStudents}
              >
                Retry
              </button>
            </div>
          )}

          <StudentTable
            students={filteredStudents}
            loading={loading}
            hasActiveFilter={hasActiveFilter}
            onView={setViewingStudent}
            onEdit={openEditModal}
            onDelete={setDeletingStudent}
            onAddClick={openCreateModal}
            onClearFilters={handleClearFilters}
          />
        </section>
      </main>

      {formModalState.open && (
        <StudentFormModal
          student={formModalState.student}
          onClose={closeFormModal}
          onSubmit={handleFormSubmit}
        />
      )}

      {viewingStudent && (
        <StudentDetailModal
          student={viewingStudent}
          onClose={() => setViewingStudent(null)}
          onEdit={openEditModal}
        />
      )}

      {deletingStudent && (
        <ConfirmDeleteModal
          student={deletingStudent}
          onClose={() => setDeletingStudent(null)}
          onConfirm={handleDeleteConfirm}
        />
      )}

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
