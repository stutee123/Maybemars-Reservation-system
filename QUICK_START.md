# Quick Start Guide - Maybe Mars Reservation System

## Step-by-Step Instructions

### Prerequisites
- Node.js installed (v14 or higher)
- npm (comes with Node.js)

### Step 1: Install Frontend Dependencies

Open a terminal in the project root directory (`/Users/stuteebasnet/Documents/maybemars`) and run:

```bash
npm install
```

This installs all React frontend dependencies.

### Step 2: Install Backend Dependencies

Navigate to the server directory and install backend dependencies:

```bash
cd server
npm install
cd ..
```

This installs:
- Express.js
- SQLite3
- bcryptjs
- jsonwebtoken
- cors

### Step 3: Start the Backend Server

**Option A: From root directory**
```bash
npm run server
```

**Option B: From server directory**
```bash
cd server
node index.js
```

You should see: `Server running on port 5000`

**Keep this terminal window open!** The server needs to keep running.

### Step 4: Start the Frontend (New Terminal)

Open a **NEW terminal window** (keep the backend server running) and navigate to the project root:

```bash
cd /Users/stuteebasnet/Documents/maybemars
npm start
```

The React app will automatically open in your browser at `http://localhost:3000`

### Step 5: Access the Application

- **Main Website**: http://localhost:3000
- **Reservation Page**: http://localhost:3000/reservation
- **Staff Dashboard**: http://localhost:3000/staff

### Default Staff Login

To access the staff dashboard:
- **Email**: `staff@maybemars.com`
- **Password**: `staff123`

## Troubleshooting

### Port 5000 already in use
If you see an error about port 5000:
- Close any other applications using port 5000
- Or change the port in `server/index.js` (line 9): `const PORT = process.env.PORT || 5000;`

### Port 3000 already in use
If React can't start on port 3000:
- The terminal will ask if you want to use a different port (press Y)
- Or close any other React apps running

### "Cannot find module" errors
Make sure you've run `npm install` in both:
- Root directory (for frontend)
- `server/` directory (for backend)

### Backend not connecting
- Make sure the backend server is running (you should see "Server running on port 5000")
- Check that you're using `http://localhost:5000` (not 3000)
- Verify the API_URL in `src/Reservation.js` is `http://localhost:5000/api`

## Running Both Servers Together

You need **TWO terminal windows**:

**Terminal 1 (Backend):**
```bash
cd /Users/stuteebasnet/Documents/maybemars
npm run server
```

**Terminal 2 (Frontend):**
```bash
cd /Users/stuteebasnet/Documents/maybemars
npm start
```

## Testing the System

1. **As a Customer:**
   - Go to http://localhost:3000/reservation
   - Click "Login" in the top right
   - Click "Register" to create an account
   - Fill in: Name, Email, Password
   - After registration, you'll be logged in
   - Make a reservation by selecting a room and filling the form

2. **As Staff:**
   - Go to http://localhost:3000/staff
   - Login with: `staff@maybemars.com` / `staff123`
   - View all reservations from all customers
   - See statistics and customer details

## Stopping the Servers

- Press `Ctrl + C` in each terminal window to stop the servers



