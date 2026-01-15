-- =========================
-- CREATE DATABASE
-- =========================
CREATE DATABASE IF NOT EXISTS ecommerce;
USE ecommerce;

-- =========================
-- USERS TABLE
-- =========================
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- PRODUCTS TABLE
-- =========================
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- SEED USER (DEMO LOGIN)
-- email: test@example.com
-- password: 123456
-- =========================
INSERT INTO users (email, password_hash)
VALUES (
  'test@example.com',
  '$2b$10$rnif/WvcWxgc2RJgzgmyreBG.mgwsMfjiMYD6NR36d6jyhHD4HQHG'
);

-- =========================
-- SEED PRODUCTS
-- =========================
INSERT INTO products (name, price)
VALUES
  ('Nike Sneakers', 2999),
  ('Women Printed Kurta', 1500),
  ('HRX by Hrithik Roshan', 2499),
  ('Flat and Heels', 249);
