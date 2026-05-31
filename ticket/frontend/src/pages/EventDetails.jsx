import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, Users, ArrowLeft, Tag } from 'lucide-react';
import api from '../api/axios';
import { supabase } from '../supabaseClient';
const CATEGORY_GRADIENTS = {
  Tech:     'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
  Music:    'linear-gradient(135deg, #4a044e 0%, #831843 100%)',
  Business: 'linear-gradient(135deg, #451a03 0%, #78350f 100%)',
  Art:      'linear-gradient(135deg, #042f2e 0%, #134e4a 100%)',
  Sports:   'linear-gradient(135deg, #052e16 0%, #14532d 100%)',
};

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data, error } = await supabase.from('events').select('*').eq('id', id).single();
        if (error) throw error;
        setEvent(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  if (loading) return (
    <div className="loading-page container" style={{ paddingTop: '4rem' }}>
      <div className="spinner" />
      <span>Loading event details...</span>
    </div>
  );

  if (!event) return (
    <div className="empty-state container" style={{ paddingTop: '4rem' }}>
      <h2>Event not found</h2>
      <Link to="/events" className="btn-primary">Browse Events</Link>
    </div>
  );

  return (
    <div className="container" style={{ padding: '2.5rem 0 5rem' }}>
      {/* Back link */}
      <Link to="/events" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.75rem', transition: 'color 0.2s' }}
        onMouseOver={e => e.currentTarget.style.color = 'var(--text-main)'}
        onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}>
        <ArrowLeft size={16} /> Back to Events
      </Link>

      {/* Hero Image */}
      <div style={{ height: 'clamp(250px, 40vw, 420px)', borderRadius: '20px', marginBottom: '2.5rem', position: 'relative', overflow: 'hidden', background: CATEGORY_GRADIENTS[event.category] || CATEGORY_GRADIENTS.Tech }}>
        {event.image_url && (
          <img src={event.image_url} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        )}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,11,24,0.7) 0%, transparent 50%)' }} />
        <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.75rem', display: 'flex', gap: '0.625rem' }}>
          <span className="badge badge-primary" style={{ fontSize: '0.8125rem' }}>
            <Tag size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
            {event.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', alignItems: 'start' }}>
        {/* Left — Description */}
        <div style={{ flex: '2 1 500px' }}>
          <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
            {event.title}
          </h1>

          <div className="glass-panel" style={{ padding: '1.75rem', marginBottom: '1.5rem' }}>
            <h3 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '1.0625rem' }}>About this Event</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.85, whiteSpace: 'pre-line' }}>
              {event.description || 'No description provided.'}
            </p>
          </div>
        </div>

        {/* Right — Booking Card */}
        <div>
          <div className="glass-panel" style={{ padding: '2rem', position: 'sticky', top: '88px' }}>
            <div style={{ fontSize: '2.25rem', fontWeight: 900, marginBottom: '0.25rem', letterSpacing: '-0.02em' }}>
              {event.price === 0 ? (
                <span style={{ color: 'var(--secondary)' }}>Free</span>
              ) : (
                <span>${Number(event.price).toFixed(2)}</span>
              )}
            </div>
            {event.price > 0 && <p style={{ color: 'var(--text-subtle)', fontSize: '0.8125rem', marginBottom: '1.75rem' }}>per ticket</p>}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              {[
                { icon: <Calendar size={18} />, value: new Date(event.event_date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) },
                { icon: <Clock size={18} />, value: new Date(event.event_date).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) },
                { icon: <MapPin size={18} />, value: event.location },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.875rem', alignItems: 'flex-start', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '1px' }}>{item.icon}</span>
                  <span style={{ lineHeight: 1.5 }}>{item.value}</span>
                </div>
              ))}
            </div>

            <Link to={`/book/${event.id}`} className="btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', fontSize: '1rem', padding: '0.9rem' }}>
              Book Now →
            </Link>

            <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-subtle)', marginTop: '1rem' }}>
              Secure checkout · Instant confirmation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
