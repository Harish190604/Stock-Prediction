import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { TrendingUp, LogOut, LayoutDashboard, History, BarChart3, Shield, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  const navLinkStyle = (path) => {
    const active = location.pathname === path;
    return {
      display: 'flex',
      alignItems: 'center',
      gap: '0.4rem',
      padding: '0.45rem 0.85rem',
      borderRadius: '8px',
      fontWeight: active ? 700 : 500,
      color: active ? '#0f766e' : '#334155',
      background: active ? '#f0fdfa' : 'transparent',
      border: active ? '1px solid rgba(15, 118, 110, 0.2)' : '1px solid transparent',
      transition: 'all 0.15s ease',
    };
  };

  return (
    <nav style={{ background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border)', boxShadow: '0 2px 10px rgba(15, 23, 42, 0.04)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1.5rem' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontWeight: 800, fontSize: '1.2rem' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '34px', height: '34px', borderRadius: '10px', background: 'linear-gradient(135deg, #0f766e, #2563eb)', color: '#fff' }}>
            <TrendingUp size={19} />
          </span>
          <span style={{ background: 'linear-gradient(135deg, #0f766e, #2563eb)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            StockPulse AI
          </span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
          {user ? (
            <>
              <Link to="/dashboard" className={`nav-pill-btn ${location.pathname === '/dashboard' ? 'active' : ''}`}>
                <LayoutDashboard size={15} /> Dashboard
              </Link>
              <Link to="/predict" className={`nav-pill-btn ${location.pathname === '/predict' ? 'active' : ''}`}>
                <BarChart3 size={15} /> Predict
              </Link>
              <Link to="/history" className={`nav-pill-btn ${location.pathname === '/history' ? 'active' : ''}`}>
                <History size={15} /> History
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className={`nav-pill-btn ${location.pathname === '/admin' ? 'active' : ''}`}>
                  <Shield size={15} /> Admin
                </Link>
              )}
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.84rem', fontWeight: 600, color: '#475569', padding: '0.35rem 0.75rem', background: '#f8fafc', borderRadius: '30em', border: '1px solid var(--border)' }}>
                <User size={14} color="#0f766e" /> {user.username || user.full_name || 'Trader'}
              </span>
              <button onClick={handleLogout} className="logout-expand-btn" title="Logout">
                <div className="sign">
                  <svg viewBox="0 0 512 512">
                    <path d="M377.9 105.9L500.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L377.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1-128 0c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM160 96L96 96c-17.7 0-32 14.3-32 32l0 256c0 17.7 14.3 32 32 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-53 0-96-43-96-96L0 128C0 75 43 32 96 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32z" />
                  </svg>
                </div>
                <div className="text">Logout</div>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-swipe-btn">Login</Link>
              <Link to="/register" className="nav-swipe-btn">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
