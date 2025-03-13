-- Criação das tabelas

-- Tabela de usuários
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  reset_token VARCHAR(255),
  reset_token_expiry TIMESTAMP,
  email_verified BOOLEAN DEFAULT FALSE,
  verification_token VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de configurações de investimento
CREATE TABLE IF NOT EXISTS investment_settings (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  initial_amount DECIMAL(15, 2) NOT NULL,
  exchange_rate DECIMAL(10, 6) NOT NULL,
  entry_fee DECIMAL(5, 4) DEFAULT 0.001, -- 0.1%
  exit_fee DECIMAL(5, 4) DEFAULT 0.001, -- 0.1%
  profit_rate DECIMAL(5, 4) DEFAULT 0.008, -- 0.8%
  daily_withdrawal_rate DECIMAL(5, 4) DEFAULT 0.002, -- 0.2%
  operations_per_day INTEGER DEFAULT 3,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de simulações
CREATE TABLE IF NOT EXISTS simulations (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  settings_id INTEGER REFERENCES investment_settings(id) ON DELETE CASCADE,
  start_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  end_date TIMESTAMP,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de operações diárias
CREATE TABLE IF NOT EXISTS daily_operations (
  id SERIAL PRIMARY KEY,
  simulation_id INTEGER REFERENCES simulations(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  date DATE NOT NULL,
  initial_amount_usd DECIMAL(15, 2) NOT NULL,
  final_amount_usd DECIMAL(15, 2) NOT NULL,
  initial_amount_eur DECIMAL(15, 2) NOT NULL,
  final_amount_eur DECIMAL(15, 2) NOT NULL,
  total_profit DECIMAL(15, 2) NOT NULL,
  total_fees DECIMAL(15, 2) NOT NULL,
  daily_withdrawal DECIMAL(15, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de operações individuais
CREATE TABLE IF NOT EXISTS operations (
  id SERIAL PRIMARY KEY,
  daily_operation_id INTEGER REFERENCES daily_operations(id) ON DELETE CASCADE,
  operation_number INTEGER NOT NULL,
  initial_amount DECIMAL(15, 2) NOT NULL,
  entry_fee DECIMAL(15, 2) NOT NULL,
  invested_amount DECIMAL(15, 2) NOT NULL,
  profit DECIMAL(15, 2) NOT NULL,
  gross_amount DECIMAL(15, 2) NOT NULL,
  exit_fee DECIMAL(15, 2) NOT NULL,
  final_amount DECIMAL(15, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
); 