-- Create database
CREATE DATABASE diamond_plus;

-- Connect to database
\c diamond_plus

-- Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  is_builder BOOLEAN DEFAULT FALSE,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bank accounts table
CREATE TABLE bank_accounts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  account_number VARCHAR(255),
  routing_number VARCHAR(255),
  account_holder_name VARCHAR(255),
  bank_name VARCHAR(255),
  account_type VARCHAR(50),
  is_verified BOOLEAN DEFAULT FALSE,
  stripe_account_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id)
);

-- Transactions table
CREATE TABLE transactions (
  id SERIAL PRIMARY KEY,
  sender_id INTEGER NOT NULL REFERENCES users(id),
  receiver_id INTEGER NOT NULL REFERENCES users(id),
  amount DECIMAL(10, 2) NOT NULL,
  fee_amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  stripe_transaction_id VARCHAR(255),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Ad impressions and revenue tracking
CREATE TABLE ad_impressions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  network_name VARCHAR(100),
  impression_value DECIMAL(10, 4),
  placement_type VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Revenue analytics
CREATE TABLE revenue_analytics (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  transaction_fees DECIMAL(12, 2),
  ad_revenue DECIMAL(12, 2),
  download_fees DECIMAL(12, 2),
  total_revenue DECIMAL(12, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Ad network performance
CREATE TABLE ad_network_performance (
  id SERIAL PRIMARY KEY,
  network_name VARCHAR(100),
  date DATE NOT NULL,
  impressions INTEGER,
  clicks INTEGER,
  cpm DECIMAL(6, 2),
  revenue DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(network_name, date)
);

-- Indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_transactions_sender ON transactions(sender_id);
CREATE INDEX idx_transactions_receiver ON transactions(receiver_id);
CREATE INDEX idx_ad_impressions_user ON ad_impressions(user_id);
CREATE INDEX idx_revenue_analytics_date ON revenue_analytics(date);
CREATE INDEX idx_ad_network_date ON ad_network_performance(network_name, date);
