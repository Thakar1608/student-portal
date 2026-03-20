import { useEffect, useState } from "react";
import { getStudents } from "../services/studentService";
import { auth } from "../firebase/firebase";
import "../styles/layout.css";

export default function Overview() {
  const [students, setStudents] = useState([]);
  const user = auth.currentUser;

  useEffect(() => {
    getStudents().then(data => setStudents(data));
  }, []);

  const studentCount = students.length;
  const recentStudents = [...students].reverse().slice(0, 4);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Welcome Banner */}
      <div style={{ 
        background: 'linear-gradient(135deg, #646cff 0%, #3f2b96 100%)', 
        borderRadius: '16px', 
        padding: '32px', 
        color: '#fff',
        boxShadow: '0 10px 30px -10px rgba(100, 108, 255, 0.5)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ margin: '0 0 8px 0', fontSize: '2.5rem' }}>
            Welcome back, {user?.displayName?.split(' ')[0] || "Student"}! 👋
          </h1>
          <p style={{ margin: 0, fontSize: '1.1rem', opacity: 0.9 }}>
            Here's what's happening with your portal today.
          </p>
        </div>
        {/* Decorative Circles */}
        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
        <div style={{ position: 'absolute', bottom: '-80px', right: '50px', width: '150px', height: '150px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        <StatCard 
          title="Total Students" 
          value={studentCount} 
          icon={<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#a8c0ff" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>} 
          color="#3b82f6" 
        />
        <StatCard 
          title="Pending Notices" 
          value="3" 
          icon={<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#a8c0ff" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>} 
          color="#f59e0b" 
        />
        <StatCard 
          title="Assignments Due" 
          value="2" 
          icon={<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#a8c0ff" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>} 
          color="#10b981" 
        />
      </div>

      {/* Recently Added Students */}
      <div className="glass-card" style={{ padding: '32px' }}>
        <h3 style={{ margin: '0 0 24px 0', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.3rem' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#646cff" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>
          Recently Enrolled Students
        </h3>
        {recentStudents.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
            {recentStudents.map(s => (
              <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #a8c0ff 0%, #3f2b96 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                    {s.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontWeight: '600' }}>{s.name}</div>
                    <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>Roll: {s.rollNo}</div>
                  </div>
                </div>
                <div style={{ background: 'rgba(100, 108, 255, 0.15)', color: '#a8c0ff', padding: '4px 12px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: 'bold' }}>{s.class}</div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: 'rgba(255,255,255,0.5)', margin: 0 }}>No students enrolled yet.</p>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '20px', transition: 'transform 0.3s', cursor: 'pointer', borderLeft: `4px solid ${color}` }}
      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{ background: `rgba(255,255,255,0.05)`, padding: '16px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {icon}
      </div>
      <div>
        <p style={{ margin: '0 0 4px 0', color: 'rgba(255,255,255,0.6)', fontWeight: '500' }}>{title}</p>
        <h3 style={{ margin: 0, fontSize: '2rem', color: '#fff' }}>{value}</h3>
      </div>
    </div>
  );
}
