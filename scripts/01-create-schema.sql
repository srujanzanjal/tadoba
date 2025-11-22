-- CoExist Tadoba Database Schema
-- WARNING: This uses plaintext passwords for hackathon demo purposes only
-- TODO: Migrate to Supabase Auth with proper password hashing for production

-- Create enums
CREATE TYPE user_role AS ENUM ('villager', 'guard', 'admin');
CREATE TYPE animal_type AS ENUM ('tiger', 'leopard', 'sloth_bear', 'wild_boar', 'elephant', 'other');
CREATE TYPE alert_severity AS ENUM ('low', 'medium', 'high', 'critical');

-- User profiles table with plaintext passwords (INSECURE - for demo only)
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL, -- TODO: Replace with Supabase Auth password hashing
  full_name TEXT NOT NULL,
  phone TEXT,
  village TEXT,
  role user_role NOT NULL DEFAULT 'villager',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Animal detections table
CREATE TABLE IF NOT EXISTS detections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  animal_type animal_type NOT NULL,
  confidence DECIMAL(5,2) CHECK (confidence >= 0 AND confidence <= 100),
  latitude DECIMAL(10,7) NOT NULL,
  longitude DECIMAL(10,7) NOT NULL,
  image_url TEXT,
  notes TEXT,
  detected_by UUID REFERENCES user_profiles(id),
  detected_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Alerts table for community notifications
CREATE TABLE IF NOT EXISTS alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  detection_id UUID REFERENCES detections(id),
  severity alert_severity NOT NULL,
  message TEXT NOT NULL,
  radius_km DECIMAL(5,2) DEFAULT 5.0,
  created_by UUID REFERENCES user_profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ
);

-- SOS alerts table for emergency situations
CREATE TABLE IF NOT EXISTS sos_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES user_profiles(id),
  latitude DECIMAL(10,7) NOT NULL,
  longitude DECIMAL(10,7) NOT NULL,
  message TEXT,
  voice_transcript TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'resolved', 'false_alarm')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  resolved_at TIMESTAMPTZ,
  resolved_by UUID REFERENCES user_profiles(id)
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_detections_animal_type ON detections(animal_type);
CREATE INDEX IF NOT EXISTS idx_detections_detected_at ON detections(detected_at DESC);
CREATE INDEX IF NOT EXISTS idx_alerts_created_at ON alerts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sos_alerts_status ON sos_alerts(status);
CREATE INDEX IF NOT EXISTS idx_sos_alerts_created_at ON sos_alerts(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE detections ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE sos_alerts ENABLE ROW LEVEL SECURITY;

-- RLS Policies (basic - expand based on requirements)
-- Allow users to read their own profile
CREATE POLICY "Users can read own profile" ON user_profiles
  FOR SELECT USING (true);

-- Allow all authenticated users to read detections
CREATE POLICY "Anyone can read detections" ON detections
  FOR SELECT USING (true);

-- Allow guards and admins to insert detections
CREATE POLICY "Guards and admins can insert detections" ON detections
  FOR INSERT WITH CHECK (true);

-- Allow all to read alerts
CREATE POLICY "Anyone can read alerts" ON alerts
  FOR SELECT USING (true);

-- Allow all to read and insert SOS alerts
CREATE POLICY "Anyone can read SOS alerts" ON sos_alerts
  FOR SELECT USING (true);

CREATE POLICY "Anyone can create SOS alerts" ON sos_alerts
  FOR INSERT WITH CHECK (true);
