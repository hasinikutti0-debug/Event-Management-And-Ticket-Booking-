const Event = require('../models/Event');

exports.getEvents = async (req, res) => {
  try {
    const keyword = req.query.keyword ? {
      title: {
        $regex: req.query.keyword,
        $options: 'i'
      }
    } : {};
    const events = await Event.find({ ...keyword }).populate('organizer', 'name email');
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('organizer', 'name email');
    if (event) {
      res.json(event);
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.createEvent = async (req, res) => {
  try {
    const { title, description, date, location, category, imageUrl, price, totalTickets } = req.body;
    const event = new Event({
      title, description, date, location, category, imageUrl, price, totalTickets,
      availableTickets: totalTickets,
      organizer: req.user.id
    });
    const createdEvent = await event.save();
    res.status(201).json(createdEvent);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
