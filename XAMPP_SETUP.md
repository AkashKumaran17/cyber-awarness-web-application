# XAMPP + MySQL Setup Instructions

## Prerequisites
1. **XAMPP installed** on your laptop
2. **Node.js installed** (for the backend server)

## Step 1: Start XAMPP Services

1. Open **XAMPP Control Panel**
2. Start **Apache** and **MySQL** services
3. Make sure both show "Running" status

## Step 2: Create Database

### Option A: Using phpMyAdmin
1. Open browser and go to `http://localhost/phpmyadmin`
2. Click "New" to create a new database
3. Name it `cyber_awareness`
4. Click "Create"
5. Go to "SQL" tab and paste the contents of `backend/database.sql`
6. Click "Go" to execute

### Option B: Using MySQL Command Line
1. Open Command Prompt as Administrator
2. Navigate to XAMPP MySQL bin: `cd C:\xampp\mysql\bin`
3. Login to MySQL: `mysql -u root -p` (password is empty, just press Enter)
4. Run: `CREATE DATABASE cyber_awareness;`
5. Run: `USE cyber_awareness;`
6. Copy and paste the SQL from `backend/database.sql`

## Step 3: Install Backend Dependencies

1. Open Command Prompt/PowerShell
2. Navigate to backend folder: `cd "e:\bolt website\project\backend"`
3. Install dependencies: `npm install`

## Step 4: Start Backend Server

```bash
cd "e:\bolt website\project\backend"
npm run dev
```

The backend server will run on `http://localhost:3001`

## Step 5: Start Frontend (Already Running)

Your frontend should already be running on `http://localhost:5174`

## Step 6: Test the Setup

1. Go to `http://localhost:5174`
2. Try to create a new account (Sign Up)
3. Try to sign in with the created account
4. Check phpMyAdmin to see the user data stored in MySQL

## Verification

### Check if backend is working:
- Visit `http://localhost:3001/api/users` in browser
- Should return JSON with empty users array or existing users

### Check database:
1. Go to phpMyAdmin: `http://localhost/phpmyadmin`
2. Select `cyber_awareness` database
3. Click on `users` table
4. You should see registered users with hashed passwords

## Troubleshooting

### Backend won't start:
- Make sure XAMPP MySQL is running
- Check if port 3001 is free
- Verify database connection in server logs

### Frontend can't connect:
- Ensure backend is running on port 3001
- Check browser console for CORS errors
- Verify API endpoints are correct

### Database issues:
- Make sure `cyber_awareness` database exists
- Check XAMPP MySQL service status
- Verify database credentials in `.env` file

## Security Features

✅ **Passwords are hashed** using bcrypt (much more secure than Base64)
✅ **JWT tokens** for authentication
✅ **Database storage** instead of localStorage
✅ **Proper API endpoints** with error handling
✅ **CORS protection** for cross-origin requests

## What Changed from localStorage:

| Before (localStorage) | After (MySQL + XAMPP) |
|----------------------|----------------------|
| Client-side storage  | Server-side database |
| Base64 encoding      | bcrypt hashing       |
| Visible passwords    | Encrypted passwords  |
| Browser-only data    | Persistent database  |
| No real security     | Production-ready     |

Your application now uses a real database with proper security!