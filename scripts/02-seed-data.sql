-- Seed data for CoExist Tadoba

-- Insert demo users (plaintext passwords - INSECURE, for demo only)
INSERT INTO user_profiles (email, password, full_name, phone, village, role) VALUES
  ('admin@coexist.com', 'admin123', 'Admin User', '+91-9876543210', 'Tadoba', 'admin'),
  ('guard@coexist.com', 'guard123', 'Forest Guard', '+91-9876543211', 'Moharli', 'guard'),
  ('villager@coexist.com', 'villager123', 'Village Resident', '+91-9876543212', 'Kolara', 'villager')
ON CONFLICT (email) DO NOTHING;

-- Insert sample detections
INSERT INTO detections (animal_type, confidence, latitude, longitude, notes, detected_at) VALUES
  ('tiger', 95.5, 20.2345, 79.3456, 'Adult tiger spotted near water hole', NOW() - INTERVAL '2 hours'),
  ('leopard', 88.2, 20.2456, 79.3567, 'Leopard crossing forest path', NOW() - INTERVAL '5 hours'),
  ('elephant', 92.0, 20.2567, 79.3678, 'Herd of 5 elephants moving north', NOW() - INTERVAL '1 day'),
  ('sloth_bear', 85.5, 20.2678, 79.3789, 'Bear near village boundary', NOW() - INTERVAL '3 hours')
ON CONFLICT DO NOTHING;
