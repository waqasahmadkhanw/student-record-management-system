import React, { useState, useEffect } from "react";

function StudentForm({ addStudent, updateStudent, editingStudent }) {
  // Why: Manage form fields as controlled components
  const [student, setStudent] = useState({ name: "", email: "", course: "" });

  // How: Populate form fields if editing
  useEffect(() => {
    if (editingStudent) setStudent(editingStudent);
  }, [editingStudent]);

  // Handle input change
  const handleChange = (e) => {
    // What: Dynamically update student object
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Why: Prevent empty fields
    if (!student.name || !student.email || !student.course) {
      alert("Please fill all fields!");
      return;
    }

    if (editingStudent) {
      // How: Call update function if editing
      updateStudent(student);
    } else {
      // How: Call add function if adding
      addStudent(student);
    }

    // Reset form
    setStudent({ name: "", email: "", course: "" });
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={student.name}
        onChange={handleChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={handleChange}
      />
      <input
        type="text"
        name="course"
        placeholder="Course"
        value={student.course}
        onChange={handleChange}
      />
      <button type="submit">{editingStudent ? "Update" : "Add"} Student</button>
    </form>
  );
}

export default StudentForm;