# Single Command Start Guide

Since you can't open two terminals, use this single command to run both servers!

## Setup (One Time Only)

1. **Install the concurrently package:**
```bash
npm install
```

This will install `concurrently` which allows running multiple commands at once.

## Running the Application

### Simple Way - Run Everything with One Command:

```bash
npm run dev
```

This single command will:
- Start the backend server on port 5000
- Start the frontend React app on port 3000
- Show output from both servers in the same terminal

### What You'll See:

The terminal will show output from both servers with prefixes:
- `[0]` = Backend server
- `[1]` = Frontend server

You'll see messages like:
```
[0] Server running on port 5000
[1] Compiled successfully!
[1] webpack compiled successfully
```

### Access the Application:

- **Main Website**: http://localhost:3000
- **Reservation Page**: http://localhost:3000/reservation  
- **Staff Dashboard**: http://localhost:3000/staff

### To Stop Everything:

Press `Ctrl + C` once - this will stop both servers.

## Alternative: If You Only Need One Server

If you only want to run the backend:
```bash
npm run server
```

If you only want to run the frontend:
```bash
npm start
```

But remember: For the reservation system to work, you need BOTH running!

## Troubleshooting

### "concurrently: command not found"
- Run `npm install` to install dependencies including concurrently

### Port already in use
- Close any other applications using ports 3000 or 5000
- Or restart your computer

### Backend errors
- Make sure you've run `npm install` in the `server/` directory first
- Check that port 5000 is available



