import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Ticket, User, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const session = user;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setMobileOpen(false), [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(6,11,24,0.92)' : 'rgba(6,11,24,0.7)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
        transition: 'all 0.3s ease',
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '68px' }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '-0.01em' }}>
            <Ticket size={26} />
            <span>EventTix</span>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
            <Link
              to="/events"
              style={{
                padding: '0.5rem 0.875rem',
                borderRadius: '8px',
                fontWeight: 500,
                fontSize: '0.9375rem',
                color: isActive('/events') ? 'var(--text-main)' : 'var(--text-muted)',
                background: isActive('/events') ? 'rgba(255,255,255,0.07)' : 'transparent',
                transition: 'all 0.2s',
              }}
              onMouseOver={e => { if (!isActive('/events')) e.currentTarget.style.color = 'var(--text-main)'; }}
              onMouseOut={e => { if (!isActive('/events')) e.currentTarget.style.color = 'var(--text-muted)'; }}
            >
              Explore Events
            </Link>

            {session ? (
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginLeft: '0.5rem' }}>
                <Link
                  to="/dashboard"
                  style={{
                    padding: '0.5rem 0.875rem',
                    borderRadius: '8px',
                    fontWeight: 500,
                    fontSize: '0.9375rem',
                    display: 'flex', alignItems: 'center', gap: '0.4rem',
                    color: isActive('/dashboard') ? 'var(--text-main)' : 'var(--text-muted)',
                    background: isActive('/dashboard') ? 'rgba(255,255,255,0.07)' : 'transparent',
                    transition: 'all 0.2s',
                  }}
                  onMouseOver={e => { if (!isActive('/dashboard')) e.currentTarget.style.color = 'var(--text-main)'; }}
                  onMouseOut={e => { if (!isActive('/dashboard')) e.currentTarget.style.color = 'var(--text-muted)'; }}
                >
                  <User size={16} /> Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.4rem',
                    padding: '0.5rem 0.875rem',
                    borderRadius: '8px',
                    fontWeight: 500,
                    fontSize: '0.9375rem',
                    background: 'rgba(239,68,68,0.1)',
                    color: '#F87171',
                    border: '1px solid rgba(239,68,68,0.2)',
                    transition: 'all 0.2s',
                  }}
                  onMouseOver={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.2)'; }}
                  onMouseOut={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.1)'; }}
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginLeft: '0.5rem' }}>
                <Link to="/login" style={{ padding: '0.5rem 0.875rem', borderRadius: '8px', fontWeight: 500, fontSize: '0.9375rem', color: 'var(--text-muted)', transition: 'color 0.2s' }}
                  onMouseOver={e => e.currentTarget.style.color = 'var(--text-main)'}
                  onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}>
                  Login
                </Link>
                <Link to="/register" className="btn-primary" style={{ padding: '0.5rem 1.125rem', fontSize: '0.9rem' }}>
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(o => !o)}
              style={{ display: 'none', marginLeft: '0.5rem', background: 'none', color: 'var(--text-muted)', padding: '0.25rem' }}
              id="mobile-menu-btn"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      <style>{`
        @media (max-width: 640px) {
          #mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
