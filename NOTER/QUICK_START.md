# 🚀 UniNotes - Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

### Step 2: Configure Environment

1. Create `.env` file in `backend/` folder
2. Copy content from `.env.example`
3. Update the values:

```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/uninotes
JWT_SECRET=your_super_secure_secret_key_change_this_in_production
NODE_ENV=development
FILE_UPLOAD_LIMIT=10485760
```

### Step 3: Start MongoDB

```bash
# Make sure MongoDB is running
mongod
```

### Step 4: Start Backend Server

```bash
cd backend
npm run dev
```

You should see:
```
✓ MongoDB connected successfully
Server running on port 5000
```

### Step 5: Start Frontend

Option A - Using Python:
```bash
cd frontend
python -m http.server 8000
```

Option B - Using Node:
```bash
npx http-server frontend -p 8000
```

### Step 6: Open Application

- **Login Page**: http://localhost:8000/login.html
- **API Base**: http://localhost:5000/api

## 📝 Test the Application

### 1. Register New User

1. Go to http://localhost:8000/login.html
2. Click "Can't find your institution?" to create a new one
3. Fill in:
   - Institution: "Test University"
   - Student ID: "CSE20001"
   - Email: "student@test.com"
   - Username: "testuser"
   - Password: "Test123456"
   - Department: "Computer Science"
   - Batch: "2020-2024"
4. Click Register

### 2. Login

1. Use your credentials from registration
2. Click Login

### 3. Upload a Note

1. Click "+ Upload Notes" button
2. Fill in:
   - Title: "Data Structures"
   - Subject: "Computer Science"
   - Description: "Basic concepts of data structures"
3. Choose a PDF file from your computer
4. Click "Upload Note"

### 4. Browse Notes

1. View notes in the grid
2. Click on any note to see details
3. Try:
   - Starring a note ⭐
   - Adding a comment 💬
   - Downloading the PDF ⬇️

### 5. Search & Filter

1. Use the search box to find notes by title/subject
2. Use the subject filter dropdown
3. Navigate with pagination

## 🛑 Common Issues & Solutions

### MongoDB Connection Failed

```
Error: MongoDB connection failed
```

**Solution:**
- Ensure MongoDB is running: `mongod`
- Check if port 27017 is available
- Verify MONGODB_URI in `.env`

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port in .env
PORT=5001
```

### CORS Errors

```
CORS policy: No 'Access-Control-Allow-Origin' header
```

**Solution:**
- Ensure backend is running on http://localhost:5000
- Update API_URL in `frontend/js/auth.js` and `frontend/js/home.js`
- Restart backend server

### File Upload Issues

```
Error: Only PDF files are allowed
```

**Solution:**
- Ensure file is actually a PDF
- Check file size (max 10MB)
- Verify uploads folder exists and is writable

## 🧪 API Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "institutionName": "MIT",
    "studentId": "20001",
    "email": "user@mit.edu",
    "username": "mituser",
    "password": "Pass123",
    "department": "EECS",
    "batch": "2020-2024"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "mituser",
    "password": "Pass123"
  }'
```

### Get Profile
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 📚 Project Structure Quick Reference

```
backend/
├── config/database.js         → MongoDB connection
├── controllers/               → Business logic
│   ├── authController.js     → Login/Register logic
│   ├── notesController.js    → Notes CRUD
│   └── commentsController.js → Comments CRUD
├── models/                    → Database schemas
│   ├── Institution.js
│   ├── User.js
│   ├── Note.js
│   └── Comment.js
├── middleware/
│   └── auth.js               → JWT verification
├── routes/                    → API endpoints
│   ├── auth.js
│   ├── notes.js
│   └── comments.js
├── uploads/                   → PDF storage
├── server.js                  → Express app
├── package.json
└── .env                       → Configuration

frontend/
├── css/
│   ├── auth.css              → Login/Register styles
│   └── home.css              → Home page styles
├── js/
│   ├── auth.js               → Auth logic
│   └── home.js               → Notes & interactions
├── login.html                → Auth page
└── home.html                 → Main app
```

## 🔐 Security Notes

✅ Passwords are hashed with bcryptjs (10 salt rounds)
✅ JWT tokens expire (configure in production)
✅ User data is isolated by institution
✅ File uploads validated as PDF only
✅ XSS protection via HTML escaping
✅ HTTPS should be enabled in production

## 🚀 Next Steps

1. **Database Backup**: Set up MongoDB backups
2. **Error Logging**: Add comprehensive error logging
3. **Rate Limiting**: Implement rate limiting on API
4. **Email Verification**: Verify emails on registration
5. **Admin Panel**: Create admin dashboard
6. **Testing**: Write unit and integration tests
7. **Deployment**: Deploy to Heroku, DigitalOcean, or AWS

## 📞 Debugging

### Enable Debug Logging

Add this to `server.js`:
```javascript
process.env.DEBUG = 'uninotes:*';
```

### Monitor MongoDB

```bash
# Open MongoDB shell
mongosh

# List databases
show dbs

# Use uninotes database
use uninotes

# View collections
show collections

# View documents
db.users.find()
```

### Frontend Console

Open browser DevTools (F12) → Console tab to see:
- Network requests
- JavaScript errors
- API responses

---

**You're all set! Enjoy building UniNotes! 🎉**
