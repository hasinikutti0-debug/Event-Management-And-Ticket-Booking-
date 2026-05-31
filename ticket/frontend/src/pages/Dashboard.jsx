import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Ticket, Calendar, PlusCircle, Shield, Trash2, BarChart2, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabaseClient';
import { QRCodeSVG } from 'qrcode.react';
import toast from 'react-hot-toast';

const CATEGORY_GRADIENTS = {
  Tech:     'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
  Music:    'linear-gradient(135deg, #4a044e 0%, #831843 100%)',
  Business: 'linear-gradient(135deg, #451a03 0%, #78350f 100%)',
  Art:      'linear-gradient(135deg, #042f2e 0%, #134e4a 100%)',
  Sports:   'linear-gradient(135deg, #052e16 0%, #14532d 100%)',
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('bookings');
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [events, setEvents] = useState([]);
  const [allEvents, setAllEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [eventForm, setEventForm] = useState({
    title: '', description: '', event_date: '', location: '',
    category: 'Tech', price: 0, image_url: ''
  });
  const [creatingEvent, setCreatingEvent] = useState(false);

  const isOrganizer = user?.role === 'organizer';
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!user) { navigate('/login'); return; }

      try {
        // Fetch bookings with joined event data
        const { data: userBookings } = await supabase
          .from('bookings')
          .select('*, event:events(id, title, event_date, location, price, image_url, category)')
          .eq('user_id', user.id)
          .order('booked_at', { ascending: false });

        setBookings(userBookings || []);

        // Fetch events for organizers/admins
        if (isOrganizer) {
          const { data: myEvents } = await supabase
            .from('events')
            .select('*')
            .eq('organizer_id', user.id)
            .order('created_at', { ascending: false });
          setEvents(myEvents || []);
        }

        if (isAdmin) {
          const { data: allEvts } = await supabase
            .from('events')
            .select('*')
            .order('created_at', { ascending: false });
          setAllEvents(allEvts || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [navigate, user, isOrganizer, isAdmin]);

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    setCreatingEvent(true);
    try {
      const { data: newEvent, error } = await supabase
        .from('events')
        .insert([{
          title: eventForm.title,
          description: eventForm.description,
          event_date: eventForm.event_date,
          location: eventForm.location,
          category: eventForm.category,
          price: eventForm.price,
          image_url: eventForm.image_url || null,
          organizer_id: user.id,
        }])
        .select()
        .single();

      if (error) throw error;

      toast.success('Event published successfully! 🎉');
      setActiveTab('events');
      setEventForm({ title: '', description: '', event_date: '', location: '', category: 'Tech', price: 0, image_url: '' });
      setEvents(prev => [newEvent, ...prev]);
    } catch (error) {
      toast.error(error.message || 'Failed to create event.');
    } finally {
      setCreatingEvent(false);
    }
  };

  const handleDeleteEvent = async (id) => {
    if (!window.confirm('Delete this event? This cannot be undone.')) return;
    try {
      const { error } = await supabase.from('events').delete().eq('id', id);
      if (error) throw error;
      toast.success('Event removed.');
      setAllEvents(prev => prev.filter(e => e.id !== id));
      setEvents(prev => prev.filter(e => e.id !== id));
    } catch (error) {
      toast.error('Failed to delete event');
    }
  };

  if (loading) return (
    <div className="loading-page container" style={{ paddingTop: '4rem' }}>
      <div className="spinner" />
      <span>Loading your dashboard...</span>
    </div>
  );

  const tabs = [
    { id: 'bookings', label: 'My Bookings', icon: <Ticket size={16} /> },
    ...(isOrganizer ? [
      { id: 'events', label: 'My Events', icon: <BarChart2 size={16} /> },
      { id: 'create', label: 'Create Event', icon: <PlusCircle size={16} /> },
    ] : []),
    ...(isAdmin ? [{ id: 'admin', label: 'Admin Panel', icon: <Shield size={16} /> }] : []),
  ];

  return (
    <div className="container" style={{ padding: '2.5rem 0 5rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="page-title">Dashboard</h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Welcome back, <strong style={{ color: 'var(--text-main)' }}>{user?.name || user?.email}</strong>
          {isOrganizer && <span className="badge badge-primary" style={{ marginLeft: '0.75rem' }}>Organizer</span>}
          {isAdmin && <span className="badge" style={{ marginLeft: '0.75rem', background: 'rgba(245,158,11,0.15)', color: 'var(--accent)', border: '1px solid rgba(245,158,11,0.2)' }}>Admin</span>}
        </p>
      </div>

      {/* Tab Bar */}
      <div className="tab-bar" style={{ marginBottom: '2.5rem' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* ── MY BOOKINGS ──────────────────────────────────────── */}
      {activeTab === 'bookings' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {bookings.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon"><Ticket size={28} /></div>
              <h3 style={{ fontWeight: 600 }}>No bookings yet</h3>
              <p>You haven't booked any tickets. Explore events to get started!</p>
              <Link to="/events" className="btn-primary">Browse Events</Link>
            </div>
          ) : (
            bookings.map(booking => (
              <div key={booking.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                  <div style={{ background: 'rgba(99,102,241,0.12)', padding: '1rem', borderRadius: '14px', color: 'var(--primary)', flexShrink: 0 }}>
                    <Calendar size={28} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, marginBottom: '0.375rem' }}>{booking.event?.title || 'Unknown Event'}</h3>
                    <div style={{ color: 'var(--text-muted)', display: 'flex', gap: '1rem', fontSize: '0.875rem', flexWrap: 'wrap', alignItems: 'center' }}>
                      {booking.event?.event_date && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Calendar size={13} /> {new Date(booking.event.event_date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      )}
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Ticket size={13} /> {booking.quantity} Ticket{booking.quantity > 1 ? 's' : ''}
                      </span>
                      <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '0.95rem' }}>₹{booking.total_price}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                      <span className="badge badge-success" style={{ fontSize: '0.72rem' }}>
                        {booking.booking_status === 'confirmed' ? '✓ Confirmed' : booking.booking_status}
                      </span>
                    </div>
                  </div>
                </div>
                {/* QR Code */}
                <div style={{ background: 'white', padding: '8px', borderRadius: '10px', flexShrink: 0 }}>
                  <QRCodeSVG value={booking.id} size={76} />
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ── MY EVENTS (Organizer) ──────────────────────────── */}
      {activeTab === 'events' && isOrganizer && (
        <div>
          {events.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon"><BarChart2 size={28} /></div>
              <h3 style={{ fontWeight: 600 }}>No events yet</h3>
              <p>Create your first event to start selling tickets.</p>
              <button className="btn-primary" onClick={() => setActiveTab('create')}><PlusCircle size={16} /> Create Event</button>
            </div>
          ) : (
            <div className="card-grid">
              {events.map(event => (
                <div key={event.id} className="glass-panel" style={{ padding: '1.5rem' }}>
                  <div style={{ height: '120px', borderRadius: '12px', marginBottom: '1rem', overflow: 'hidden', background: CATEGORY_GRADIENTS[event.category] || CATEGORY_GRADIENTS.Tech, position: 'relative' }}>
                    {event.image_url && <img src={event.image_url} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                    <span className="badge badge-primary" style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', fontSize: '0.7rem' }}>{event.category}</span>
                  </div>
                  <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, marginBottom: '0.375rem' }}>{event.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.375rem' }}>
                    <MapPin size={12} /> {event.location}
                  </p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem', marginBottom: '1rem' }}>
                    📅 {new Date(event.event_date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{ fontWeight: 700, color: 'var(--primary)' }}>₹{event.price}</span>
                  </div>
                  <button className="btn-danger" style={{ width: '100%', justifyContent: 'center' }} onClick={() => handleDeleteEvent(event.id)}>
                    <Trash2 size={15} /> Delete Event
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── CREATE EVENT ──────────────────────────────────── */}
      {activeTab === 'create' && isOrganizer && (
        <form onSubmit={handleCreateEvent} className="glass-panel" style={{ padding: '2rem', maxWidth: '760px' }}>
          <h2 style={{ fontSize: '1.375rem', fontWeight: 800, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <PlusCircle size={22} style={{ color: 'var(--primary)' }} /> Create New Event
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Event Title *</label>
              <input type="text" className="input-field" placeholder="e.g. Web Dev Summit 2026" value={eventForm.title} onChange={e => setEventForm({ ...eventForm, title: e.target.value })} required />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Description *</label>
              <textarea className="input-field" rows="4" placeholder="Describe your event..." value={eventForm.description} onChange={e => setEventForm({ ...eventForm, description: e.target.value })} required />
            </div>
            <div>
              <label className="form-label">Date *</label>
              <input type="date" className="input-field" value={eventForm.event_date} onChange={e => setEventForm({ ...eventForm, event_date: e.target.value })} required />
            </div>
            <div>
              <label className="form-label">Location *</label>
              <input type="text" className="input-field" placeholder="City, Venue" value={eventForm.location} onChange={e => setEventForm({ ...eventForm, location: e.target.value })} required />
            </div>
            <div>
              <label className="form-label">Category</label>
              <select className="input-field" value={eventForm.category} onChange={e => setEventForm({ ...eventForm, category: e.target.value })}>
                {['Tech', 'Music', 'Business', 'Art', 'Sports'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label">Ticket Price (₹)</label>
              <input type="number" min="0" step="0.01" className="input-field" value={eventForm.price} onChange={e => setEventForm({ ...eventForm, price: parseFloat(e.target.value) || 0 })} required />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Image URL (Optional)</label>
              <input type="url" className="input-field" placeholder="https://..." value={eventForm.image_url} onChange={e => setEventForm({ ...eventForm, image_url: e.target.value })} />
            </div>
            <div style={{ gridColumn: '1 / -1', marginTop: '0.5rem' }}>
              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1rem', justifyContent: 'center' }} disabled={creatingEvent}>
                {creatingEvent ? 'Publishing Event...' : '🚀 Publish Event'}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* ── ADMIN PANEL ───────────────────────────────────── */}
      {activeTab === 'admin' && isAdmin && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontWeight: 700, fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Shield size={20} style={{ color: 'var(--accent)' }} /> Platform Overview
            </h2>
            <span className="badge badge-warning">{allEvents.length} Total Events</span>
          </div>

          {allEvents.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon"><Shield size={28} /></div>
              <p>No events found on the platform.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {allEvents.map(event => (
                <div key={event.id} className="glass-panel" style={{ padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.375rem' }}>
                      <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>{event.title}</h3>
                      <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>{event.category}</span>
                    </div>
                    <div style={{ color: 'var(--text-muted)', display: 'flex', gap: '1.25rem', fontSize: '0.8125rem', flexWrap: 'wrap' }}>
                      <span>{new Date(event.event_date).toLocaleDateString()}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={12} />{event.location}</span>
                      <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>₹{event.price}</span>
                    </div>
                  </div>
                  <button className="btn-danger" onClick={() => handleDeleteEvent(event.id)}>
                    <Trash2 size={15} /> Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
