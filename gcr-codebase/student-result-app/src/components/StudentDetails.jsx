import React from "react";

function StudentDetails({ student, onBack }) {
  if (!student) {
    return (
      <section className="card details-card">
        <p>No student selected.</p>
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Back to List
        </button>
      </section>
    );
  }

  const numericMarks = Number(student.marks || 0);
  const resultStatus = numericMarks >= 40 ? "Passed" : "Needs Improvement";

  return (
    <section className="card details-card">
      <div className="details-header">
        <div>
          <span className="details-eyebrow">Student Result Card</span>
          <h2>{student.name}</h2>
        </div>
        <span
          className={`badge ${
            numericMarks >= 40 ? "badge-success" : "badge-danger"
          }`}
        >
          {resultStatus}
        </span>
      </div>

      <div className="details-grid">
        <div className="detail-item">
          <span className="detail-label">Student ID</span>
          <strong className="detail-value">#{student.id}</strong>
        </div>
        <div className="detail-item">
          <span className="detail-label">Full Name</span>
          <strong className="detail-value">{student.name}</strong>
        </div>
        <div className="detail-item">
          <span className="detail-label">Section</span>
          <strong className="detail-value">Section {student.section}</strong>
        </div>
        <div className="detail-item">
          <span className="detail-label">Marks Obtained</span>
          <strong className="detail-value">{student.marks} / 100</strong>
        </div>
        <div className="detail-item">
          <span className="detail-label">Grade</span>
          <strong className="detail-value">{student.grade}</strong>
        </div>
        <div className="detail-item">
          <span className="detail-label">Result Status</span>
          <strong className="detail-value">{resultStatus}</strong>
        </div>
      </div>

      <div className="details-actions">
        <button type="button" className="btn btn-primary" onClick={onBack}>
          ← Back to Student List
        </button>
      </div>
    </section>
  );
}

export default StudentDetails;
