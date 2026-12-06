import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getAllStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [viewMode, setViewMode] = useState("list"); // "list" | "form" | "details"
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleLoadStudents() {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const data = await getAllStudents();
      setStudents(data);
      setHasLoadedOnce(true);
    } catch (error) {
      setErrorMessage(
        `${error.message}. Make sure JSON Server is running on port 5000 (npm run server).`
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleAddClick() {
    setSelectedStudent(null);
    setErrorMessage("");
    setViewMode("form");
  }

  function handleEditClick(student) {
    setSelectedStudent(student);
    setErrorMessage("");
    setViewMode("form");
  }

  function handleViewDetailsClick(student) {
    setSelectedStudent(student);
    setErrorMessage("");
    setViewMode("details");
  }

  async function handleFormSubmit(studentData) {
    setIsLoading(true);
    setErrorMessage("");
    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, studentData);
        alert(
          'Student updated successfully! Click "Load Students" to see the updated list.'
        );
      } else {
        await addStudent(studentData);
        alert(
          'Student added successfully! Click "Load Students" to see the updated list.'
        );
      }
      setSelectedStudent(null);
      setViewMode("list");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDeleteClick(student) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.name}?`
    );
    if (!confirmed) return;

    setIsLoading(true);
    setErrorMessage("");
    try {
      await deleteStudent(student.id);
      alert(
        'Student deleted successfully! Click "Load Students" to see the updated list.'
      );
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  function handleBackToList() {
    setSelectedStudent(null);
    setErrorMessage("");
    setViewMode("list");
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-content">
          <h1>Student Result Management System</h1>
          <p>Manage student records (Name, Section, Marks, Grade)</p>
        </div>
      </header>

      <main className="main-container">
        {errorMessage && (
          <div className="alert-error" role="alert">
            <span>{errorMessage}</span>
            <button
              type="button"
              className="alert-close"
              onClick={() => setErrorMessage("")}
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        {viewMode === "list" && (
          <StudentList
            students={students}
            hasLoadedOnce={hasLoadedOnce}
            isLoading={isLoading}
            onLoadStudents={handleLoadStudents}
            onAddStudent={handleAddClick}
            onEditStudent={handleEditClick}
            onDeleteStudent={handleDeleteClick}
            onViewDetails={handleViewDetailsClick}
          />
        )}

        {viewMode === "form" && (
          <StudentForm
            key={selectedStudent ? selectedStudent.id : "new-student"}
            initialStudent={selectedStudent}
            isSubmitting={isLoading}
            onSubmit={handleFormSubmit}
            onCancel={handleBackToList}
          />
        )}

        {viewMode === "details" && (
          <StudentDetails
            student={selectedStudent}
            onBack={handleBackToList}
          />
        )}
      </main>
    </div>
  );
}

export default App;
