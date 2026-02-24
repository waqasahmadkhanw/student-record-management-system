import React, { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import "./App.css";
import { nanoid } from "@reduxjs/toolkit";

function App() {
  // Why: Store all student records in one place for CRUD operations
  // What: An array of objects where each object is a student
  const [students, setStudents] = useState([]);

  // Why: To store the student being edited
  const [editingStudent, setEditingStudent] = useState(null);

  // How: Add a new student to the array
  const addStudent = (student) => {
    setStudents([...students, { ...student, id:nanoid() }]); // Unique ID using timestamp
  };

  // How: Update existing student by mapping through array
  const updateStudent = (updatedStudent) => {
    setStudents(
      students.map((stu) =>
        stu.id === updatedStudent.id ? updatedStudent : stu
      )
    );
    setEditingStudent(null); // Clear editing state
  };

  // How: Delete student by filtering out the ID
  const deleteStudent = (id) => {
    setStudents(students.filter((stu) => stu.id !== id));
  };

  return (
    <div className="app">
      <h1>Student Record Management System</h1>

      {/* Form Component */}
      {/* Where: Pass functions as props to handle add/update */}
      <StudentForm
        addStudent={addStudent}
        updateStudent={updateStudent}
        editingStudent={editingStudent}
      />

      {/* Table Component */}
      {/* What: Displays all records dynamically */}
      <StudentTable
        students={students}
        setEditingStudent={setEditingStudent}
        deleteStudent={deleteStudent}
      />
    </div>
  );
}

export default App;