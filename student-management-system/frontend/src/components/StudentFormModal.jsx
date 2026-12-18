import { useEffect, useState } from 'react';
import { CloseIcon } from './Icons';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phoneNumber: '',
  course: '',
  gender: 'Male',
  address: '',
  enrollmentDate: new Date().toISOString().slice(0, 10),
};

const PHONE_REGEX = /^[0-9+\-()\s]{7,20}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const phoneNumber = values.phoneNumber.trim();
  const course = values.course.trim();
  const address = values.address.trim();

  if (fullName.length < 2 || fullName.length > 100) {
    errors.fullName = 'Full name must be between 2 and 100 characters.';
  }
  if (!email) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(email) || email.length > 150) {
    errors.email = 'Please enter a valid email address (max 150 characters).';
  }
  if (!PHONE_REGEX.test(phoneNumber)) {
    errors.phoneNumber =
      'Phone must be 7-20 characters using digits, spaces, +, -, or ().';
  }
  if (course.length < 2 || course.length > 100) {
    errors.course = 'Course must be between 2 and 100 characters.';
  }
  if (!['Male', 'Female', 'Other'].includes(values.gender)) {
    errors.gender = 'Gender must be Male, Female, or Other.';
  }
  if (address.length < 3 || address.length > 255) {
    errors.address = 'Address must be between 3 and 255 characters.';
  }
  if (!values.enrollmentDate) {
    errors.enrollmentDate = 'Enrollment date is required.';
  }

  return errors;
}

export function StudentFormModal({ student, onClose, onSubmit }) {
  const isEditing = Boolean(student);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (student) {
      setFormData({
        fullName: student.fullName || '',
        email: student.email || '',
        phoneNumber: student.phoneNumber || '',
        course: student.course || '',
        gender: student.gender || 'Male',
        address: student.address || '',
        enrollmentDate:
          student.enrollmentDate || new Date().toISOString().slice(0, 10),
      });
    } else {
      setFormData({
        ...INITIAL_FORM,
        enrollmentDate: new Date().toISOString().slice(0, 10),
      });
    }
    setFieldErrors({});
    setSubmitError(null);
  }, [student]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phoneNumber: formData.phoneNumber.trim(),
        course: formData.course.trim(),
        gender: formData.gender,
        address: formData.address.trim(),
        enrollmentDate: formData.enrollmentDate,
      });
    } catch (err) {
      if (err.fieldErrors) {
        setFieldErrors(err.fieldErrors);
      }
      setSubmitError(err.message || 'Unable to save student.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-form-title"
    >
      <div className="modal">
        <div className="modal-header">
          <h2 id="student-form-title">
            {isEditing ? 'Edit Student' : 'Add New Student'}
          </h2>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            aria-label="Close modal"
            disabled={submitting}
          >
            <CloseIcon />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="modal-body">
            {submitError && (
              <div className="error-banner" style={{ margin: '0 0 16px' }}>
                <span>{submitError}</span>
              </div>
            )}

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="fullName">Full Name *</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  className={`form-control ${fieldErrors.fullName ? 'is-invalid' : ''}`}
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Alice Johnson"
                  disabled={submitting}
                />
                {fieldErrors.fullName && (
                  <span className="field-error">{fieldErrors.fullName}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`form-control ${fieldErrors.email ? 'is-invalid' : ''}`}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. alice@example.com"
                  disabled={submitting}
                />
                {fieldErrors.email && (
                  <span className="field-error">{fieldErrors.email}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="phoneNumber">Phone Number *</label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  className={`form-control ${fieldErrors.phoneNumber ? 'is-invalid' : ''}`}
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="e.g. +1 555-0100"
                  disabled={submitting}
                />
                {fieldErrors.phoneNumber && (
                  <span className="field-error">{fieldErrors.phoneNumber}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="course">Course *</label>
                <input
                  id="course"
                  name="course"
                  type="text"
                  className={`form-control ${fieldErrors.course ? 'is-invalid' : ''}`}
                  value={formData.course}
                  onChange={handleChange}
                  placeholder="e.g. Computer Science"
                  disabled={submitting}
                />
                {fieldErrors.course && (
                  <span className="field-error">{fieldErrors.course}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="gender">Gender *</label>
                <select
                  id="gender"
                  name="gender"
                  className={`form-control ${fieldErrors.gender ? 'is-invalid' : ''}`}
                  value={formData.gender}
                  onChange={handleChange}
                  disabled={submitting}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {fieldErrors.gender && (
                  <span className="field-error">{fieldErrors.gender}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="enrollmentDate">Enrollment Date *</label>
                <input
                  id="enrollmentDate"
                  name="enrollmentDate"
                  type="date"
                  className={`form-control ${fieldErrors.enrollmentDate ? 'is-invalid' : ''}`}
                  value={formData.enrollmentDate}
                  onChange={handleChange}
                  disabled={submitting}
                />
                {fieldErrors.enrollmentDate && (
                  <span className="field-error">
                    {fieldErrors.enrollmentDate}
                  </span>
                )}
              </div>

              <div className="form-group form-group-full">
                <label htmlFor="address">Address *</label>
                <textarea
                  id="address"
                  name="address"
                  rows={3}
                  className={`form-control ${fieldErrors.address ? 'is-invalid' : ''}`}
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Street, City, State / Country"
                  disabled={submitting}
                />
                {fieldErrors.address && (
                  <span className="field-error">{fieldErrors.address}</span>
                )}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting
                ? 'Saving...'
                : isEditing
                  ? 'Save Changes'
                  : 'Create Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
