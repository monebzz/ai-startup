-- ============================================================
-- MailPersonify — Supabase Database Schema
-- Run these in the Supabase SQL Editor
-- ============================================================

-- Table: users
CREATE TABLE IF NOT EXISTS users (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clerk_user_id text UNIQUE NOT NULL,
  email         text,
  credits       integer NOT NULL DEFAULT 5,
  created_at    timestamp WITH TIME ZONE DEFAULT now()
);

-- Table: emails_generated
CREATE TABLE IF NOT EXISTS emails_generated (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clerk_user_id text NOT NULL,
  prospect_url  text,
  offer         text,
  tone          text,
  subject_line  text,
  email_body    text,
  created_at    timestamp WITH TIME ZONE DEFAULT now()
);

-- Table: transactions
CREATE TABLE IF NOT EXISTS transactions (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clerk_user_id     text,
  stripe_session_id text,
  credits_purchased integer,
  amount_paid       integer, -- in cents
  created_at        timestamp WITH TIME ZONE DEFAULT now()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_clerk_user_id ON users(clerk_user_id);
CREATE INDEX IF NOT EXISTS idx_emails_clerk_user_id ON emails_generated(clerk_user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_clerk_user_id ON transactions(clerk_user_id);

-- Row Level Security (RLS) — optional, since we use the service role key server-side
-- Enable these if you also query directly from the client:
-- ALTER TABLE users ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE emails_generated ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
