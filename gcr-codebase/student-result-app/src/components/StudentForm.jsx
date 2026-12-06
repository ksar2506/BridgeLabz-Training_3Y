import React, { useState } from "react";

function calculateSuggestedGrade(marksValue) {
  const num = Number(marksValue);
  if (Number.isNaN(num)) return "";
  if (num >= 90) return "A+";
  if (num >= 80) return "A";
  if (num >= 70) return "B";
  if (num >= 60) return "C";
  if (num >= 40) return "D";
  return "F";
}

function StudentForm({ initialStudent, isSubmitting, onSubmit, onCancel }) {
  const isEditMode = Boolean(initialStudent);

  const [name, setName] = useState(initialStudent ? initialStudent.name : "");
  const [section, setSection] = useState(
    initialStudent ? initialStudent.section : ""
  );
  const [marks, setMarks] = useState(
    initialStudent ? String(initialStudent.marks) : ""
  );
  const [grade, setGrade] = useState(
    initialStudent ? initialStudent.grade : ""
  );
  const [errors, setErrors] = useState({});

  function validateForm() {
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Student name is required.";
    } else if (name.trim().length < 2) {
      nextErrors.name = "Name must be at least 2 characters.";
    }

    if (!section.trim()) {
      nextErrors.section = "Section is required (e.g., A, B, C).";
    }

    const numericMarks = Number(marks);
    if (marks === "" || Number.isNaN(numericMarks)) {
      nextErrors.marks = "Please enter valid numeric marks.";
    } else if (numericMarks < 0 || numericMarks > 100) {
      nextErrors.marks = "Marks must be between 0 and 100.";
    }

    if (!grade.trim()) {
      nextErrors.grade = "Grade is required (e.g., A+, A, B, C).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validateForm()) return;

    onSubmit({
      name: name.trim(),
      section: section.trim().toUpperCase(),
      marks: Number(marks),
      grade: grade.trim().toUpperCase(),
    });
  }

  function handleAutoFillGrade() {
    const numericMarks = Number(marks);
    if (marks === "" || Number.isNaN(numericMarks) || numericMarks < 0 || numericMarks > 100) {
      setErrors({
        ...errors,
        marks: "Enter marks between 0 and 100 first to auto-calculate grade.",
      });
      return;
    }
    setGrade(calculateSuggestedGrade(numericMarks));
    setErrors({ ...errors, grade: "" });
  }

  return (
    <section className="card form-card">
      <div className="form-header">
        <h2>{isEditMode ? "Edit Student" : "Add New Student"}</h2>
        <p className="muted-text">
          {isEditMode
            ? `Updating record for ${initialStudent.name}`
            : "Fill in the student details and submit to save in JSON Server."}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="student-name">Name</label>
          <input
            id="student-name"
            type="text"
            className={`input-control ${errors.name ? "input-error" : ""}`}
            placeholder="e.g., Aarav Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="student-section">Section</label>
          <input
            id="student-section"
            type="text"
            className={`input-control ${errors.section ? "input-error" : ""}`}
            placeholder="e.g., A, B, C"
            value={section}
            onChange={(e) => setSection(e.target.value)}
          />
          {errors.section && (
            <span className="error-text">{errors.section}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="student-marks">Marks (0 - 100)</label>
          <input
            id="student-marks"
            type="number"
            min="0"
            max="100"
            className={`input-control ${errors.marks ? "input-error" : ""}`}
            placeholder="e.g., 88"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
          />
          {errors.marks && <span className="error-text">{errors.marks}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="student-grade">Grade</label>
          <div className="grade-row">
            <input
              id="student-grade"
              type="text"
              className={`input-control ${errors.grade ? "input-error" : ""}`}
              placeholder="e.g., A+, A, B, C, D, F"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleAutoFillGrade}
            >
              Auto Grade
            </button>
          </div>
          {errors.grade && <span className="error-text">{errors.grade}</span>}
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Saving..."
              : isEditMode
              ? "Save Changes"
              : "Add Student"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
