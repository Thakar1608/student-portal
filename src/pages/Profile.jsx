import { auth } from "../firebase/firebase";
import "../styles/layout.css";

export default function Profile() {
  const user = auth.currentUser;

  if (!user) {
    return <div className="animate-fade-in" style={{ textAlign: 'center', marginTop: '50px' }}>Loading profile...</div>;
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      
      {/* Profile Card */}
      <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>
        
        {/* Cover Photo Area */}
        <div style={{ height: '200px', background: 'url(https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80) center/cover', position: 'relative' }}>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '100px', background: 'linear-gradient(to top, rgba(15, 23, 42, 1), transparent)' }}></div>
        </div>
        
        {/* Info Section */}
        <div style={{ padding: '0 40px 40px', position: 'relative', marginTop: '-60px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '24px', marginBottom: '32px' }}>
            {/* Avatar */}
            <div style={{ position: 'relative' }}>
              {user.photoURL ? (
                <img src={user.photoURL} alt="Profile" style={{ width: '130px', height: '130px', borderRadius: '50%', border: '6px solid #0f172a', objectFit: 'cover', background: '#fff' }} />
              ) : (
                <div style={{ width: '130px', height: '130px', borderRadius: '50%', background: '#646cff', border: '6px solid #0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 'bold' }}>
                  {user.displayName?.charAt(0) || "U"}
                </div>
              )}
              <div style={{ position: 'absolute', bottom: '10px', right: '10px', width: '20px', height: '20px', background: '#10b981', borderRadius: '50%', border: '3px solid #0f172a' }}></div>
            </div>
            
            {/* Main Details */}
            <div style={{ paddingBottom: '10px' }}>
              <h1 style={{ margin: '0 0 4px 0', fontSize: '2.5rem' }}>{user.displayName || "Student User"}</h1>
              <p style={{ margin: 0, color: '#a8c0ff', fontSize: '1.1rem', fontWeight: '500' }}>Verified Student Account</p>
            </div>
          </div>
          
          {/* Detailed Info Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div className="glass-card" style={{ padding: '24px' }}>
              <h4 style={{ margin: '0 0 16px 0', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem' }}>Contact Information</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  <span>{user.email}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  <span>+91 98765 43210</span>
                </div>
              </div>
            </div>
            
            <div className="glass-card" style={{ padding: '24px' }}>
              <h4 style={{ margin: '0 0 16px 0', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem' }}>Account Security</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                  <span>Google Authentication Active</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>
                  <span>Last active: {user.metadata?.lastSignInTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
