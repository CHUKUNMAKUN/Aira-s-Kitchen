const Database = require('better-sqlite3');
const path = require('path');

// Connect to the database (or create it if it doesn't exist)
const dbPath = path.resolve(__dirname, 'bookings.db');
const db = new Database(dbPath);

// Create the bookings table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    guests INTEGER NOT NULL,
    table_number INTEGER NOT NULL,
    requests TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Try to add table_number column if the table already existed without it
try {
  db.exec('ALTER TABLE bookings ADD COLUMN table_number INTEGER NOT NULL DEFAULT 1;');
} catch (error) {
  // Column likely already exists, ignore
}

module.exports = db;
