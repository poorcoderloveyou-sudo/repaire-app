import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/tracking', label: 'Tracking' },
  { to: '/contact', label: 'Contact' },
  { to: '/admin', label: 'Admin' },
  { to: '/repairer', label: 'Repairer' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path;

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 50,
        backdropFilter: 'blur(16px)',
        background: 'rgba(15,23,42,0.85)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1.5rem',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <Link
          to='/'
          style={{
            fontSize: '1.6rem',
            fontWeight: 700,
            color: '#06B6D4',
            textDecoration: 'none',
            letterSpacing: '-0.03em',
          }}
        >
          Fix<span style={{ color: '#F1F5F9' }}>Go</span>
        </Link>

        {/* Desktop links */}
        <div
          style={{
            display: 'flex',
            gap: '2rem',
            alignItems: 'center',
          }}
          className='desktop-nav'
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                fontSize: '14px',
                fontWeight: 500,
                color: isActive(link.to) ? '#06B6D4' : '#94A3B8',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.target.style.color = '#06B6D4')}
              onMouseLeave={(e) =>
                (e.target.style.color = isActive(link.to) ? '#06B6D4' : '#94A3B8')
              }
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop buttons */}
        <div style={{ display: 'flex', gap: '10px' }} className='desktop-nav'>
          <Link to='/login' style={{ textDecoration: 'none' }}>
            <button
              style={{
                padding: '8px 18px',
                borderRadius: '100px',
                border: '1px solid rgba(6,182,212,0.4)',
                background: 'transparent',
                color: '#06B6D4',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Login
            </button>
          </Link>
          <Link to='/request' style={{ textDecoration: 'none' }}>
            <button
              style={{
                padding: '8px 18px',
                borderRadius: '100px',
                border: 'none',
                background: '#06B6D4',
                color: '#020617',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Request Repair
            </button>
          </Link>
        </div>

        {/* Hamburger — mobile only */}
        <button
          className='mobile-menu-btn'
          onClick={() => setOpen(!open)}
          style={{
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '10px',
            width: '40px',
            height: '40px',
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#94A3B8',
            fontSize: '18px',
          }}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          style={{
            background: '#0D1117',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            padding: '1.25rem 1.5rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              style={{
                padding: '11px 14px',
                borderRadius: '10px',
                fontSize: '14px',
                fontWeight: 500,
                color: isActive(link.to) ? '#06B6D4' : '#94A3B8',
                textDecoration: 'none',
                background: isActive(link.to)
                  ? 'rgba(6,182,212,0.08)'
                  : 'transparent',
              }}
            >
              {link.label}
            </Link>
          ))}

          {/* Mobile CTA buttons */}
          <div
            style={{
              display: 'flex',
              gap: '10px',
              marginTop: '12px',
              paddingTop: '12px',
              borderTop: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <Link
              to='/login'
              onClick={() => setOpen(false)}
              style={{ flex: 1, textDecoration: 'none' }}
            >
              <button
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '100px',
                  border: '1px solid rgba(6,182,212,0.4)',
                  background: 'transparent',
                  color: '#06B6D4',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                Login
              </button>
            </Link>
            <Link
              to='/request'
              onClick={() => setOpen(false)}
              style={{ flex: 1, textDecoration: 'none' }}
            >
              <button
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '100px',
                  border: 'none',
                  background: '#06B6D4',
                  color: '#020617',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Request Repair
              </button>
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
