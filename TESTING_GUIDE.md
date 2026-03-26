# Testing Guide - Reservation System with Login

## Prerequisites
1. Backend server running on port 5001
2. Frontend running on port 3000
3. Both servers started with `npm run dev`

## Step-by-Step Testing

### 1. Test Customer Registration

1. Go to http://localhost:3000/reservation
2. Click "Login" button in the top right
3. Click "Register" link at the bottom
4. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Password: test123
   - Phone: (optional)
5. Click "Register"
6. **Expected**: Modal closes, you see "Logged in as Test User" in the reservation form
7. **Expected**: Your name appears in the top navigation

### 2. Test Making a Reservation (After Login)

1. Scroll down to the reservation form
2. You should see "✓ Logged in as [Your Name]" green badge
3. Fill in the reservation form:
   - Room: Select any room
   - Check-in Date: Select a future date
   - Nights: Enter 2
   - Guests: Enter 1
   - Special requests: (optional)
4. Click "Confirm Reservation"
5. **Expected**: Alert says "Reservation confirmed for [Room Name]!"
6. **Expected**: Form resets
7. **Expected**: Your reservation appears in "Your Reservations" section below

### 3. Test Without Login

1. Click "Logout" in the top right
2. Try to fill the reservation form
3. **Expected**: You see "⚠️ Login Required" warning
4. **Expected**: "Confirm Reservation" button is disabled and says "Login Required"
5. Click "Login" or "Register" button in the warning box
6. **Expected**: Login modal opens

### 4. Test Login

1. If you already registered, click "Login"
2. Enter your email and password
3. Click "Login"
4. **Expected**: You're logged in and can make reservations

### 5. Test Viewing Your Reservations

1. After logging in and making a reservation
2. Scroll down to "Your Reservations" section
3. **Expected**: You see all your reservations listed
4. Each reservation shows:
   - Room name
   - Check-in date
   - Number of nights
   - Number of guests
   - Notes (if any)
   - Status
   - Cancel button

### 6. Test Canceling Reservation

1. In "Your Reservations" section
2. Click "Cancel" button on any reservation
3. Confirm the cancellation
4. **Expected**: Reservation is removed from the list

### 7. Test Staff Dashboard

1. Go to http://localhost:3000/staff
2. Login with:
   - Email: `staff@maybemars.com`
   - Password: `staff123`
3. **Expected**: You see the staff dashboard
4. **Expected**: You see all reservations from all customers
5. **Expected**: You see statistics (total reservations, confirmed count)
6. **Expected**: Each reservation shows customer name, email, phone

## Common Issues & Solutions

### "Connection error. Make sure the server is running."
- **Solution**: Make sure backend is running on port 5001
- Check terminal for "Server running on port 5001"
- Restart backend: `npm run server` or `npm run dev`

### "Invalid credentials" when logging in
- **Solution**: Make sure you registered first, or use correct email/password
- Try registering a new account

### "Email already registered"
- **Solution**: Use a different email or login with existing account

### Reservation form doesn't submit
- **Solution**: Make sure you're logged in (check for green "Logged in" badge)
- Check that all required fields are filled
- Check-in date must be in the future

### Can't see reservations
- **Solution**: Make sure you're logged in
- Refresh the page
- Check browser console for errors

## API Endpoints Test

You can test API endpoints directly using curl or Postman:

### Register
```bash
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123"}'
```

### Login
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

### Get Reservations (requires token)
```bash
curl http://localhost:5001/api/reservations/my \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Success Criteria

✅ Users can register new accounts
✅ Users can login with registered accounts
✅ Login is required to make reservations
✅ Reservations are saved to database
✅ Users can view their own reservations
✅ Users can cancel their reservations
✅ Staff can view all reservations
✅ All API calls use port 5001


