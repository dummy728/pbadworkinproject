
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, '../../database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Gagal konek SQLite:', err.message);
    return;
  }

  console.log('Terhubung ke SQLite:', dbPath);
});

// Initialize database
db.serialize(() => {
  // Enable foreign key enforcement for this connection
  db.run('PRAGMA foreign_keys = ON');

  // Create users table if it does not exist
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      user_id VARCHAR(36) PRIMARY KEY,
      user_name VARCHAR(20) NOT NULL,
      email VARCHAR(50) NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      role TEXT NOT NULL DEFAULT 'CUSTOMER'
        CHECK(role IN ('ADMIN', 'STAFF', 'CUSTOMER'))
    )
  `);

  // Migrate an existing users table if it does not have role yet
  db.all('PRAGMA table_info(users)', (err, columns) => {
    if (err) {
      console.error('Gagal memeriksa tabel users:', err.message);
      return;
    }

    const hasRole = columns.some(column => column.name === 'role');

    const createProfileTables = () => {
      db.run(`
        CREATE TABLE IF NOT EXISTS customers (
          customer_id VARCHAR(36) PRIMARY KEY,
          user_id VARCHAR(36) NOT NULL UNIQUE,
          full_name TEXT NOT NULL,
          phone_number TEXT NOT NULL,
          address TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id)
            REFERENCES users(user_id)
            ON DELETE CASCADE
        )
      `);

      db.run(`
        CREATE TABLE IF NOT EXISTS staff (
          staff_id VARCHAR(36) PRIMARY KEY,
          user_id VARCHAR(36) NOT NULL UNIQUE,
          full_name TEXT NOT NULL,
          phone_number TEXT,
          address TEXT,
          position TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id)
            REFERENCES users(user_id)
            ON DELETE CASCADE
        )
      `);

      // Keep username and email unique
      db.run(`
        CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username
        ON users(user_name)
      `);

      db.run(`
        CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email
        ON users(email)
      `);
    };

    if (!hasRole) {
      db.run(`
        ALTER TABLE users
        ADD COLUMN role TEXT NOT NULL DEFAULT 'CUSTOMER'
        CHECK(role IN ('ADMIN', 'STAFF', 'CUSTOMER'))
      `, (alterErr) => {
        if (alterErr) {
          console.error('Gagal menambahkan role:', alterErr.message);
          return;
        }

        createProfileTables();
      });
    } else {
      createProfileTables();
    }
  });

  // Existing vehicle table
  db.run(`
    CREATE TABLE IF NOT EXISTS vehicles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      plate_number TEXT NOT NULL,
      brand TEXT NOT NULL,
      model TEXT NOT NULL,
      status TEXT NOT NULL,
      officer_note TEXT,
      image_path TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

module.exports = {db, dbPath};
