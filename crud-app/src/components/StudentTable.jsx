import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

function StudentTable({ students, setEditingStudent, deleteStudent }) {
  return (
    <table className="student-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Course</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.length === 0 ? (
          <tr>
            <td colSpan="4" style={{ textAlign: "center" }}>
              No records found.
            </td>
          </tr>
        ) : (
          students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>
                <button onClick={() => setEditingStudent(student)}>
                  <FaEdit />
                </button>
                <button onClick={() => deleteStudent(student.id)}>
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default StudentTable;