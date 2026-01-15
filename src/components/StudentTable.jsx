import { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../services/studentService";
import "../styles/table.css";

export default function StudentTable() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    getStudents().then(setStudents);
  }, []);

  const remove = async (id) => {
    await deleteStudent(id);
    setStudents(students.filter(s => s.id !== id));
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th><th>Roll</th><th>Class</th><th>Email</th><th>Phone</th><th>Action</th>
        </tr>
      </thead>
      <tbody>
        {students.map(s => (
          <tr key={s.id}>
            <td>{s.name}</td>
            <td>{s.rollNo}</td>
            <td>{s.class}</td>
            <td>{s.email}</td>
            <td>{s.phone}</td>
            <td><button onClick={() => remove(s.id)}>Delete</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
