# UniNotes API Documentation

Base URL: `http://localhost:5000/api`

All dates are in ISO 8601 format.

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Creates a new user account.

**Request Body:**
```json
{
  "institutionName": "string (required)",
  "studentId": "string (required, unique per institution)",
  "email": "string (required, valid email)",
  "username": "string (required, unique, min 3 chars)",
  "password": "string (required, min 6 chars)",
  "department": "string (required)",
  "batch": "string (required)",
  "firstName": "string (optional)",
  "lastName": "string (optional)"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "testuser",
    "email": "test@example.com",
    "department": "CSE",
    "batch": "2020-2024",
    "institutionId": "507f1f77bcf86cd799439010"
  }
}
```

**Error (400):**
```json
{
  "message": "Username already taken"
}
```

---

### Login User
**POST** `/auth/login`

Authenticates user and returns JWT token.

**Request Body:**
```json
{
  "username": "string (required)",
  "password": "string (required)"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "testuser",
    "email": "test@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "department": "CSE",
    "batch": "2020-2024",
    "institutionId": "507f1f77bcf86cd799439010",
    "institution": "MIT"
  }
}
```

**Error (401):**
```json
{
  "message": "Invalid credentials"
}
```

---

### Get User Profile
**GET** `/auth/profile`

Returns current user's profile information.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "testuser",
    "email": "test@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "department": "Computer Science",
    "batch": "2020-2024",
    "studentId": "CSE20001",
    "profileImage": null,
    "bio": "Love coding!",
    "institutionId": "507f1f77bcf86cd799439010",
    "institution": "MIT"
  }
}
```

---

### Get All Institutions
**GET** `/auth/institutions`

Returns list of all available institutions.

**Response (200):**
```json
{
  "institutions": [
    {
      "_id": "507f1f77bcf86cd799439010",
      "name": "mit",
      "displayName": "MIT",
      "description": "Massachusetts Institute of Technology"
    },
    {
      "_id": "507f1f77bcf86cd799439020",
      "name": "stanford",
      "displayName": "Stanford University",
      "description": ""
    }
  ]
}
```

---

## Notes Endpoints

### Upload Note
**POST** `/notes/upload`

Uploads a new study note as a PDF.

**Headers:**
```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

**Form Data:**
- `title` (string, required): Note title
- `subject` (string, required): Subject/Course
- `description` (string, optional): Note description
- `pdf` (file, required): PDF file

**Response (201):**
```json
{
  "message": "Note uploaded successfully",
  "note": {
    "id": "507f1f77bcf86cd799439030",
    "title": "Data Structures",
    "subject": "Computer Science",
    "pdfUrl": "/uploads/1699123456-abc123.pdf",
    "shareToken": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

**Error (400):**
```json
{
  "message": "Only PDF files are allowed"
}
```

---

### Get All Notes
**GET** `/notes`

Returns paginated list of notes from user's institution.

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `page` (number, default: 1): Page number
- `limit` (number, default: 10): Items per page
- `search` (string, optional): Search by title or subject
- `subject` (string, optional): Filter by subject

**Example:**
```
GET /notes?page=1&subject=Math&search=calculus
```

**Response (200):**
```json
{
  "notes": [
    {
      "id": "507f1f77bcf86cd799439030",
      "title": "Calculus Notes",
      "subject": "Mathematics",
      "description": "Advanced calculus concepts",
      "pdfUrl": "/uploads/note1.pdf",
      "coverImage": null,
      "stars": 5,
      "views": 42,
      "author": {
        "id": "507f1f77bcf86cd799439011",
        "username": "mathpro",
        "name": "John Doe"
      },
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "total": 42,
    "page": 1,
    "pages": 5
  }
}
```

---

### Get Note by ID
**GET** `/notes/:id`

Returns detailed information for a specific note.

**Response (200):**
```json
{
  "note": {
    "id": "507f1f77bcf86cd799439030",
    "title": "Data Structures",
    "subject": "Computer Science",
    "description": "Comprehensive guide to trees and graphs",
    "pdfUrl": "/uploads/note1.pdf",
    "coverImage": null,
    "fileName": "data-structures.pdf",
    "fileSize": 2048576,
    "stars": 12,
    "views": 156,
    "author": {
      "id": "507f1f77bcf86cd799439011",
      "username": "cspro",
      "name": "Jane Smith",
      "image": null,
      "batch": "2020-2024",
      "department": "CS"
    },
    "createdAt": "2024-01-10T15:45:00Z"
  }
}
```

---

### Get Subject List
**GET** `/notes/subjects`

Returns all subjects available in the institution.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "subjects": [
    "Mathematics",
    "Computer Science",
    "Physics",
    "Chemistry"
  ]
}
```

---

### Get User's Notes
**GET** `/notes/user/:userId`

Returns all notes uploaded by a specific user.

**Query Parameters:**
- `page` (number, default: 1)
- `limit` (number, default: 10)

**Response (200):**
```json
{
  "notes": [ /* array of notes */ ],
  "pagination": { /* pagination info */ }
}
```

---

### Star/Unstar Note
**POST** `/notes/:id/star`

Toggle star status on a note.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "message": "Note starred",
  "stars": 13,
  "isStarred": true
}
```

---

### Delete Note
**DELETE** `/notes/:id`

Deletes a note (only owner can delete).

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "message": "Note deleted successfully"
}
```

