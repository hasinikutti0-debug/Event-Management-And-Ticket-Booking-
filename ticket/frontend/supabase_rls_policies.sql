-- ============================================================
-- Run this entire script in your Supabase Dashboard → SQL Editor
-- ============================================================

-- 1. USERS TABLE — allow anyone to insert (register) and read (login)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public insert" ON users;
CREATE POLICY "Allow public insert"
  ON users FOR INSERT
  TO anon
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public select" ON users;
CREATE POLICY "Allow public select"
  ON users FOR SELECT
  TO anon
  USING (true);

-- 2. EVENTS TABLE — allow anyone to read, allow anon to insert/delete
ALTER TABLE events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read events" ON events;
CREATE POLICY "Allow public read events"
  ON events FOR SELECT
  TO anon
  USING (true);

DROP POLICY IF EXISTS "Allow anon insert events" ON events;
CREATE POLICY "Allow anon insert events"
  ON events FOR INSERT
  TO anon
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow anon delete events" ON events;
CREATE POLICY "Allow anon delete events"
  ON events FOR DELETE
  TO anon
  USING (true);

-- 3. BOOKINGS TABLE — allow anon to insert and read
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow anon insert bookings" ON bookings;
CREATE POLICY "Allow anon insert bookings"
  ON bookings FOR INSERT
  TO anon
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow anon read bookings" ON bookings;
CREATE POLICY "Allow anon read bookings"
  ON bookings FOR SELECT
  TO anon
  USING (true);

-- 4. PAYMENTS TABLE — allow anon to insert and read
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow anon insert payments" ON payments;
CREATE POLICY "Allow anon insert payments"
  ON payments FOR INSERT
  TO anon
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow anon read payments" ON payments;
CREATE POLICY "Allow anon read payments"
  ON payments FOR SELECT
  TO anon
  USING (true);
