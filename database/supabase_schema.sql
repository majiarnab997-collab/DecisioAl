-- =======================================================================
-- DECISIOAI — SUPABASE POSTGRESQL DATABASE SCHEMA
-- Execute this script in your Supabase project SQL Editor to create tables.
-- =======================================================================

-- 1. USERS TABLE
CREATE TABLE IF NOT EXISTS public.users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index on email for ultra-fast login lookup
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);

-- 2. DECISIONS TABLE
CREATE TABLE IF NOT EXISTS public.decisions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  category TEXT DEFAULT 'Education',
  objective TEXT DEFAULT '',
  alternatives JSONB DEFAULT '[]'::jsonb,
  criteria JSONB DEFAULT '[]'::jsonb,
  calculated_scores JSONB DEFAULT '[]'::jsonb,
  ranking JSONB DEFAULT '[]'::jsonb,
  risk_analysis JSONB DEFAULT '[]'::jsonb,
  ai_recommendation JSONB DEFAULT '{}'::jsonb,
  decision_stability JSONB DEFAULT '{}'::jsonb,
  confidence INT DEFAULT 85,
  status TEXT DEFAULT 'calculated',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index on user_id and category for rapid filtering
CREATE INDEX IF NOT EXISTS idx_decisions_user_id ON public.decisions(user_id);
CREATE INDEX IF NOT EXISTS idx_decisions_category ON public.decisions(category);
CREATE INDEX IF NOT EXISTS idx_decisions_created_at ON public.decisions(created_at DESC);

-- 3. PERMISSIONS & RLS CONFIGURATION
-- Disable Row Level Security so your Express backend can read and write records smoothly
ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.decisions DISABLE ROW LEVEL SECURITY;

GRANT ALL ON public.users TO anon, authenticated, service_role;
GRANT ALL ON public.decisions TO anon, authenticated, service_role;

-- 4. AUTO-UPDATE TIMESTAMP FUNCTION
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for users
DROP TRIGGER IF EXISTS set_users_timestamp ON public.users;
CREATE TRIGGER set_users_timestamp
BEFORE UPDATE ON public.users
FOR EACH ROW
EXECUTE FUNCTION update_modified_column();

-- Trigger for decisions
DROP TRIGGER IF EXISTS set_decisions_timestamp ON public.decisions;
CREATE TRIGGER set_decisions_timestamp
BEFORE UPDATE ON public.decisions
FOR EACH ROW
EXECUTE FUNCTION update_modified_column();

-- =======================================================================
-- INITIAL SEED (Demo User & College Selection Decision)
-- =======================================================================

-- Demo User: demo@decisioai.com / Password123!
INSERT INTO public.users (id, name, email, password)
VALUES (
  'user_demo_1001',
  'Demo Student User',
  'demo@decisioai.com',
  '$2a$10$vPZ5bN4d8vW2ZtW2M7Xwfe6.X24e8g1mH.6.fVwW1.qQ2P1aB.wKq' -- bcrypt hash for Password123!
)
ON CONFLICT (email) DO NOTHING;