**Error (403):**
```json
{
  "message": "Not authorized to delete this note"
}
```

---

## Comments Endpoints

### Get Comments
**GET** `/comments/:noteId`

Returns paginated comments for a note.

**Query Parameters:**
- `page` (number, default: 1)
- `limit` (number, default: 10)

**Response (200):**
```json
{
  "comments": [
    {
      "id": "507f1f77bcf86cd799439040",
      "text": "Great explanation!",
      "user": {
        "id": "507f1f77bcf86cd799439011",
        "username": "reader",
        "name": "Bob Johnson",
        "image": null
      },
      "createdAt": "2024-01-15T12:00:00Z"
    }
  ],
  "pagination": {
    "total": 3,
    "page": 1,
    "pages": 1
  }
}
```

---

### Add Comment
**POST** `/comments`

Adds a new comment to a note.

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "noteId": "507f1f77bcf86cd799439030",
  "text": "This is very helpful!"
}
```

**Response (201):**
```json
{
  "message": "Comment added successfully",
  "comment": {
    "id": "507f1f77bcf86cd799439040",
    "text": "This is very helpful!",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "username": "commenter",
      "name": "Alice Brown",
      "image": null
    },
    "createdAt": "2024-01-15T14:30:00Z"
  }
}
```

---

### Delete Comment
**DELETE** `/comments/:id`

Deletes a comment (only owner can delete).

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "message": "Comment deleted successfully"
}
```

---

## Error Responses

### 400 - Bad Request
```json
{
  "message": "Missing required fields"
}
```

### 401 - Unauthorized
```json
{
  "message": "Invalid or expired token"
}
```

### 403 - Forbidden
```json
{
  "message": "Not authorized to perform this action"
}
```

### 404 - Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 - Server Error
```json
{
  "message": "Internal server error"
}
```

---

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

The token is returned from the login/register endpoints and should be stored in `localStorage` on the client.

---

## Rate Limiting

Currently no rate limiting is implemented. For production, add:
- 100 requests per 15 minutes per IP
- 10 file uploads per user per day
- 50 comments per user per day

---

## File Upload Limits

- **Max file size**: 10 MB
- **Allowed formats**: PDF only
- **Storage**: Local `/backend/uploads/` directory

---

## Pagination

All list endpoints return pagination info:

```json
{
  "pagination": {
    "total": 42,
    "page": 1,
    "pages": 5
  }
}
```

Use `page` query parameter to navigate.

---

## Response Headers

All responses include:
```
Content-Type: application/json
X-Total-Count: 42
```

---

## Timestamps

All timestamps are in ISO 8601 UTC format:
```
2024-01-15T14:30:45.123Z
```

---

## Version

Current API Version: **v1**

---

**Last Updated**: January 2024
