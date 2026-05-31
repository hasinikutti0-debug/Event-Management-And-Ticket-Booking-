import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nxpljzidtlesnkhcwmku.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im54cGxqemlkdGxlc25raGN3bWt1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5NjM1MzcsImV4cCI6MjA5NTUzOTUzN30.oaCCJpGXpbo87MTB_MaYx6PCGWyXEZjqgW1lvfb91L0';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function insertEvents() {
  const events = [
    {
      title: 'Global Tech Summit 2026',
      description: 'The biggest technology conference of the year featuring speakers from top tech giants.',
      event_date: '2026-08-15T09:00:00Z',
      location: 'San Francisco, CA',
      category: 'Tech',
      price: 199.99,
      image_url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80'
    },
    {
      title: 'Neon Nights Music Festival',
      description: 'A 3-day music festival with top EDM artists.',
      event_date: '2026-07-10T16:00:00Z',
      location: 'Miami, FL',
      category: 'Music',
      price: 149.00,
      image_url: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80'
    },
    {
      title: 'Future of AI Conference',
      description: 'Deep dive into artificial intelligence and its impact on the future.',
      event_date: '2026-09-20T10:00:00Z',
      location: 'New York, NY',
      category: 'Tech',
      price: 299.00,
      image_url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80'
    },
    {
      title: 'Startup Pitch & Networking',
      description: 'Connect with investors and fellow founders.',
      event_date: '2026-06-25T18:00:00Z',
      location: 'Austin, TX',
      category: 'Business',
      price: 50.00,
      image_url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80'
    },
    {
      title: 'Modern Art Expo',
      description: 'Exhibition of contemporary art pieces from rising stars.',
      event_date: '2026-10-05T11:00:00Z',
      location: 'Chicago, IL',
      category: 'Art',
      price: 25.00,
      image_url: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80'
    },
    {
      title: 'City Marathon 2026',
      description: 'Annual city marathon event.',
      event_date: '2026-11-12T07:00:00Z',
      location: 'Boston, MA',
      category: 'Sports',
      price: 75.00,
      image_url: 'https://images.unsplash.com/photo-1552674605-15c2145f9ceb?w=800&q=80'
    }
  ];

  const { data, error } = await supabase.from('events').insert(events).select();
  if (error) {
    console.error('Error inserting events:', error);
  } else {
    console.log('Successfully inserted events:', data.length);
  }
}

insertEvents();
