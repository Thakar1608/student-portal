
import { useState } from "react";
import { addStudent } from "../services/studentService";

export default function StudentForm() {
  const [student, setStudent] = useState({});

  const submit = (e) => {
    e.preventDefault();
    addStudent(student);
    e.target.reset();
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Name" onChange={(e) => setStudent({ ...student, name: e.target.value })} />
      <input placeholder="Roll No" onChange={(e) => setStudent({ ...student, rollNo: e.target.value })} />
      <input placeholder="Class" onChange={(e) => setStudent({ ...student, class: e.target.value })} />
      <input placeholder="Email" onChange={(e) => setStudent({ ...student, email: e.target.value })} />
      <input placeholder="Phone" onChange={(e) => setStudent({ ...student, phone: e.target.value })} />
      <button>Add Student</button>
    </form>
  );
}
