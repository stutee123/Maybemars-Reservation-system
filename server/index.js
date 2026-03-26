const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5001;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// Initialize database tables
db.serialize(() => {
  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    phone TEXT,
    role TEXT DEFAULT 'customer',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Reservations table
  db.run(`CREATE TABLE IF NOT EXISTS reservations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    room_key TEXT NOT NULL,
    room_title TEXT NOT NULL,
    check_in DATE NOT NULL,
    nights INTEGER NOT NULL,
    guests INTEGER NOT NULL,
    notes TEXT,
    status TEXT DEFAULT 'confirmed',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  )`);

  // Create default staff account (email: staff@maybemars.com, password: staff123)
  db.get("SELECT * FROM users WHERE email = ?", ['staff@maybemars.com'], (err, row) => {
    if (!row) {
      const hashedPassword = bcrypt.hashSync('staff123', 10);
      db.run(
        "INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)",
        ['staff@maybemars.com', hashedPassword, 'Staff Admin', 'staff']
      );
    }
  });
});

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Staff only middleware
const staffOnly = (req, res, next) => {
  if (req.user.role !== 'staff') {
    return res.status(403).json({ error: 'Staff access required' });
  }
  next();
};

// Routes

// Register new customer
app.post('/api/auth/register', async (req, res) => {
  const { email, password, name, phone } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ error: 'Email, password, and name are required' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    db.run(
      "INSERT INTO users (email, password, name, phone) VALUES (?, ?, ?, ?)",
      [email, hashedPassword, name, phone || null],
      function(err) {
        if (err) {
          if (err.message.includes('UNIQUE constraint')) {
            return res.status(400).json({ error: 'Email already registered' });
          }
          return res.status(500).json({ error: 'Registration failed' });
        }

        const token = jwt.sign(
          { id: this.lastID, email, role: 'customer' },
          JWT_SECRET,
          { expiresIn: '7d' }
        );

        res.json({
          token,
          user: {
            id: this.lastID,
            email,
            name,
            role: 'customer'
          }
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  db.get("SELECT * FROM users WHERE email = ?", [email], async (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    });
  });
});

// Get current user
app.get('/api/auth/me', authenticateToken, (req, res) => {
  db.get("SELECT id, email, name, phone, role FROM users WHERE id = ?", [req.user.id], (err, user) => {
    if (err || !user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  });
});

// Create reservation
app.post('/api/reservations', authenticateToken, (req, res) => {
  const { roomKey, roomTitle, checkIn, nights, guests, notes } = req.body;

  if (!roomKey || !roomTitle || !checkIn || !nights || !guests) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  if (nights < 1 || guests < 1) {
    return res.status(400).json({ error: 'Nights and guests must be at least 1' });
  }

  db.run(
    "INSERT INTO reservations (user_id, room_key, room_title, check_in, nights, guests, notes) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [req.user.id, roomKey, roomTitle, checkIn, nights, guests, notes || null],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to create reservation' });
      }

      res.json({
        id: this.lastID,
        message: 'Reservation created successfully'
      });
    }
  );
});

// Get user's reservations
app.get('/api/reservations/my', authenticateToken, (req, res) => {
  db.all(
    "SELECT * FROM reservations WHERE user_id = ? ORDER BY created_at DESC",
    [req.user.id],
    (err, reservations) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch reservations' });
      }
      res.json(reservations);
    }
  );
});

// Get all reservations (staff only)
app.get('/api/reservations/all', authenticateToken, staffOnly, (req, res) => {
  const query = `
    SELECT 
      r.*,
      u.name as user_name,
      u.email as user_email,
      u.phone as user_phone
    FROM reservations r
    JOIN users u ON r.user_id = u.id
    ORDER BY r.created_at DESC
  `;

  db.all(query, [], (err, reservations) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch reservations' });
    }
    res.json(reservations);
  });
});

// Cancel reservation
app.delete('/api/reservations/:id', authenticateToken, (req, res) => {
  const reservationId = req.params.id;

  // Check if reservation exists and belongs to user (or user is staff)
  db.get(
    "SELECT * FROM reservations WHERE id = ?",
    [reservationId],
    (err, reservation) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }

      if (!reservation) {
        return res.status(404).json({ error: 'Reservation not found' });
      }

      // Allow cancellation if user owns reservation or is staff
      if (reservation.user_id !== req.user.id && req.user.role !== 'staff') {
        return res.status(403).json({ error: 'Not authorized' });
      }

      db.run("DELETE FROM reservations WHERE id = ?", [reservationId], (err) => {
        if (err) {
          return res.status(500).json({ error: 'Failed to cancel reservation' });
        }
        res.json({ message: 'Reservation cancelled successfully' });
      });
    }
  );
});

// Get reservation statistics (staff only)
app.get('/api/stats', authenticateToken, staffOnly, (req, res) => {
  const stats = {};

  // Total reservations
  db.get("SELECT COUNT(*) as total FROM reservations", [], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch stats' });
    }
    stats.total = row.total;

    // Confirmed reservations
    db.get("SELECT COUNT(*) as confirmed FROM reservations WHERE status = 'confirmed'", [], (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch stats' });
      }
      stats.confirmed = row.confirmed;

      // Reservations by room
      db.all(
        "SELECT room_key, room_title, COUNT(*) as count FROM reservations GROUP BY room_key, room_title",
        [],
        (err, rows) => {
          if (err) {
            return res.status(500).json({ error: 'Failed to fetch stats' });
          }
          stats.byRoom = rows;
          res.json(stats);
        }
      );
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
  console.log(`Default staff account: staff@maybemars.com / staff123`);
});


