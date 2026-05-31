const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Event = require('./models/Event');

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Create a dummy organizer
    await User.deleteMany({ email: 'organizer@example.com' });
    const organizer = await User.create({
      name: 'Acme Events',
      email: 'organizer@example.com',
      password: 'password123', // In a real app this would be hashed, but we can seed the DB directly with hash if we want, or use the controller. We'll just use a hash for 'password123'
      role: 'organizer'
    });

    const bcrypt = require('bcryptjs');
    const salt = await bcrypt.genSalt(10);
    organizer.password = await bcrypt.hash('password123', salt);
    await organizer.save();

    console.log('Created organizer user.');

    // Clear existing events for this organizer
    await Event.deleteMany({ organizer: organizer._id });

    const events = [
      {
        title: 'Global Tech Summit 2026',
        description: 'The biggest technology conference of the year featuring speakers from top tech giants.',
        date: '2026-08-15T09:00:00Z',
        location: 'San Francisco, CA',
        category: 'Tech',
        price: 199.99,
        totalTickets: 1000,
        availableTickets: 850,
        imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
        organizer: organizer._id
      },
      {
        title: 'Neon Nights Music Festival',
        description: 'A 3-day music festival with top EDM artists.',
        date: '2026-07-10T16:00:00Z',
        location: 'Miami, FL',
        category: 'Music',
        price: 149.00,
        totalTickets: 5000,
        availableTickets: 2100,
        imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80',
        organizer: organizer._id
      },
      {
        title: 'Future of AI Conference',
        description: 'Deep dive into artificial intelligence and its impact on the future.',
        date: '2026-09-20T10:00:00Z',
        location: 'New York, NY',
        category: 'Tech',
        price: 299.00,
        totalTickets: 800,
        availableTickets: 300,
        imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
        organizer: organizer._id
      },
      {
        title: 'Startup Pitch & Networking',
        description: 'Connect with investors and fellow founders.',
        date: '2026-06-25T18:00:00Z',
        location: 'Austin, TX',
        category: 'Business',
        price: 50.00,
        totalTickets: 200,
        availableTickets: 45,
        imageUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80',
        organizer: organizer._id
      },
      {
        title: 'Modern Art Expo',
        description: 'Exhibition of contemporary art pieces from rising stars.',
        date: '2026-10-05T11:00:00Z',
        location: 'Chicago, IL',
        category: 'Art',
        price: 25.00,
        totalTickets: 400,
        availableTickets: 350,
        imageUrl: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80',
        organizer: organizer._id
      },
      {
        title: 'City Marathon 2026',
        description: 'Annual city marathon event.',
        date: '2026-11-12T07:00:00Z',
        location: 'Boston, MA',
        category: 'Sports',
        price: 75.00,
        totalTickets: 2000,
        availableTickets: 1900,
        imageUrl: 'https://images.unsplash.com/photo-1552674605-15c2145f9ceb?w=800&q=80',
        organizer: organizer._id
      }
    ];

    await Event.insertMany(events);
    console.log('Successfully seeded events data.');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
