import { useEffect, useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import { getStudents, addStudent, deleteStudent } from "../services/studentService";
import "../styles/dashboard.css";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const data = await getStudents();
    setStudents(data);
  };

  const logout = async () => {
    await signOut(auth);
    navigate("/");
  };

  const submit = async (e) => {
    e.preventDefault();
    await addStudent(form);
    loadStudents();
    e.target.reset();
  };

  return (
    <div className="dashboard">
      {/* HEADER */}
      <div className="dashboard-header">
        <h2>Student Dashboard</h2>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      {/* FORM */}
      <form className="student-form" onSubmit={submit}>
        <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Roll No" onChange={e => setForm({ ...form, rollNo: e.target.value })} />
        <input placeholder="Class" onChange={e => setForm({ ...form, class: e.target.value })} />
        <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
        <button className="add-btn">Add Student</button>
      </form>

      {/* TABLE */}
      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll</th>
            <th>Class</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.rollNo}</td>
              <td>{s.class}</td>
              <td>{s.email}</td>
              <td>
                <button className="delete-btn" onClick={() => deleteStudent(s.id).then(loadStudents)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
