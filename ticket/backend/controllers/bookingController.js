const Booking = require('../models/Booking');
const Event = require('../models/Event');
const Ticket = require('../models/Ticket');

exports.createBooking = async (req, res) => {
  try {
    const { eventId, numberOfTickets, paymentMethod = 'pay_on_delivery' } = req.body;
    
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    
    if (event.availableTickets < numberOfTickets) {
      return res.status(400).json({ message: 'Not enough tickets available' });
    }

    const totalAmount = event.price * numberOfTickets;
    const paymentStatus = paymentMethod === 'pay_on_delivery' ? 'pending' : 'completed';

    const booking = new Booking({
      user: req.user.id,
      event: eventId,
      numberOfTickets,
      totalAmount,
      paymentMethod,
      paymentStatus
    });

    const createdBooking = await booking.save();
    
    // Create tickets
    const tickets = [];
    for(let i = 0; i < numberOfTickets; i++) {
      const ticket = new Ticket({
        event: eventId,
        booking: createdBooking._id,
        qrCode: `QR_${createdBooking._id}_${i}` // Mock QR
      });
      const savedTicket = await ticket.save();
      tickets.push(savedTicket._id);
    }
    
    createdBooking.tickets = tickets;
    await createdBooking.save();

    // Update event available tickets
    event.availableTickets -= numberOfTickets;
    await event.save();

    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate('event', 'title date location').populate('tickets');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
