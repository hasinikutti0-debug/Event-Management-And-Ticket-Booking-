import { Link } from 'react-router-dom';
import { Ticket, Twitter, Instagram, Linkedin, Github, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'rgba(6,11,24,0.8)', marginTop: 'auto' }}>
      <div className="container" style={{ padding: '3rem 1.5rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem', marginBottom: '2.5rem' }}>
          {/* Brand */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '1rem' }}>
              <Ticket size={26} />
              EventTix
            </Link>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.7, maxWidth: '240px' }}>
              The modern platform for discovering and booking unforgettable live events.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
              {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', transition: 'all 0.2s' }}
                  onMouseOver={e => { e.currentTarget.style.color = 'var(--primary)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'; }}
                  onMouseOut={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}>
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Discover */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.9375rem' }}>Discover</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {['Browse Events', 'Tech Events', 'Music Events', 'Business Events', 'Sports Events'].map(item => (
                <li key={item}>
                  <Link to="/events" style={{ color: 'var(--text-muted)', fontSize: '0.875rem', transition: 'color 0.2s' }}
                    onMouseOver={e => e.target.style.color = 'var(--text-main)'}
                    onMouseOut={e => e.target.style.color = 'var(--text-muted)'}>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.9375rem' }}>Account</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {[
                { label: 'Sign Up', to: '/register' },
                { label: 'Login', to: '/login' },
                { label: 'Dashboard', to: '/dashboard' },
                { label: 'Organizer Portal', to: '/register' },
              ].map(item => (
                <li key={item.label}>
                  <Link to={item.to} style={{ color: 'var(--text-muted)', fontSize: '0.875rem', transition: 'color 0.2s' }}
                    onMouseOver={e => e.target.style.color = 'var(--text-main)'}
                    onMouseOut={e => e.target.style.color = 'var(--text-muted)'}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.9375rem' }}>Contact</h4>
            <a href="mailto:support@eventtix.com" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.75rem', transition: 'color 0.2s' }}
              onMouseOver={e => e.currentTarget.style.color = 'var(--primary)'}
              onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}>
              <Mail size={15} /> support@eventtix.com
            </a>
            <p style={{ color: 'var(--text-subtle)', fontSize: '0.8125rem', lineHeight: 1.6 }}>
              Mon–Fri, 9am – 6pm IST
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: 'var(--text-subtle)', fontSize: '0.8125rem' }}>
            © {currentYear} EventTix. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map(item => (
              <a key={item} href="#" style={{ color: 'var(--text-subtle)', fontSize: '0.8125rem', transition: 'color 0.2s' }}
                onMouseOver={e => e.target.style.color = 'var(--text-main)'}
                onMouseOut={e => e.target.style.color = 'var(--text-subtle)'}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
