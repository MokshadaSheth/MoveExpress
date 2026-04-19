# Quick Start Guide - MoveExpress Website

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
Open PowerShell in the project folder and run:
```bash
npm install
```

### Step 2: Start the Server
```bash
npm start
```

You should see: `Movers & Packers website running at http://localhost:3000`

### Step 3: Open in Browser
Visit: **http://localhost:3000**

---

## 📍 What to Test

### Home Page (http://localhost:3000/)
- ✅ View hero section with services
- ✅ Click "Get Quote" or "Book Now" buttons
- ✅ Scroll to see all services and features

### Booking Page (http://localhost:3000/booking)
**Test cost estimation:**
1. Select a service type → Cost appears automatically
2. Select distance type → Cost updates
3. Type items description (>50 chars) → Extra ₹500 is added
4. Fill all fields with valid data:
   - Name: Any name (min 3 chars)
   - Phone: 10-digit number (e.g., 9876543210)
   - Email: Valid email format
   - Pickup/Drop: Any location (min 3 chars)
   - Moving Date: Select future date
   - Service Type: Select one
5. Click "Submit Booking" → Success message + redirect to home

**Test validation errors:**
- Leave fields empty → See error messages
- Enter wrong phone (not 10 digits) → Error
- Enter past date → Error
- Enter invalid email → Error

### Admin Dashboard (http://localhost:3000/admin)
**After creating 2-3 bookings:**
- ✅ See total bookings, revenue, pending/confirmed/completed counts
- ✅ View all bookings in table
- ✅ Change booking status with dropdown
- ✅ Search by name, email, phone, or location
- ✅ Filter by status

### Other Pages
- About: http://localhost:3000/about
- Contact: http://localhost:3000/contact

---

## 💡 Key Features to See

### 1. **Real-Time Cost Calculation**
- Service Type: House Shifting (₹2000) + Base (₹500) + Local (₹1000) = ₹3500
- Service Type: Office Relocation (₹4000) + Base (₹500) + Intercity (₹3000) = ₹7500
- Items Description: If >50 chars, adds ₹500

### 2. **Form Validation**
- Real-time as you type
- Clear error messages under each field
- Phone format: 9876543210 (10 digits)
- Email: name@domain.com
- Date: No past dates allowed

### 3. **Admin Features**
- Dashboard stats at top
- Search across name, email, phone, location
- Filter by status
- Update status for any booking

### 4. **Responsive Design**
- Open on mobile/tablet
- All pages adapt to screen size
- Navigation works on all devices

---

## 📊 Sample Booking Data to Try

```
Name: Rahul Sharma
Phone: 9876543210
Email: rahul@email.com
Pickup: Bangalore, Karnataka
Drop: Hyderabad, Telangana
Distance: Intercity
Date: Select any future date
Service: Office Relocation
Items: Tables, chairs, computers, printers, office equipment and furniture
Expected Cost: ₹8000 (4000 + 500 + 3000 + 500)
```

---

## 🛠️ Troubleshooting

**Q: Port 3000 already in use?**
- Change port in `server.js` line ~38
- Then access: http://localhost:3001 (or new port)

**Q: npm not found?**
- Install Node.js from https://nodejs.org/
- Close and reopen PowerShell

**Q: Database not saving?**
- Make sure you're running from project root
- Check that db.sqlite is created in project folder
- Check console for any error messages

**Q: Form not submitting?**
- Open browser DevTools (F12)
- Check Console tab for errors
- Ensure all validation rules are met

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `server.js` | Main Node.js server |
| `database.js` | SQLite database setup |
| `public/index.html` | Home page |
| `public/booking.html` | Booking form page |
| `public/admin.html` | Admin dashboard |
| `public/js/booking.js` | Cost calculation logic |
| `public/js/admin.js` | Dashboard logic |
| `public/css/style.css` | All styling |

---

## 💰 Cost Calculation Breakdown

### Base Components:
- Base Fare: ₹500 (always)

### Service Type (Pick one):
- House Shifting: ₹2000
- Office Relocation: ₹4000
- Vehicle Transport: ₹1500

### Distance Type (Pick one):
- Local (Same City): ₹1000
- Intercity (Different City): ₹3000

### Additional:
- Items Description Surcharge: ₹500 (if description > 50 characters)

**Example:**
- Service: House Shifting (₹2000)
- Distance: Local (₹1000)
- Base: ₹500
- Items >50 chars: ₹500
- **Total: ₹4000**

---

## ✨ UI Highlights

- **Blue & Orange Theme** - Professional logistics colors
- **Smooth Animations** - Hover effects, transitions
- **Toast Notifications** - Green for success, red for error
- **Responsive Mobile Design** - Works on all devices
- **Clear Error Messages** - Specific validation feedback
- **Status Badges** - Color-coded in admin dashboard

---

## 🎯 What's Working

✅ Home page with hero and services  
✅ Booking form with all validations  
✅ Real-time cost estimation  
✅ Admin dashboard with stats  
✅ Search and filter in admin  
✅ Status update functionality  
✅ Toast notifications  
✅ Fully responsive design  
✅ SQLite database storage  
✅ Beautiful UI with professional theme  

---

## 📝 Notes

- Database file `db.sqlite` is created automatically
- No login/authentication (for academic simplicity)
- All form validations work both frontend + backend
- Responsive design works on mobile, tablet, desktop
- Contact form is just for UI (no actual email sending)

---

## 🎓 Perfect For

- Academic Web Technology Project
- Portfolio demonstration
- Learning full-stack development
- Understanding form validation
- Database design practice
- Responsive web design

---

**Enjoy your MoveExpress website! 🚀**
