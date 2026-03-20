import { useEffect, useState } from "react";
import "../styles/layout.css";

export default function Notices() {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/notices")
      .then(res => res.json())
      .then(data => setNotices(data))
      .catch(console.error);
  }, []);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '12px', borderRadius: '12px' }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
        </div>
        <div>
          <h1 style={{ margin: '0 0 4px 0' }}>Notice Board</h1>
          <p style={{ margin: 0, color: 'rgba(255,255,255,0.6)' }}>Stay updated with official school announcements.</p>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px' }}>
        {notices.length === 0 ? (
          <p style={{ color: 'rgba(255,255,255,0.5)' }}>No official notices at this time.</p>
        ) : (
          notices.map((notice, i) => (
            <div key={notice.id} className="glass-card" style={{ 
              borderLeft: i % 2 === 0 ? '4px solid #3b82f6' : '4px solid #10b981',
              display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative', overflow: 'hidden'
            }}
             onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
             onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h3 style={{ margin: 0, color: '#fff', fontSize: '1.2rem', lineHeight: '1.3' }}>{notice.title}</h3>
                <span style={{ fontSize: '0.75rem', fontWeight: 'bold', background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '12px', color: 'rgba(255,255,255,0.8)' }}>
                  {notice.date}
                </span>
              </div>
              <p style={{ margin: 0, lineHeight: '1.6', color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem' }}>{notice.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
