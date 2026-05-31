import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Ticket, CreditCard, ArrowLeft, Minus, Plus, Shield, Smartphone, Package, CheckCircle2, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import { supabase } from '../supabaseClient';
import { useAuth } from '../context/AuthContext';

const PAYMENT_METHODS = [
  {
    id: 'credit_card',
    label: 'Credit Card',
    icon: CreditCard,
    description: 'Visa, Mastercard, Amex',
    color: '#6366f1',
  },
  {
    id: 'debit_card',
    label: 'Debit Card',
    icon: CreditCard,
    description: 'All major bank debit cards',
    color: '#8b5cf6',
  },
  {
    id: 'upi',
    label: 'UPI',
    icon: Smartphone,
    description: 'GPay, PhonePe, BHIM, Paytm',
    color: '#06b6d4',
  },
  {
    id: 'pay_on_delivery',
    label: 'Pay with Cash',
    icon: Package,
    description: 'Cash at the venue',
    color: '#10b981',
  },
];

// Formats card number with spaces every 4 digits
const formatCard = (v) =>
  v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();

// Formats MM/YY
const formatExpiry = (v) => {
  const digits = v.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
};

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tickets, setTickets] = useState(1);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [step, setStep] = useState(1); // 1 = tickets, 2 = payment

  // Card fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  // UPI field
  const [upiId, setUpiId] = useState('');

  const { user } = useAuth();

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data, error } = await supabase
          .from('events')
          .select('*')
          .eq('id', id)
          .single();
        if (error) throw error;
        setEvent(data);
      } catch (err) {
        setError('Event not found or failed to load.');
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  const maxTickets = event ? 10 : 10;
  const total = event ? (tickets * event.price).toFixed(2) : '0.00';

  const validatePaymentFields = () => {
    if (paymentMethod === 'credit_card' || paymentMethod === 'debit_card') {
      const rawCard = cardNumber.replace(/\s/g, '');
      if (rawCard.length !== 16) { toast.error('Enter a valid 16-digit card number'); return false; }
      if (!cardName.trim()) { toast.error('Enter the cardholder name'); return false; }
      if (cardExpiry.length < 5) { toast.error('Enter a valid expiry date (MM/YY)'); return false; }
      if (cardCvv.length < 3) { toast.error('Enter a valid CVV (3-4 digits)'); return false; }
    }
    if (paymentMethod === 'upi') {
      if (!upiId.includes('@')) { toast.error('Enter a valid UPI ID (e.g. name@upi)'); return false; }
    }
    return true;
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please log in to book tickets.');
      navigate('/login');
      return;
    }
    if (!validatePaymentFields()) return;

    setBookingLoading(true);
    setError(null);
    try {
      // 1. Create the booking record and get its ID back
      const { data: booking, error: bookingError } = await supabase
        .from('bookings')
        .insert([{
          user_id: user.id,
          event_id: id,
          quantity: tickets,
          total_price: parseFloat(total),
          booking_status: 'confirmed',
        }])
        .select()
        .single();

      if (bookingError) throw bookingError;

      // 2. Create the matching payment record
      const paymentStatus = paymentMethod === 'pay_on_delivery' ? 'pending' : 'completed';
      const { error: paymentError } = await supabase
        .from('payments')
        .insert([{
          booking_id: booking.id,
          amount: parseFloat(total),
          payment_method: paymentMethod,
          payment_status: paymentStatus,
          transaction_id: `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
        }]);

      if (paymentError) throw paymentError;

      toast.success(`🎉 Booked ${tickets} ticket${tickets > 1 ? 's' : ''}! Check your dashboard.`);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to book tickets');
      setBookingLoading(false);
    }
  };

  if (loading) return (
    <div className="loading-page container" style={{ paddingTop: '4rem' }}>
      <div className="spinner" />
      <span>Loading booking details...</span>
    </div>
  );

  if (!event) return (
    <div className="empty-state container" style={{ paddingTop: '4rem' }}>
      <p>{error}</p>
      <Link to="/events" className="btn-primary">Browse Events</Link>
    </div>
  );

  const selectedMethod = PAYMENT_METHODS.find(m => m.id === paymentMethod);

  return (
    <div className="container" style={{ padding: '2.5rem 0 5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Back link */}
      <div style={{ width: '100%', maxWidth: '600px', marginBottom: '1.5rem' }}>
        {step === 1 ? (
          <Link to={`/events/${id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', transition: 'color 0.2s' }}
            onMouseOver={e => e.currentTarget.style.color = 'var(--text-main)'}
            onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}>
            <ArrowLeft size={16} /> Back to Event
          </Link>
        ) : (
          <button onClick={() => setStep(1)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.2s', padding: 0 }}
            onMouseOver={e => e.currentTarget.style.color = 'var(--text-main)'}
            onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}>
            <ArrowLeft size={16} /> Back to Tickets
          </button>
        )}
      </div>

      {/* Progress steps */}
      <div style={{ width: '100%', maxWidth: '600px', display: 'flex', alignItems: 'center', marginBottom: '2rem', gap: '0' }}>
        {[{ n: 1, label: 'Select Tickets' }, { n: 2, label: 'Payment' }].map((s, idx) => (
          <div key={s.n} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1 }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 700, flexShrink: 0,
                background: step >= s.n ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                color: step >= s.n ? 'white' : 'var(--text-muted)',
                border: step === s.n ? '2px solid var(--primary)' : 'none',
                transition: 'all 0.3s',
              }}>
                {step > s.n ? <CheckCircle2 size={16} /> : s.n}
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: step === s.n ? 600 : 400, color: step >= s.n ? 'var(--text-main)' : 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                {s.label}
              </span>
            </div>
            {idx < 1 && (
              <div style={{ flex: 1, height: '2px', background: step > s.n ? 'var(--primary)' : 'rgba(255,255,255,0.1)', margin: '0 0.75rem', borderRadius: '2px', transition: 'background 0.3s' }} />
            )}
          </div>
        ))}
      </div>

      <div className="glass-panel" style={{ width: '100%', maxWidth: '600px', padding: '2.5rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(99,102,241,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
            <Ticket size={22} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.375rem', fontWeight: 800 }}>
              {step === 1 ? 'Select Tickets' : 'Payment Details'}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              {step === 1 ? 'Choose how many tickets you need' : 'Complete your secure payment'}
            </p>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', color: '#F87171', padding: '0.875rem 1rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
            {error}
          </div>
        )}

        {/* Event Summary */}
        <div style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.25rem', marginBottom: '2rem' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Event</p>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.25rem' }}>{event.title}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            {new Date(event.event_date).toLocaleDateString('en-IN', { weekday: 'short', month: 'long', day: 'numeric' })} · {event.location}
          </p>
        </div>

        {/* ── STEP 1: Ticket Quantity ── */}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label className="form-label">Number of Tickets</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button type="button" onClick={() => setTickets(t => Math.max(1, t - 1))} disabled={tickets <= 1}
                  style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border-bright)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', cursor: 'pointer', opacity: tickets <= 1 ? 0.4 : 1, flexShrink: 0 }}>
                  <Minus size={16} />
                </button>
                <div style={{ flex: 1, textAlign: 'center', fontSize: '1.75rem', fontWeight: 800 }}>{tickets}</div>
                <button type="button" onClick={() => setTickets(t => Math.min(maxTickets, t + 1))} disabled={tickets >= maxTickets}
                  style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border-bright)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', cursor: 'pointer', opacity: tickets >= maxTickets ? 0.4 : 1, flexShrink: 0 }}>
                  <Plus size={16} />
                </button>
              </div>
              <p style={{ color: 'var(--text-subtle)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                Max 10 per order
              </p>
            </div>

            {/* Price breakdown */}
            <div style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.625rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                <span>₹{Number(event.price).toFixed(2)} × {tickets} ticket{tickets > 1 ? 's' : ''}</span>
                <span>₹{(event.price * tickets).toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.625rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                <span>Platform fee</span>
                <span style={{ color: 'var(--secondary)' }}>Free</span>
              </div>
              <div style={{ height: '1px', background: 'var(--border)', margin: '0.875rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 800 }}>
                <span>Total</span>
                <span style={{ color: 'var(--primary)' }}>₹{total}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%', padding: '1rem', fontSize: '1rem', justifyContent: 'center' }}
              onClick={() => setStep(2)}
            >
              Continue to Payment →
            </button>
          </div>
        )}

        {/* ── STEP 2: Payment ── */}
        {step === 2 && (
          <form onSubmit={handleBooking} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Payment method picker */}
            <div>
              <label className="form-label">Select Payment Method</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                {PAYMENT_METHODS.map(method => {
                  const Icon = method.icon;
                  const isSelected = paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      style={{
                        padding: '1rem',
                        borderRadius: '12px',
                        border: isSelected ? `2px solid ${method.color}` : '1px solid var(--border)',
                        background: isSelected ? `rgba(${method.color === '#6366f1' ? '99,102,241' : method.color === '#8b5cf6' ? '139,92,246' : method.color === '#06b6d4' ? '6,182,212' : '16,185,129'},0.12)` : 'rgba(255,255,255,0.03)',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        gap: '0.4rem',
                        textAlign: 'left',
                        transition: 'all 0.2s',
                        position: 'relative',
                      }}
                    >
                      <Icon size={20} style={{ color: isSelected ? method.color : 'var(--text-muted)' }} />
                      <span style={{ fontWeight: 700, fontSize: '0.875rem', color: isSelected ? 'var(--text-main)' : 'var(--text-muted)' }}>{method.label}</span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-subtle)' }}>{method.description}</span>
                      {isSelected && (
                        <div style={{ position: 'absolute', top: '8px', right: '8px', color: method.color }}>
                          <CheckCircle2 size={16} />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Card fields */}
            {(paymentMethod === 'credit_card' || paymentMethod === 'debit_card') && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', background: 'rgba(255,255,255,0.025)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.25rem' }}>
                <p style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Lock size={14} /> Card Details
                </p>
                <div>
                  <label className="form-label">Card Number</label>
                  <input
                    className="input-field"
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={e => setCardNumber(formatCard(e.target.value))}
                    inputMode="numeric"
                    maxLength={19}
                  />
                </div>
                <div>
                  <label className="form-label">Cardholder Name</label>
                  <input
                    className="input-field"
                    placeholder="Name as on card"
                    value={cardName}
                    onChange={e => setCardName(e.target.value)}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label className="form-label">Expiry (MM/YY)</label>
                    <input
                      className="input-field"
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={e => setCardExpiry(formatExpiry(e.target.value))}
                      inputMode="numeric"
                      maxLength={5}
                    />
                  </div>
                  <div>
                    <label className="form-label">CVV</label>
                    <input
                      className="input-field"
                      placeholder="•••"
                      value={cardCvv}
                      onChange={e => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      inputMode="numeric"
                      maxLength={4}
                      type="password"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* UPI field */}
            {paymentMethod === 'upi' && (
              <div style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.25rem' }}>
                <p style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Smartphone size={14} /> UPI Details
                </p>
                <label className="form-label">UPI ID</label>
                <input
                  className="input-field"
                  placeholder="yourname@upi"
                  value={upiId}
                  onChange={e => setUpiId(e.target.value)}
                />
                <p style={{ color: 'var(--text-subtle)', fontSize: '0.78rem', marginTop: '0.5rem' }}>
                  e.g. mobilenumber@paytm · name@gpay · name@ybl
                </p>
              </div>
            )}

            {/* Pay with Cash info */}
            {paymentMethod === 'pay_on_delivery' && (
              <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: '12px', padding: '1.25rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <Package size={20} style={{ color: '#10b981', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <p style={{ fontWeight: 700, color: '#10b981', marginBottom: '0.25rem' }}>Pay with Cash at Venue</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    Your tickets will be reserved. Please bring ₹{total} in cash and present this booking at the venue entrance.
                  </p>
                </div>
              </div>
            )}

            {/* Order summary */}
            <div style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <span>{tickets} × {event.title}</span>
                <span>₹{total}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <span>Payment method</span>
                <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{selectedMethod?.label}</span>
              </div>
              <div style={{ height: '1px', background: 'var(--border)', margin: '0.75rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 800 }}>
                <span>Total</span>
                <span style={{ color: 'var(--primary)' }}>₹{total}</span>
              </div>
            </div>

            {/* Submit */}
            <button
              id="booking-submit"
              type="submit"
              className="btn-primary"
              style={{ width: '100%', padding: '1rem', fontSize: '1rem', justifyContent: 'center' }}
              disabled={bookingLoading}
            >
              <CreditCard size={20} />
              {bookingLoading
                ? 'Processing...'
                : paymentMethod === 'pay_on_delivery'
                  ? `Reserve ${tickets} Ticket${tickets > 1 ? 's' : ''} — Pay ₹${total} with Cash`
                  : `Pay ₹${total} & Confirm Booking`
              }
            </button>
          </form>
        )}

        {/* Trust badge */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1.25rem', color: 'var(--text-subtle)', fontSize: '0.8rem' }}>
          <Shield size={14} style={{ color: 'var(--secondary)' }} />
          All payments are 100% secure and encrypted
        </div>
      </div>
    </div>
  );
};

export default Booking;
