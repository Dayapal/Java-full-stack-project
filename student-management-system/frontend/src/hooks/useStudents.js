import { useCallback, useEffect, useState } from 'react';
import {
  createStudent as createStudentApi,
  deleteStudent as deleteStudentApi,
  getAllStudents,
  updateStudent as updateStudentApi,
} from '../services/studentService';

export function useStudents() {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStudents = useCallback(async (query = '') => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllStudents(query);
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to load students.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchStudents(searchQuery);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery, fetchStudents]);

  const addStudent = useCallback(
    async (payload) => {
      const created = await createStudentApi(payload);
      await fetchStudents(searchQuery);
      return created;
    },
    [fetchStudents, searchQuery]
  );

  const editStudent = useCallback(
    async (id, payload) => {
      const updated = await updateStudentApi(id, payload);
      await fetchStudents(searchQuery);
      return updated;
    },
    [fetchStudents, searchQuery]
  );

  const removeStudent = useCallback(
    async (id) => {
      await deleteStudentApi(id);
      await fetchStudents(searchQuery);
    },
    [fetchStudents, searchQuery]
  );

  return {
    students,
    searchQuery,
    setSearchQuery,
    loading,
    error,
    refreshStudents: () => fetchStudents(searchQuery),
    addStudent,
    editStudent,
    removeStudent,
  };
}
