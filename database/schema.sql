-- Fractional CFO Board — PostgreSQL Schema
-- Created: 2026-04-03

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clerk_id VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  user_type VARCHAR(20) CHECK (user_type IN ('employer', 'expert')) NOT NULL,
  subscription_tier VARCHAR(20) DEFAULT 'free',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);
CREATE INDEX idx_users_clerk_id ON users(clerk_id);

CREATE TABLE employer_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  company_name VARCHAR(255) NOT NULL,
  company_website VARCHAR(500),
  industry VARCHAR(100),
  company_size VARCHAR(50),
  annual_revenue_range VARCHAR(50),
  bio TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE UNIQUE INDEX idx_employer_profiles_user_id ON employer_profiles(user_id);

CREATE TABLE expert_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  full_name VARCHAR(255) NOT NULL,
  title VARCHAR(255),
  bio TEXT,
  years_experience INTEGER,
  certifications TEXT[],
  expertise_areas TEXT[],
  industries TEXT[],
  hourly_rate_min INTEGER,
  hourly_rate_max INTEGER,
  available_hours_per_week INTEGER,
  linkedin_url VARCHAR(500),
  portfolio_url VARCHAR(500),
  case_study_urls TEXT[],
  available_for_new_clients BOOLEAN DEFAULT TRUE,
  location VARCHAR(255),
  timezone VARCHAR(100),
  avg_rating DECIMAL(3,2),
  review_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE UNIQUE INDEX idx_expert_profiles_user_id ON expert_profiles(user_id);

CREATE TABLE job_listings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  company_name VARCHAR(255) NOT NULL,
  startup_stage VARCHAR(50),
  annual_revenue_range VARCHAR(50),
  expertise_needed TEXT[],
  industries TEXT[],
  hourly_rate_min INTEGER,
  hourly_rate_max INTEGER,
  hours_per_week_min INTEGER,
  hours_per_week_max INTEGER,
  location_type VARCHAR(20) DEFAULT 'remote',
  location VARCHAR(255),
  timeline VARCHAR(100),
  status VARCHAR(20) DEFAULT 'active',
  payment_status VARCHAR(20) DEFAULT 'pending',
  stripe_payment_intent_id VARCHAR(255),
  published_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_job_listings_status ON job_listings(status);
CREATE INDEX idx_job_listings_expires_at ON job_listings(expires_at);

CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_id UUID REFERENCES job_listings(id) ON DELETE CASCADE,
  expert_id UUID REFERENCES users(id) ON DELETE CASCADE,
  cover_message TEXT,
  portfolio_url VARCHAR(500),
  proposed_hourly_rate INTEGER,
  available_start_date DATE,
  status VARCHAR(20) DEFAULT 'pending',
  employer_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(job_id, expert_id)
);
CREATE INDEX idx_applications_job_id ON applications(job_id);
CREATE INDEX idx_applications_expert_id ON applications(expert_id);

CREATE TABLE flagged_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_id UUID REFERENCES job_listings(id) ON DELETE CASCADE,
  flag_reason TEXT,
  flag_score INTEGER,
  status VARCHAR(20) DEFAULT 'new',
  notes TEXT,
  flagged_at TIMESTAMPTZ DEFAULT NOW(),
  actioned_at TIMESTAMPTZ
);

CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  stripe_customer_id VARCHAR(255),
  stripe_subscription_id VARCHAR(255),
  tier VARCHAR(20),
  status VARCHAR(20),
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE UNIQUE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
