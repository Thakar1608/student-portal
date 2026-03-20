import { NavLink, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import "../styles/sidebar.css";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>🎓 EduPortal</h2>
      </div>
      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
          <span className="icon">📊</span>
          <span>Overview</span>
        </NavLink>
        <NavLink to="/directory" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
          <span className="icon">👥</span>
          <span>Directory</span>
        </NavLink>
        <NavLink to="/notices" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
          <span className="icon">📢</span>
          <span>Notice Board</span>
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
          <span className="icon">👤</span>
          <span>My Profile</span>
        </NavLink>
      </nav>
      
      <div style={{ padding: '0 16px', marginTop: 'auto' }}>
        <button onClick={handleLogout} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255, 60, 60, 0.1)', color: '#ff6b6b', padding: '12px 16px', border: '1px solid rgba(255, 60, 60, 0.2)', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.3s' }}>
          <span className="icon">🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
