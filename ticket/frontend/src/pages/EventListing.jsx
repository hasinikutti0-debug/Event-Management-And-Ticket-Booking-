import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Calendar, MapPin, SlidersHorizontal, X } from 'lucide-react';
import api from '../api/axios';
import { supabase } from '../supabaseClient';
const CATEGORIES = ['All', 'Tech', 'Music', 'Business', 'Art', 'Sports'];

const CATEGORY_GRADIENTS = {
  Tech:     'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
  Music:    'linear-gradient(135deg, #4a044e 0%, #831843 100%)',
  Business: 'linear-gradient(135deg, #451a03 0%, #78350f 100%)',
  Art:      'linear-gradient(135deg, #042f2e 0%, #134e4a 100%)',
  Sports:   'linear-gradient(135deg, #052e16 0%, #14532d 100%)',
};

const EventListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'All');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase.from('events').select('*');
        if (error) throw error;
        setEvents(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  // Sync category from URL param
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && CATEGORIES.includes(cat)) setActiveCategory(cat);
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (event.location || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || event.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container" style={{ padding: '2.5rem 0 5rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="page-title">Explore Events</h1>
        <p style={{ color: 'var(--text-muted)' }}>
          {loading ? '...' : `${filteredEvents.length} event${filteredEvents.length !== 1 ? 's' : ''} found`}
        </p>
      </div>

      {/* Search + Filter Bar */}
      <div className="glass-panel" style={{ padding: '1.25rem 1.5rem', marginBottom: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        {/* Search */}
        <div style={{ flex: '1 1 260px', position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-subtle)', pointerEvents: 'none' }} />
          <input
            type="text"
            className="input-field"
            placeholder="Search events or locations..."
            style={{ paddingLeft: '2.75rem', paddingRight: searchTerm ? '2.75rem' : '1rem' }}
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', color: 'var(--text-muted)', display: 'flex' }}>
              <X size={16} />
            </button>
          )}
        </div>

        {/* Category pills */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <SlidersHorizontal size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`category-pill${activeCategory === cat ? ' active' : ''}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      {loading ? (
        <div className="loading-page">
          <div className="spinner" />
          <span>Loading events...</span>
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <Search size={28} />
          </div>
          <h3 style={{ fontWeight: 600, fontSize: '1.25rem' }}>No events found</h3>
          <p style={{ maxWidth: '360px' }}>
            {searchTerm
              ? `No results for "${searchTerm}" in ${activeCategory === 'All' ? 'all categories' : activeCategory}`
              : `No ${activeCategory === 'All' ? '' : activeCategory + ' '}events are listed yet.`}
          </p>
          <button className="btn-secondary" onClick={() => { setSearchTerm(''); handleCategoryChange('All'); }}>
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="card-grid stagger-children">
          {filteredEvents.map(event => (
            <div key={event.id} className="glass-panel event-card">
              <div className="event-card-image" style={{ background: CATEGORY_GRADIENTS[event.category] || CATEGORY_GRADIENTS.Tech }}>
                {event.image_url && <img src={event.image_url} alt={event.title} />}
                <div className="event-card-badge">${Number(event.price).toFixed(2)}</div>
                <div className="event-card-category">{event.category}</div>
              </div>
              <div className="event-card-body">
                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.75rem', lineHeight: 1.35 }}>{event.title}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={14} style={{ flexShrink: 0 }} />
                    {new Date(event.event_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MapPin size={14} style={{ flexShrink: 0 }} />
                    {event.location}
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                </div>
                <Link
                  to={`/events/${event.id}`}
                  className="btn-primary"
                  style={{ width: '100%' }}
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EventListing;
