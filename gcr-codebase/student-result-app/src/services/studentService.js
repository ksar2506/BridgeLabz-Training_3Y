const API_BASE_URL = "http://localhost:5000/students";

/**
 * Shared response validator for Fetch API calls to JSON Server.
 */
async function handleResponse(response, actionLabel) {
  if (!response.ok) {
    throw new Error(
      `Failed to ${actionLabel} (HTTP ${response.status} ${response.statusText})`
    );
  }
  return response.json();
}

/**
 * Fetch all student records from JSON Server (GET).
 */
export async function getAllStudents() {
  const response = await fetch(API_BASE_URL);
  return handleResponse(response, "load students");
}

/**
 * Create a new student record in JSON Server (POST).
 */
export async function addStudent(studentData) {
  const response = await fetch(API_BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(studentData),
  });
  return handleResponse(response, "add student");
}

/**
 * Update an existing student record in JSON Server (PUT).
 */
export async function updateStudent(id, studentData) {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id, ...studentData }),
  });
  return handleResponse(response, "update student");
}

/**
 * Delete a student record from JSON Server (DELETE).
 */
export async function deleteStudent(id) {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response, "delete student");
}
