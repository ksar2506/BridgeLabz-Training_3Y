import React, { useState } from "react";

const PAGE_SIZE = 5;

function getGradeBadgeClass(grade) {
  const normalized = (grade || "").trim().toUpperCase();
  if (normalized === "A+" || normalized === "A") return "badge badge-success";
  if (normalized === "B+" || normalized === "B") return "badge badge-info";
  if (normalized === "C" || normalized === "D") return "badge badge-warning";
  return "badge badge-danger";
}

function StudentList({
  students,
  hasLoadedOnce,
  isLoading,
  onLoadStudents,
  onAddStudent,
  onEditStudent,
  onDeleteStudent,
  onViewDetails,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sectionFilter, setSectionFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const uniqueSections = Array.from(
    new Set(students.map((s) => s.section).filter(Boolean))
  ).sort();

  const filteredStudents = students.filter((student) => {
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !query ||
      student.name.toLowerCase().includes(query) ||
      student.section.toLowerCase().includes(query) ||
      student.grade.toLowerCase().includes(query);

    const matchesSection =
      sectionFilter === "ALL" || student.section === sectionFilter;

    return matchesSearch && matchesSection;
  });

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === "name-asc") return a.name.localeCompare(b.name);
    if (sortBy === "name-desc") return b.name.localeCompare(a.name);
    if (sortBy === "marks-desc") return Number(b.marks) - Number(a.marks);
    if (sortBy === "marks-asc") return Number(a.marks) - Number(b.marks);
    return 0;
  });

  const totalPages = Math.max(1, Math.ceil(sortedStudents.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedStudents = sortedStudents.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  const averageMarks =
    students.length > 0
      ? (
          students.reduce((sum, s) => sum + Number(s.marks || 0), 0) /
          students.length
        ).toFixed(1)
      : "0.0";

  const highestMarks =
    students.length > 0
      ? Math.max(...students.map((s) => Number(s.marks || 0)))
      : 0;

  return (
    <section className="card">
      <div className="toolbar">
        <div>
          <h2>Student Results</h2>
          <p className="muted-text">
            Click <strong>Load Students</strong> to fetch the latest records from
            JSON Server.
          </p>
        </div>

        <div className="toolbar-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setCurrentPage(1);
              onLoadStudents();
            }}
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Load Students"}
          </button>

          <button
            type="button"
            className="btn btn-success"
            onClick={onAddStudent}
            disabled={isLoading}
          >
            + Add Student
          </button>
        </div>
      </div>

      {students.length > 0 && (
        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-label">Total Students</span>
            <strong className="stat-value">{students.length}</strong>
          </div>
          <div className="stat-box">
            <span className="stat-label">Average Marks</span>
            <strong className="stat-value">{averageMarks}</strong>
          </div>
          <div className="stat-box">
            <span className="stat-label">Highest Marks</span>
            <strong className="stat-value">{highestMarks}</strong>
          </div>
        </div>
      )}

      <div className="filters-bar">
        <input
          type="text"
          className="input-control"
          placeholder="Search by name, section, or grade..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          className="input-control"
          value={sectionFilter}
          onChange={(e) => {
            setSectionFilter(e.target.value);
            setCurrentPage(1);
          }}
          aria-label="Filter by section"
        >
          <option value="ALL">All Sections</option>
          {uniqueSections.map((sec) => (
            <option key={sec} value={sec}>
              Section {sec}
            </option>
          ))}
        </select>

        <select
          className="input-control"
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value);
            setCurrentPage(1);
          }}
          aria-label="Sort students"
        >
          <option value="default">Sort: Default</option>
          <option value="name-asc">Name (A - Z)</option>
          <option value="name-desc">Name (Z - A)</option>
          <option value="marks-desc">Marks (High - Low)</option>
          <option value="marks-asc">Marks (Low - High)</option>
        </select>
      </div>

      {isLoading ? (
        <div className="empty-state">
          <p>Fetching student data from server...</p>
        </div>
      ) : !hasLoadedOnce ? (
        <div className="empty-state">
          <p>No data loaded yet.</p>
          <p className="muted-text">
            Press <strong>Load Students</strong> above to display records.
          </p>
        </div>
      ) : sortedStudents.length === 0 ? (
        <div className="empty-state">
          <p>No matching students found.</p>
        </div>
      ) : (
        <>
          <div className="table-wrapper">
            <table className="student-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Section</th>
                  <th>Marks</th>
                  <th>Grade</th>
                  <th className="actions-col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedStudents.map((student, idx) => (
                  <tr key={student.id}>
                    <td>{startIndex + idx + 1}</td>
                    <td className="student-name">{student.name}</td>
                    <td>Section {student.section}</td>
                    <td>{student.marks} / 100</td>
                    <td>
                      <span className={getGradeBadgeClass(student.grade)}>
                        {student.grade}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button
                        type="button"
                        className="btn btn-sm btn-info"
                        onClick={() => onViewDetails(student)}
                      >
                        View Details
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-warning"
                        onClick={() => onEditStudent(student)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        onClick={() => onDeleteStudent(student)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                disabled={safePage === 1}
                onClick={() => setCurrentPage(safePage - 1)}
              >
                Previous
              </button>
              <span className="page-info">
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                disabled={safePage === totalPages}
                onClick={() => setCurrentPage(safePage + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default StudentList;
