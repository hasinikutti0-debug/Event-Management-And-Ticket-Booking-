import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, UserCheck, Ticket } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      await register(formData.name, formData.email, formData.password, formData.role);
      toast.success('Account created! Signing you in...');
      setTimeout(() => navigate('/dashboard'), 1200);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => setFormData(f => ({ ...f, [field]: e.target.value }));

  const roles = [
    { value: 'user',      label: 'Attendee',   desc: 'Browse and book event tickets' },
    { value: 'organizer', label: 'Organizer',   desc: 'Create and manage your events' },
  ];

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 68px)', padding: '2rem 1rem', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)', width: '500px', height: '400px', background: 'radial-gradient(ellipse, rgba(16,185,129,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: '460px', position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg, var(--secondary), #059669)', marginBottom: '1rem', boxShadow: '0 8px 24px rgba(16,185,129,0.3)' }}>
            <Ticket size={28} color="white" />
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Create your account</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.9375rem' }}>Join thousands of event lovers on EventTix</p>
        </div>

        <div className="glass-panel" style={{ padding: '2rem' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.125rem' }}>
            {/* Name */}
            <div>
              <label className="form-label">Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-subtle)', pointerEvents: 'none' }} />
                <input id="reg-name" type="text" className="input-field" placeholder="John Doe" style={{ paddingLeft: '2.75rem' }}
                  value={formData.name} onChange={set('name')} required autoComplete="name" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="form-label">Email address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-subtle)', pointerEvents: 'none' }} />
                <input id="reg-email" type="email" className="input-field" placeholder="you@example.com" style={{ paddingLeft: '2.75rem' }}
                  value={formData.email} onChange={set('email')} required autoComplete="email" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-subtle)', pointerEvents: 'none' }} />
                <input id="reg-password" type="password" className="input-field" placeholder="Min. 6 characters" style={{ paddingLeft: '2.75rem' }}
                  value={formData.password} onChange={set('password')} required autoComplete="new-password" />
              </div>
            </div>

            {/* Role selector */}
            <div>
              <label className="form-label">I want to...</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                {roles.map(r => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setFormData(f => ({ ...f, role: r.value }))}
                    style={{
                      padding: '1rem',
                      borderRadius: '10px',
                      border: `1px solid ${formData.role === r.value ? 'var(--primary)' : 'var(--border-bright)'}`,
                      background: formData.role === r.value ? 'rgba(99,102,241,0.12)' : 'rgba(255,255,255,0.03)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <UserCheck size={15} style={{ color: formData.role === r.value ? 'var(--primary)' : 'var(--text-muted)' }} />
                      <span style={{ fontWeight: 600, fontSize: '0.9rem', color: formData.role === r.value ? 'var(--text-main)' : 'var(--text-muted)' }}>{r.label}</span>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', lineHeight: 1.4 }}>{r.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <button id="reg-submit" type="submit" className="btn-primary"
              style={{ marginTop: '0.5rem', width: '100%', padding: '0.875rem' }} disabled={loading}>
              {loading ? 'Creating account...' : 'Create Free Account'}
            </button>
          </form>

          <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
            <div style={{ height: '1px', background: 'var(--border)', marginBottom: '1.5rem' }} />
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
