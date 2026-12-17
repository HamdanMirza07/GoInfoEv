-- goinfoEV Complete Hostinger MySQL / MariaDB Schema
-- Note: The server runs these CREATE TABLE IF NOT EXISTS statements automatically on boot.
-- You can also import this file manually in Hostinger hPanel -> phpMyAdmin -> SQL if desired.

CREATE TABLE IF NOT EXISTS ev_models (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  brand VARCHAR(191) NOT NULL DEFAULT '',
  model VARCHAR(191) NOT NULL DEFAULT '',
  variant VARCHAR(191) NULL,
  price BIGINT NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  data LONGTEXT NOT NULL,
  updated_at DATETIME(3) NOT NULL,
  INDEX idx_ev_models_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS custom_blogs (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  category VARCHAR(191) NOT NULL DEFAULT 'Buyer Guides',
  is_deleted TINYINT(1) NOT NULL DEFAULT 0,
  data LONGTEXT NOT NULL,
  updated_at DATETIME(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS custom_guides (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  category VARCHAR(191) NOT NULL DEFAULT 'battery',
  is_deleted TINYINT(1) NOT NULL DEFAULT 0,
  data LONGTEXT NOT NULL,
  updated_at DATETIME(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS contact_inquiries (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(80) NULL,
  subject VARCHAR(500) NOT NULL DEFAULT 'General EV Inquiry',
  message LONGTEXT NOT NULL,
  status VARCHAR(64) NOT NULL DEFAULT 'logged',
  source VARCHAR(64) NULL DEFAULT 'website',
  admin_note LONGTEXT NULL,
  delivered_to LONGTEXT NOT NULL,
  received_at DATETIME(3) NOT NULL,
  updated_at DATETIME(3) NOT NULL,
  INDEX idx_contact_inquiries_received (received_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS subscriptions (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  identifier VARCHAR(191) NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL DEFAULT 'EV User',
  status VARCHAR(64) NOT NULL DEFAULT 'free',
  plan VARCHAR(64) NULL,
  amount INT NULL,
  data LONGTEXT NOT NULL,
  created_at DATETIME(3) NOT NULL,
  updated_at DATETIME(3) NOT NULL,
  INDEX idx_subscriptions_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS app_settings (
  setting_key VARCHAR(191) NOT NULL PRIMARY KEY,
  setting_value LONGTEXT NOT NULL,
  updated_at DATETIME(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
