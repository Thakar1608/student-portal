import { useEffect, useState } from "react";
import { getStudents, addStudent, deleteStudent } from "../services/studentService";
import "../styles/layout.css";

export default function Directory() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({});

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const data = await getStudents();
    setStudents(data);
  };

  const submit = async (e) => {
    e.preventDefault();
    await addStudent(form);
    loadStudents();
    e.target.reset();
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <h1 style={{ margin: '0 0 8px 0' }}>Class Directory</h1>
        <p style={{ margin: 0, color: 'rgba(255,255,255,0.6)' }}>Add new peers and manage student records effortlessly.</p>
      </div>

      {/* Styled Form */}
      <div className="glass-card" style={{ padding: '32px' }}>
        <h3 style={{ marginTop: 0, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#646cff" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>
          Enroll New Student
        </h3>
        <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', alignItems: 'end' }}>
          <div style={inputGroup}>
            <label style={labelStyle}>Full Name</label>
            <input required placeholder="e.g. Rahul Sharma" onChange={e => setForm({ ...form, name: e.target.value })} style={inputStyle} />
          </div>
          <div style={inputGroup}>
            <label style={labelStyle}>Roll / ID No.</label>
            <input required placeholder="e.g. 101" onChange={e => setForm({ ...form, rollNo: e.target.value })} style={inputStyle} />
          </div>
          <div style={inputGroup}>
            <label style={labelStyle}>Course / Class</label>
            <input required placeholder="e.g. BCA Semester 2" onChange={e => setForm({ ...form, class: e.target.value })} style={inputStyle} />
          </div>
          <div style={inputGroup}>
            <label style={labelStyle}>Email Address</label>
            <input required type="email" placeholder="rahul@example.com" onChange={e => setForm({ ...form, email: e.target.value })} style={inputStyle} />
          </div>
          <button style={btnStyle} onMouseEnter={e => e.currentTarget.style.opacity = '0.9'} onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            + Add Student
          </button>
        </form>
      </div>

      {/* Sleek Table with Scroll */}
      <div className="glass-card" style={{ padding: '0', overflowX: 'auto', maxHeight: '420px', overflowY: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', position: 'relative' }}>
          <thead style={{ position: 'sticky', top: 0, zIndex: 1, background: '#1e293b', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
            <tr>
              <th style={thStyle}>Student Info</th>
              <th style={thStyle}>Roll No</th>
              <th style={thStyle}>Class</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr><td colSpan="4" style={{ padding: '24px', textAlign: 'center', color: 'rgba(255,255,255,0.5)' }}>No students enrolled yet.</td></tr>
            ) : (
              students.map(s => (
                <tr key={s.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={tdStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #a8c0ff 0%, #3f2b96 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                        {s.name.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: '600' }}>{s.name}</div>
                        <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>{s.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={tdStyle}><span style={{ background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '6px', fontSize: '0.9rem' }}>{s.rollNo}</span></td>
                  <td style={tdStyle}>{s.class}</td>
                  <td style={tdStyle}>
                    <button style={deleteBtnStyle} onClick={() => deleteStudent(s.id).then(loadStudents)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const inputGroup = { display: 'flex', flexDirection: 'column', gap: '8px' };
const labelStyle = { fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', fontWeight: '500' };
const inputStyle = { padding: '12px 16px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.3)', color: 'white', fontFamily: 'inherit', fontSize: '1rem', transition: 'border 0.3s', outline: 'none' };
const btnStyle = { padding: '12px 24px', borderRadius: '10px', background: 'linear-gradient(135deg, #646cff 0%, #535bf2 100%)', color: 'white', fontWeight: '600', border: 'none', cursor: 'pointer', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' };
const thStyle = { padding: '16px 24px', color: 'rgba(255,255,255,0.6)', fontWeight: '600', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.5px' };
const tdStyle = { padding: '16px 24px', verticalAlign: 'middle' };
const deleteBtnStyle = { display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', borderRadius: '8px', background: 'rgba(255, 60, 60, 0.15)', color: '#ff6b6b', border: '1px solid rgba(255, 60, 60, 0.2)', cursor: 'pointer', transition: 'background 0.3s' };