-- Primary "Choosing the Best College for CSE" decision
INSERT INTO public.decisions (
  id,
  user_id,
  title,
  description,
  category,
  objective,
  alternatives,
  criteria,
  calculated_scores,
  ranking,
  risk_analysis,
  ai_recommendation,
  decision_stability,
  confidence,
  status
)
VALUES (
  'dec_demo_1001',
  'user_demo_1001',
  'Choosing the Best College for CSE',
  'Comprehensive decision framework evaluating top universities for Computer Science Engineering undergraduate / graduate admissions.',
  'Education',
  'Select the college offering the best balance of placement, cost, curriculum, AI opportunities, and career growth.',
  '[
    {"id":"alt_1","name":"Stanford University","description":"Silicon Valley tech ecosystem and venture access","values":{"placement":98,"fees":82000,"curriculum":96,"location":95,"ranking":99,"internship":98,"aiml":97,"facilities":95}},
    {"id":"alt_2","name":"UC Berkeley","description":"Elite public institution with world-class faculty","values":{"placement":96,"fees":52000,"curriculum":97,"location":92,"ranking":97,"internship":96,"aiml":96,"facilities":88}},
    {"id":"alt_3","name":"Carnegie Mellon University","description":"Global leader in Computer Science and pure AI","values":{"placement":97,"fees":80000,"curriculum":99,"location":75,"ranking":98,"internship":95,"aiml":99,"facilities":92}},
    {"id":"alt_4","name":"University of Washington","description":"Paul G. Allen School with deep Amazon & MS ties","values":{"placement":93,"fees":48000,"curriculum":91,"location":88,"ranking":92,"internship":94,"aiml":92,"facilities":90}},
    {"id":"alt_5","name":"MIT","description":"World-renowned research powerhouse in computing & math","values":{"placement":99,"fees":84000,"curriculum":98,"location":85,"ranking":100,"internship":97,"aiml":98,"facilities":96}}
  ]'::jsonb,
  '[
    {"id":"placement","name":"Placement & Career Outcomes","description":"Average compensation & tier-1 hiring rate","weight":20,"direction":"higher"},
    {"id":"fees","name":"Annual Tuition & Fees (USD)","description":"Total annual cost of attendance (Lower is better)","weight":15,"direction":"lower"},
    {"id":"curriculum","name":"Curriculum & Faculty Depth","description":"Course rigor and professor citation index","weight":15,"direction":"higher"},
    {"id":"location","name":"Tech Hub Proximity & Livability","description":"Access to software hubs and networking","weight":10,"direction":"higher"},
    {"id":"ranking","name":"Global Academic Reputation","description":"Global CS ranking index","weight":10,"direction":"higher"},
    {"id":"internship","name":"Internship & Co-Op Access","description":"On-campus recruiting pipeline","weight":10,"direction":"higher"},
    {"id":"aiml","name":"AI/ML Specialized Labs","description":"Dedicated AI clusters and research centers","weight":10,"direction":"higher"},
    {"id":"facilities","name":"Campus Facilities & Compute","description":"Labs, libraries, and maker facilities","weight":10,"direction":"higher"}
  ]'::jsonb,
  '[
    {"alternativeId":"alt_1","alternativeName":"Stanford University","overallScore":91.8,"rank":1,"differenceFromTop":0},
    {"alternativeId":"alt_2","alternativeName":"UC Berkeley","overallScore":89.4,"rank":2,"differenceFromTop":2.4},
    {"alternativeId":"alt_3","alternativeName":"Carnegie Mellon University","overallScore":88.1,"rank":3,"differenceFromTop":3.7},
    {"alternativeId":"alt_5","alternativeName":"MIT","overallScore":87.6,"rank":4,"differenceFromTop":4.2},
    {"alternativeId":"alt_4","alternativeName":"University of Washington","overallScore":81.2,"rank":5,"differenceFromTop":10.6}
  ]'::jsonb,
  '[
    {"rank":1,"alternativeId":"alt_1","alternativeName":"Stanford University","score":91.8},
    {"rank":2,"alternativeId":"alt_2","alternativeName":"UC Berkeley","score":89.4},
    {"rank":3,"alternativeId":"alt_3","alternativeName":"Carnegie Mellon University","score":88.1},
    {"rank":4,"alternativeId":"alt_5","alternativeName":"MIT","score":87.6},
    {"rank":5,"alternativeId":"alt_4","alternativeName":"University of Washington","score":81.2}
  ]'::jsonb,
  '[
    {"name":"High Cost Burden","severity":"High","explanation":"Stanford and MIT have total annual costs exceeding $80,000, creating financial exposure.","criterion":"Annual Tuition & Fees (USD)","alternativeName":"MIT & Stanford"},
    {"name":"Location & Weather Adjustment","severity":"Medium","explanation":"Carnegie Mellon has lower location score due to colder climate compared to Bay Area.","criterion":"Tech Hub Proximity & Livability","alternativeName":"Carnegie Mellon University"}
  ]'::jsonb,
  '{
    "recommendedOption":"Stanford University",
    "summary":"Based on mathematical multi-criteria decision analysis across 8 weighted dimensions, Stanford University achieves the highest deterministic utility score (91.8/100).",
    "confidence":92
  }'::jsonb,
  '{"stabilityScore":86,"dominantCriterion":"Placement & Career Outcomes"}'::jsonb,
  92,
  'analyzed'
)
ON CONFLICT (id) DO NOTHING;
