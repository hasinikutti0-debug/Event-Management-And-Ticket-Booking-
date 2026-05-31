const mongoose = require('mongoose');
const Event = require('./models/Event');
const User = require('./models/User');

const seedDB = async () => {
  try {
    // Create a dummy user as organizer if one doesn't exist
    let organizer = await User.findOne({ email: 'organizer@example.com' });
    if (!organizer) {
      organizer = new User({
        name: 'Seed Organizer',
        email: 'organizer@example.com',
        password: 'password123', // Doesn't matter, just for DB ref
        role: 'organizer'
      });
      await organizer.save();
    }

    // Clear existing events
    await Event.deleteMany({});
    
    // Insert 8 events
    const events = [
      {
        title: 'Global Tech Summit 2026',
        description: 'Join industry leaders for a 2-day deep dive into AI, Web3, and cloud computing.',
        date: new Date('2026-08-15'),
        location: 'San Francisco, CA',
        category: 'Tech',
        organizer: organizer._id,
        price: 299,
        totalTickets: 500,
        availableTickets: 500,
        imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Summer Music Festival',
        description: 'An unforgettable weekend of live music, food trucks, and good vibes.',
        date: new Date('2026-07-20'),
        location: 'Austin, TX',
        category: 'Music',
        organizer: organizer._id,
        price: 150,
        totalTickets: 2000,
        availableTickets: 2000,
        imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Startup Pitch Night',
        description: 'Watch 10 promising startups pitch their ideas to a panel of top investors.',
        date: new Date('2026-06-10'),
        location: 'New York, NY',
        category: 'Business',
        organizer: organizer._id,
        price: 50,
        totalTickets: 200,
        availableTickets: 200,
        imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Modern Art Exhibition',
        description: 'Explore breathtaking contemporary art pieces from emerging artists worldwide.',
        date: new Date('2026-09-05'),
        location: 'London, UK',
        category: 'Art',
        organizer: organizer._id,
        price: 25,
        totalTickets: 300,
        availableTickets: 300,
        imageUrl: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Marathon 2026',
        description: 'Annual city marathon. Push your limits and run for charity.',
        date: new Date('2026-10-12'),
        location: 'Chicago, IL',
        category: 'Sports',
        organizer: organizer._id,
        price: 80,
        totalTickets: 1000,
        availableTickets: 1000,
        imageUrl: 'https://images.unsplash.com/photo-1552674605-15c2145efa38?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'React Developers Meetup',
        description: 'A casual evening of networking and talks about the future of React.',
        date: new Date('2026-06-25'),
        location: 'Seattle, WA',
        category: 'Tech',
        organizer: organizer._id,
        price: 0,
        totalTickets: 150,
        availableTickets: 150,
        imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Jazz in the Park',
        description: 'Enjoy a relaxing evening of smooth jazz under the stars.',
        date: new Date('2026-08-05'),
        location: 'New Orleans, LA',
        category: 'Music',
        organizer: organizer._id,
        price: 20,
        totalTickets: 500,
        availableTickets: 500,
        imageUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'E-commerce Mastery Workshop',
        description: 'Learn the secrets to scaling your online business to 7 figures.',
        date: new Date('2026-07-15'),
        location: 'Online',
        category: 'Business',
        organizer: organizer._id,
        price: 199,
        totalTickets: 1000,
        availableTickets: 1000,
        imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800'
      }
    ];

    await Event.insertMany(events);
    console.log(`Successfully seeded ${events.length} events into in-memory DB.`);

  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

module.exports = seedDB;
