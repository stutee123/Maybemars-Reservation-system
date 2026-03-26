# Maybe Mars Backend Setup Guide

This guide will help you set up the backend server for the Maybe Mars reservation system.

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## Installation Steps

### 1. Install Backend Dependencies

Navigate to the server directory and install dependencies:

```bash
cd server
npm install
```

This will install:
- Express.js (web server)
- SQLite3 (database)
- bcryptjs (password hashing)
- jsonwebtoken (authentication)
- cors (cross-origin resource sharing)

### 2. Start the Backend Server

From the server directory, run:

```bash
node index.js
```

Or from the root directory:

```bash
npm run server
```

The server will start on `http://localhost:5000`

### 3. Start the Frontend

In a separate terminal, from the root directory:

```bash
npm start
```

The frontend will start on `http://localhost:3000`

## Default Staff Account

A default staff account is automatically created:

- **Email:** `staff@maybemars.com`
- **Password:** `staff123`

You can access the staff dashboard at: `http://localhost:3000/staff`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new customer
- `POST /api/auth/login` - Login (customer or staff)
- `GET /api/auth/me` - Get current user info (requires token)

### Reservations
- `POST /api/reservations` - Create a reservation (requires customer login)
- `GET /api/reservations/my` - Get user's reservations (requires customer login)
- `GET /api/reservations/all` - Get all reservations (staff only)
- `DELETE /api/reservations/:id` - Cancel a reservation

### Statistics (Staff Only)
- `GET /api/stats` - Get reservation statistics

## Database

The database is stored in `server/database.sqlite`. It's automatically created on first run.

### Tables
- **users** - Customer and staff accounts
- **reservations** - All reservations

## Features

### Customer Features
- Register/Login account
- Make reservations
- View own reservations
- Cancel own reservations

### Staff Features
- View all reservations
- See customer information
- Cancel any reservation
- View statistics
- Access via `/staff` route

## Security Notes

- Passwords are hashed using bcrypt
- JWT tokens expire after 7 days
- Staff routes are protected
- Default JWT secret should be changed in production (set `JWT_SECRET` environment variable)

## Troubleshooting

### Server won't start
- Make sure port 5000 is not in use
- Check that all dependencies are installed
- Verify Node.js version is 14+

### Can't connect to API
- Ensure backend server is running on port 5000
- Check CORS settings if accessing from different origin
- Verify API_URL in Reservation.js matches your server

### Database errors
- Delete `server/database.sqlite` to reset the database
- Check file permissions in the server directory

## Production Deployment

For production:
1. Set `JWT_SECRET` environment variable
2. Use a production database (PostgreSQL, MySQL, etc.)
3. Update CORS settings
4. Use environment variables for configuration
5. Set up proper error logging
6. Use HTTPS



