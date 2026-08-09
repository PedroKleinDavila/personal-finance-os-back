CREATE TABLE IF NOT EXISTS accounts (
  id TEXT PRIMARY KEY,
  provider_account_id TEXT,
  institution_name TEXT NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  balance_in_cents INTEGER NOT NULL,
  currency TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS cards (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  provider_card_id TEXT,
  name TEXT NOT NULL,
  last_four_digits TEXT,
  closing_day INTEGER,
  due_day INTEGER,
  open_bill_in_cents INTEGER,
  currency TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (account_id) REFERENCES accounts (id)
);

CREATE TABLE IF NOT EXISTS transactions (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  card_id TEXT,
  provider_transaction_id TEXT,
  description TEXT NOT NULL,
  category_id TEXT,
  kind TEXT NOT NULL,
  amount_in_cents INTEGER NOT NULL,
  booked_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (account_id) REFERENCES accounts (id),
  FOREIGN KEY (card_id) REFERENCES cards (id)
);

CREATE TABLE IF NOT EXISTS sync_state (
  id TEXT PRIMARY KEY,
  provider TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL,
  cursor TEXT,
  last_run_at TEXT,
  updated_at TEXT NOT NULL
);
