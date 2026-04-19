const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'db.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

function initializeDatabase() {
  db.run(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      pickup_location TEXT NOT NULL,
      drop_location TEXT NOT NULL,
      moving_date TEXT NOT NULL,
      service_type TEXT NOT NULL,
      items_description TEXT,
      estimated_cost REAL NOT NULL,
      status TEXT DEFAULT 'Pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) {
      console.error('Error creating table:', err);
    } else {
      console.log('Bookings table initialized');
    }
  });
}

// Helper functions for database operations
const dbHelpers = {
  // Add a new booking
  addBooking: (booking) => {
    return new Promise((resolve, reject) => {
      const sql = `
        INSERT INTO bookings (name, phone, email, pickup_location, drop_location, moving_date, service_type, items_description, estimated_cost, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending')
      `;
      db.run(sql, [
        booking.name,
        booking.phone,
        booking.email,
        booking.pickup_location,
        booking.drop_location,
        booking.moving_date,
        booking.service_type,
        booking.items_description,
        booking.estimated_cost
      ], function(err) {
        if (err) reject(err);
        else resolve(this.lastID);
      });
    });
  },

  // Get all bookings
  getAllBookings: () => {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM bookings ORDER BY created_at DESC';
      db.all(sql, (err, rows) => {
        if (err) reject(err);
        else resolve(rows || []);
      });
    });
  },

  // Get booking by ID
  getBookingById: (id) => {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM bookings WHERE id = ?';
      db.get(sql, [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  },

  // Update booking status
  updateBookingStatus: (id, status) => {
    return new Promise((resolve, reject) => {
      const sql = 'UPDATE bookings SET status = ? WHERE id = ?';
      db.run(sql, [status, id], function(err) {
        if (err) reject(err);
        else resolve(this.changes);
      });
    });
  },

  // Get dashboard stats
  getDashboardStats: () => {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT 
          COUNT(*) as total_bookings,
          SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) as pending,
          SUM(CASE WHEN status = 'Confirmed' THEN 1 ELSE 0 END) as confirmed,
          SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) as completed,
          SUM(estimated_cost) as total_revenue
        FROM bookings
      `;
      db.get(sql, (err, row) => {
        if (err) reject(err);
        else resolve(row || { total_bookings: 0, pending: 0, confirmed: 0, completed: 0, total_revenue: 0 });
      });
    });
  }
};

module.exports = { db, dbHelpers };
