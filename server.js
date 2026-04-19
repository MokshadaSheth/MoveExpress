const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const { dbHelpers } = require('./database');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Validation middleware
const validateBooking = (req, res, next) => {
  const { name, phone, email, pickup_location, drop_location, moving_date, service_type, estimated_cost } = req.body;

  const errors = [];

  // Validate required fields
  if (!name || name.trim() === '') errors.push('Name is required');
  if (!phone || phone.trim() === '') errors.push('Phone is required');
  if (!email || email.trim() === '') errors.push('Email is required');
  if (!pickup_location || pickup_location.trim() === '') errors.push('Pickup location is required');
  if (!drop_location || drop_location.trim() === '') errors.push('Drop location is required');
  if (!moving_date) errors.push('Moving date is required');
  if (!service_type) errors.push('Service type is required');
  if (estimated_cost === undefined || estimated_cost === null) errors.push('Estimated cost is required');

  // Validate phone (10 digits)
  if (phone && !/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
    errors.push('Phone must be 10 digits');
  }

  // Validate email
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Invalid email format');
  }

  // Validate date (must be future date)
  if (moving_date) {
    const selectedDate = new Date(moving_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      errors.push('Moving date must be in the future');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  next();
};

// Routes

// Get home page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Get booking page
app.get('/booking', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'booking.html'));
});

// Get admin page
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// Get contact page
app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Get about page
app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

// API Routes

// Submit booking
app.post('/api/bookings', validateBooking, async (req, res) => {
  try {
    const booking = req.body;
    const bookingId = await dbHelpers.addBooking(booking);
    res.json({ success: true, message: 'Booking submitted successfully!', bookingId });
  } catch (error) {
    console.error('Error saving booking:', error);
    res.status(500).json({ success: false, message: 'Error saving booking' });
  }
});

// Get all bookings (for admin)
app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await dbHelpers.getAllBookings();
    res.json({ success: true, bookings });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ success: false, message: 'Error fetching bookings' });
  }
});

// Get dashboard stats
app.get('/api/stats', async (req, res) => {
  try {
    const stats = await dbHelpers.getDashboardStats();
    res.json({ success: true, stats });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ success: false, message: 'Error fetching stats' });
  }
});

// Update booking status (for admin)
app.put('/api/bookings/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status
    const validStatuses = ['Pending', 'Confirmed', 'Completed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const changes = await dbHelpers.updateBookingStatus(id, status);
    if (changes > 0) {
      res.json({ success: true, message: 'Booking status updated' });
    } else {
      res.status(404).json({ success: false, message: 'Booking not found' });
    }
  } catch (error) {
    console.error('Error updating booking:', error);
    res.status(500).json({ success: false, message: 'Error updating booking' });
  }
});

// Handle 404
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Movers & Packers website running at http://localhost:${PORT}`);
});
