# UniNotes - Multi-Tenant Academic Notes Sharing Platform

A production-ready MVP of a multi-tenant web application where students can register, verify, and share study notes within their institution.

## 🚀 Tech Stack

- **Frontend**: HTML, CSS, JavaScript (Vanilla)
- **Backend**: Node.js with Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT with bcrypt
- **File Storage**: Local storage (PDF uploads)

## 📋 Project Structure

```
NOTER/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── notesController.js
│   │   └── commentsController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Institution.js
│   │   ├── User.js
│   │   ├── Note.js
│   │   └── Comment.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── notes.js
│   │   └── comments.js
│   ├── uploads/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── css/
│   │   ├── auth.css
│   │   └── home.css
│   ├── js/
│   │   ├── auth.js
│   │   └── home.js
│   ├── login.html
│   └── home.html
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites

- **Node.js** (v14+)
- **MongoDB** (local or cloud instance)
- **npm** or **yarn**

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your MongoDB URI and JWT secret:
   ```
   MONGODB_URI=mongodb://localhost:27017/uninotes
   JWT_SECRET=your_secure_jwt_secret_here
   PORT=5000
   ```

5. Start the server:
   ```bash
   npm run dev
   ```
   
   The backend will run on `http://localhost:5000`

### Frontend Setup

1. The frontend is pure HTML/CSS/JavaScript - no build step needed
2. Open `frontend/login.html` in your browser or serve via a local server:
   ```bash
   # Using Python
   cd frontend
   python -m http.server 8000
   
   # Or using Node http-server
   npx http-server frontend -p 8000
   ```

3. Access the application at `http://localhost:8000/login.html`

## 📚 Core Features

### 1. Multi-Tenant System
- Users must select or create their institution
- All data is isolated by institution
- Each user belongs to one institution

### 2. Authentication
- **Registration**: Email verification, unique username, password hashing
- **Login**: JWT token-based authentication
- **Authorization**: Protected routes via JWT middleware

### 3. User Roles
- **Guest**: Can view shared note links only
- **Student**: Can upload, view, comment, and star notes

### 4. Notes Management
- Upload PDF notes with metadata (title, subject, description)
- View notes in browser
- Download PDFs
- Star/Like system
- View counter

### 5. Comments System
- Post comments on notes
- View all comments with user info
- Delete own comments

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get user profile (Protected) |
| GET | `/api/auth/institutions` | Get all institutions |

### Notes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | Get all notes (Protected) |
| GET | `/api/notes/subjects` | Get all subjects (Protected) |
| POST | `/api/notes/upload` | Upload note (Protected) |
| GET | `/api/notes/:id` | Get note by ID |
| POST | `/api/notes/:id/star` | Star/unstar note (Protected) |
| DELETE | `/api/notes/:id` | Delete note (Protected) |
| GET | `/api/notes/user/:userId` | Get user's notes |

### Comments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/comments/:noteId` | Get comments for note |
| POST | `/api/comments` | Add comment (Protected) |
| DELETE | `/api/comments/:id` | Delete comment (Protected) |

## 🔒 Security Features

✅ Password hashing with bcryptjs
✅ JWT authentication for protected routes
✅ Input validation and sanitization
✅ XSS prevention via HTML escaping
✅ CORS enabled
✅ File upload validation (PDF only)
✅ File size limits (10MB)
✅ Unique constraints at database level

## 📝 Database Models

### Institution
```javascript
{
  name: String (unique, lowercase),
  displayName: String,
  description: String,
  logo: String,
  createdAt: Date,
  updatedAt: Date
}
```

### User
```javascript
{
  institutionId: ObjectId (ref: Institution),
  studentId: String (unique per institution),
  email: String,
  username: String (unique),
  password: String (hashed),
  firstName: String,
  lastName: String,
  department: String,
  batch: String,
  profileImage: String,
  bio: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Note
```javascript
{
  institutionId: ObjectId (ref: Institution),
  userId: ObjectId (ref: User),
  title: String,
  subject: String,
  description: String,
  coverImage: String,
  pdfUrl: String,
  fileName: String,
  fileSize: Number,
  stars: [ObjectId] (ref: User),
  views: Number,
  isPublic: Boolean,
  shareToken: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Comment
```javascript
{
  noteId: ObjectId (ref: Note),
  userId: ObjectId (ref: User),
  text: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🚀 Deployment Checklist

- [ ] Update `JWT_SECRET` in `.env` with a strong secret
- [ ] Set `NODE_ENV=production`
- [ ] Configure MongoDB cloud instance (MongoDB Atlas)
- [ ] Update API_URL in frontend to production URL
- [ ] Enable HTTPS
- [ ] Set up error logging
- [ ] Configure CORS for production domain
- [ ] Test all authentication flows
- [ ] Set up CDN for static files
- [ ] Configure backup for MongoDB

## 📖 Usage

### Register
1. Open `login.html`
2. Click "Register"
3. Fill in institution, student ID, email, username, password, department, batch
4. Click "Register"
5. You'll be redirected to home page

### Login
1. Open `login.html`
2. Enter username and password
3. Click "Login"
4. You'll be redirected to home page

### Upload Note
1. From home page, click "+ Upload Notes"
2. Fill in title, subject, description
3. Select PDF file
4. Click "Upload Note"

### View Note
1. Click on any note card
2. PDF viewer opens with note details
3. You can:
   - View PDF in browser
   - Download PDF
   - Star the note
   - Add comments
   - Share the note

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check `MONGODB_URI` in `.env`
- Verify MongoDB credentials if using Atlas

### CORS Errors
- Ensure backend is running on correct port
- Check API_URL in frontend JavaScript files
- Verify CORS is enabled in Express

### File Upload Issues
- Check `uploads/` folder exists and is writable
- Verify file size is under 10MB
- Only PDF files are allowed

### Authentication Issues
- Clear localStorage: `localStorage.clear()`
- Check JWT_SECRET is set correctly
- Verify token is being sent in Authorization header

## 📝 Next Steps for Production

1. **Email Verification**: Add email verification for registration
2. **Password Reset**: Implement forgot password functionality
3. **Rate Limiting**: Add rate limiting to prevent abuse
4. **Search Optimization**: Implement Elasticsearch for better search
5. **Image Optimization**: Add image processing for covers
6. **Analytics**: Track user activity and note popularity
7. **Notifications**: Real-time notifications for comments
8. **Admin Panel**: Platform admin dashboard
9. **Reporting**: Note reporting system for inappropriate content
10. **Social Features**: Following users, recommendation engine

## 📄 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions are welcome! Please create a PR with your improvements.

## 📧 Contact

For questions or support, please create an issue in the repository.

---

**Happy Note Sharing! 📚**
