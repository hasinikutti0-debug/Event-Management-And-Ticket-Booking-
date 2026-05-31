import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight, Zap, Music, Cpu, Briefcase, Palette, Trophy, Users, Star, TrendingUp } from 'lucide-react';
import api from '../api/axios';
import { supabase } from '../supabaseClient';
const CATEGORIES = [
  { name: 'Tech',     icon: <Cpu size={16} />,      color: '#6366F1' },
  { name: 'Music',    icon: <Music size={16} />,     color: '#EC4899' },
  { name: 'Business', icon: <Briefcase size={16} />, color: '#F59E0B' },
  { name: 'Art',      icon: <Palette size={16} />,   color: '#14B8A6' },
  { name: 'Sports',   icon: <Trophy size={16} />,    color: '#10B981' },
];

const STATS = [
  { value: '500+', label: 'Events Listed',    icon: <Calendar size={20} /> },
  { value: '12K+', label: 'Happy Attendees',  icon: <Users size={20} /> },
  { value: '4.9★', label: 'Average Rating',  icon: <Star size={20} /> },
  { value: '98%',  label: 'Satisfaction',     icon: <TrendingUp size={20} /> },
];

const CATEGORY_GRADIENTS = {
  Tech:     'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
  Music:    'linear-gradient(135deg, #4a044e 0%, #831843 100%)',
  Business: 'linear-gradient(135deg, #451a03 0%, #78350f 100%)',
  Art:      'linear-gradient(135deg, #042f2e 0%, #134e4a 100%)',
  Sports:   'linear-gradient(135deg, #052e16 0%, #14532d 100%)',
};

const Home = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data, error } = await supabase.from('events').select('*').limit(6);
        if (error) throw error;
        setFeaturedEvents(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section style={{ padding: '7rem 0 5rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Ambient blobs */}
        <div style={{ position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)', width: '700px', height: '500px', background: 'radial-gradient(ellipse, rgba(99,102,241,0.18) 0%, transparent 70%)', zIndex: 0, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '0', right: '-10%', width: '400px', height: '400px', background: 'radial-gradient(ellipse, rgba(16,185,129,0.1) 0%, transparent 70%)', zIndex: 0, pointerEvents: 'none' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          {/* Badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '9999px', padding: '0.35rem 1rem', fontSize: '0.8125rem', fontWeight: 600, color: '#818CF8', marginBottom: '1.75rem' }}>
            <Zap size={14} style={{ color: '#FBD33C' }} /> The #1 Platform for Live Events
          </div>

          <h1 style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-0.03em', marginBottom: '1.5rem' }}>
            Discover &amp; Book<br />
            <span className="gradient-text">Unforgettable Events</span>
          </h1>

          <p style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', color: 'var(--text-muted)', maxWidth: '580px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            From tech conferences to music festivals — find the best events happening near you and book your tickets in seconds.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/events" className="btn-primary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>
              Explore Events <ArrowRight size={18} />
            </Link>
            <Link to="/register" className="btn-secondary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>
              Become an Organizer
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────── */}
      <section style={{ padding: '2rem 0 4rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
            {STATS.map((s, i) => (
              <div key={i} className="glass-panel stat-card" style={{ animationDelay: `${i * 0.08}s` }}>
                <div style={{ color: 'var(--primary)', marginBottom: '0.75rem' }}>{s.icon}</div>
                <div className="stat-number">{s.value}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ────────────────────────────────────────── */}
      <section style={{ padding: '2rem 0 4rem' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.75rem' }}>
            <h2 className="section-title">Browse by Category</h2>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {CATEGORIES.map(cat => (
              <Link
                key={cat.name}
                to={`/events?category=${cat.name}`}
                className="category-pill"
                style={{ '--pill-color': cat.color }}
              >
                <span style={{ color: cat.color }}>{cat.icon}</span>
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Events ───────────────────────────────────── */}
      <section style={{ padding: '2rem 0 5rem' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 className="section-title">Featured Events</h2>
            <Link to="/events" style={{ color: 'var(--primary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9375rem' }}>
              View All <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="loading-page"><div className="spinner" /></div>
          ) : featuredEvents.length === 0 ? (
            // Placeholder cards when DB is empty
            <div className="card-grid stagger-children">
              {CATEGORIES.slice(0, 3).map((cat, i) => (
                <div key={i} className="glass-panel event-card">
                  <div className="event-card-image" style={{ background: CATEGORY_GRADIENTS[cat.name] }}>
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.2, fontSize: '5rem' }}>{cat.icon}</div>
                    <div className="event-card-badge">$49.99</div>
                    <div className="event-card-category">{cat.name}</div>
                  </div>
                  <div className="event-card-body">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.75rem' }}>Sample {cat.name} Event</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={14} /> TBD</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MapPin size={14} /> Your City</div>
                    </div>
                    <Link to="/events" className="btn-primary" style={{ width: '100%' }}>View Details</Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card-grid stagger-children">
              {featuredEvents.map(event => (
                <div key={event.id} className="glass-panel event-card">
                  <div className="event-card-image" style={{ background: CATEGORY_GRADIENTS[event.category] || CATEGORY_GRADIENTS.Tech }}>
                    {event.image_url && <img src={event.image_url} alt={event.title} />}
                    <div className="event-card-badge">${event.price}</div>
                    <div className="event-card-category">{event.category}</div>
                  </div>
                  <div className="event-card-body">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.75rem', lineHeight: 1.3 }}>{event.title}</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={14} /> {new Date(event.event_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MapPin size={14} /> {event.location}</div>
                    </div>
                    <Link to={`/events/${event.id}`} className="btn-primary" style={{ width: '100%' }}>View Details</Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────── */}
      <section style={{ padding: '2rem 0 6rem' }}>
        <div className="container">
          <div className="glass-panel glow-ring" style={{ padding: 'clamp(2rem, 5vw, 3.5rem)', textAlign: 'center', background: 'linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(16,185,129,0.06) 100%)' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.02em' }}>
              Ready to Host Your Event?
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '480px', margin: '0 auto 2rem', lineHeight: 1.7 }}>
              Join thousands of organizers who use EventTix to reach wider audiences and manage their events effortlessly.
            </p>
            <Link to="/register" className="btn-primary" style={{ fontSize: '1rem', padding: '0.875rem 2.25rem' }}>
              Get Started Free <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
