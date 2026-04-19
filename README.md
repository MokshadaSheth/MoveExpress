# MoveExpress - Movers & Packers Website

A full-stack web application for a moving and packing service company with booking management, cost estimation, and admin dashboard.

## Project Structure

```
project/
├── server.js                 # Express server
├── database.js               # SQLite database setup
├── package.json              # Dependencies
├── public/
│   ├── index.html           # Home page
│   ├── booking.html         # Booking/Quote form
│   ├── admin.html           # Admin dashboard
│   ├── contact.html         # Contact page
│   ├── about.html           # About page
│   ├── css/
│   │   └── style.css        # Main stylesheet
│   └── js/
│       ├── main.js          # Common utilities and toast notifications
│       ├── validation.js    # Form validation functions
│       ├── api.js           # API call helpers
│       ├── booking.js       # Booking page logic & cost calculation
│       └── admin.js         # Admin dashboard logic
└── db.sqlite                # SQLite database (auto-created)
```

## Features

### 1. **Home Page**
- Attractive hero section with tagline
- Services overview (House Shifting, Office Relocation, Vehicle Transport)
- Call-to-action buttons (Get Quote, Book Now)
- Why Choose Us section with features
- Professional footer with links

### 2. **Booking / Get Quote Page**
- Comprehensive booking form with fields:
  - Full Name
  - Phone Number (10-digit validation)
  - Email (format validation)
  - Pickup Location
  - Drop Location
  - Distance Type (Local/Intercity)
  - Moving Date (future dates only)
  - Type of Service (dropdown)
  - Items Description (textarea)
- **Dynamic Cost Estimation:**
  - Base Fare: ₹500
  - Service Type costs:
    - House Shifting: ₹2000
    - Office Relocation: ₹4000
    - Vehicle Transport: ₹1500
  - Distance Type:
    - Local (Same City): ₹1000
    - Intercity (Different City): ₹3000
  - Items Description Add-on: ₹500 (if description > 50 characters)
- Real-time cost calculation display
- Form validation (frontend & backend)
- Success/error toast notifications

### 3. **Admin Dashboard**
- View all bookings in table format
- Statistics cards showing:
  - Total Bookings
  - Pending Bookings
  - Confirmed Bookings
  - Completed Bookings
  - Total Revenue
- Update booking status (Pending → Confirmed → Completed)
- Search functionality (by name, email, phone, location)
- Filter by status
- Cost displayed for each booking

### 4. **Contact Page**
- Contact form with validation
- Company details and contact information
- Working hours
- Social media links

### 5. **About Page**
- Company mission and vision
- Why Choose Us
- Services overview
- Statistics and achievements

## Technology Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Database:** SQLite3
- **Styling:** Custom CSS with responsive design
- **No framework dependencies** - Clean, vanilla JavaScript

## Installation & Setup

### Prerequisites
- Node.js (v14+ recommended)
- npm (Node Package Manager)

### Steps

1. **Navigate to project directory:**
   ```bash
   cd "d:\Desktop\Sem6\WT\project"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   The server will run on `http://localhost:3000`

4. **Access the website:**
   - **Home Page:** http://localhost:3000/
   - **Booking Page:** http://localhost:3000/booking
   - **Admin Dashboard:** http://localhost:3000/admin
   - **Contact Page:** http://localhost:3000/contact
   - **About Page:** http://localhost:3000/about

## Database Schema

### bookings table
```sql
CREATE TABLE bookings (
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
```

## API Endpoints

### 1. **POST /api/bookings**
Submit a new booking
- **Body:** Booking data (name, phone, email, locations, date, service type, cost)
- **Response:** Success message with booking ID

### 2. **GET /api/bookings**
Get all bookings (for admin)
- **Response:** Array of all bookings

### 3. **PUT /api/bookings/:id**
Update booking status
- **Body:** `{ status: "Pending" | "Confirmed" | "Completed" }`
- **Response:** Success message

### 4. **GET /api/stats**
Get dashboard statistics
- **Response:** Stats object with counts and total revenue

## Validation Rules

### Frontend Validation
- **Name:** Required, minimum 3 characters
- **Phone:** Required, exactly 10 digits
- **Email:** Required, valid email format
- **Locations:** Required, minimum 3 characters
- **Date:** Required, must be a future date
- **Service Type:** Required selection

### Backend Validation
Same as frontend, with additional server-side checks

## UI/UX Features

- **Responsive Design:** Mobile-first approach, works on all devices
- **Color Scheme:** Professional logistics theme (Blue, Orange, White)
- **Animations:** Smooth hover effects, transitions, slideIn for toasts
- **Loading States:** Visual feedback during form submission
- **Error Messages:** Clear, field-specific error messages
- **Icons:** Emoji-based icons for visual appeal
- **Toast Notifications:** Success/error notifications for user feedback
- **Status Badges:** Color-coded status indicators (Pending/Confirmed/Completed)

## Form Validation Messages

- Required field errors
- Phone must be 10 digits
- Invalid email format
- Moving date must be in the future
- Real-time validation feedback

## Cost Calculation Logic

The cost calculator uses a modular approach:
1. Start with base fare (₹500)
2. Add service type cost
3. Add distance type cost
4. Add items description surcharge if applicable
5. Display breakdown and total to user

Cost breakdown is shown before submission and stored in database.

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome)

## Notes

- This is an academic project for Web Technology subject
- SQLite database is file-based and auto-created on first run
- All data is stored in `db.sqlite` in the project root
- Suitable for small to medium-scale usage
- No authentication required (for simplicity)

## Customization

### To change colors:
Edit CSS variables in `public/css/style.css`:
```css
:root {
  --primary-color: #0066cc;
  --secondary-color: #ff9500;
  --dark-color: #1a1a1a;
  /* ... */
}
```

### To change pricing:
Edit `costCalculator` object in `public/js/booking.js`

### To add new service types:
1. Add to dropdown in `booking.html`
2. Add price in `booking.js` costCalculator
3. Update in `server.js` if needed

## Future Enhancements

- User authentication
- Email notifications
- Payment integration
- Real distance calculation using Maps API
- Multi-language support
- Admin user roles
- Booking history for users
- Rating and reviews system
- Live chat support

## Troubleshooting

### Port 3000 already in use
Change port in `server.js`:
```javascript
const PORT = 3001; // Change to available port
```

### Database connection error
Ensure `db.sqlite` file has write permissions

### Form not submitting
Check browser console for validation errors

## Support

For issues or questions, contact: info@moveexpress.com

---

**Created for Academic Project - Web Technology Subject**
