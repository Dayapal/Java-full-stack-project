const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');
const STUDENTS_ENDPOINT = `${API_BASE_URL}/students`;

export class ApiError extends Error {
  constructor(message, status = 500, fieldErrors = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

async function handleResponse(response) {
  if (response.status === 204) {
    return null;
  }

  let data = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    data = await response.json().catch(() => null);
  }

  if (!response.ok) {
    const message =
      data?.message || `Request failed with status ${response.status}`;
    throw new ApiError(message, response.status, data?.fieldErrors || null);
  }

  return data;
}

async function request(url, options = {}) {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
    return await handleResponse(response);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(
      'Unable to reach the server. Please verify the Spring Boot backend is running on port 8080.',
      0,
      null
    );
  }
}

export function getAllStudents(search = '') {
  const trimmed = search.trim();
  const url = trimmed
    ? `${STUDENTS_ENDPOINT}?search=${encodeURIComponent(trimmed)}`
    : STUDENTS_ENDPOINT;
  return request(url, { method: 'GET' });
}

export function getStudentById(id) {
  return request(`${STUDENTS_ENDPOINT}/${id}`, { method: 'GET' });
}

export function createStudent(studentData) {
  return request(STUDENTS_ENDPOINT, {
    method: 'POST',
    body: JSON.stringify(studentData),
  });
}

export function updateStudent(id, studentData) {
  return request(`${STUDENTS_ENDPOINT}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(studentData),
  });
}

export function deleteStudent(id) {
  return request(`${STUDENTS_ENDPOINT}/${id}`, {
    method: 'DELETE',
  });
}
