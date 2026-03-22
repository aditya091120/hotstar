# Hotstar Project - Design & Architecture

## System Architecture

```
┌─────────────────────┐
│   Web Browser       │
│   (React Frontend)  │
│  :3000              │
└──────────┬──────────┘
           │ HTTP/REST
           │ (JSON)
┌──────────▼──────────┐
│  Express.js Server  │
│  API Routes         │
│  :5000              │
├─────────────────────┤
│  Business Logic     │
│  Controllers        │
├─────────────────────┤
│  Middleware         │
│  - Auth (JWT)       │
│  - Error Handling   │
└──────────┬──────────┘
           │ Database Queries
           │ (Mongoose ODM)
┌──────────▼──────────┐
│   MongoDB           │
│   Collections       │
│   - users           │
│   - shows           │
│   - reviews         │
└─────────────────────┘
```

## Data Flow

### User Registration & Login
```
1. User submits form
2. Frontend validates
3. POST to /api/auth/register
4. Backend validates input
5. Password hashed with bcrypt
6. User saved to MongoDB
7. JWT token generated
8. Token returned to frontend
9. Token stored in localStorage
```

### Browsing Shows
```
1. Frontend requests /api/shows
2. Backend queries MongoDB
3. Applies filters (genre, language, search)
4. Applies pagination
5. Returns paginated results
6. Frontend displays grid
```

### Adding to Watchlist
```
1. User clicks "Add to Watchlist"
2. Frontend sends POST /api/watchlist/add
3. Auth middleware verifies JWT
4. Backend gets userId from token
5. Shows showId to user's watchlist
6. Updates MongoDB
7. Frontend updates UI
```

## Authentication Flow

```
┌──────────────────┐
│   Registration   │
│   Form Submit    │
└────────┬─────────┘
         │
         ▼
┌──────────────────────────────┐
│  Hash Password (bcryptjs)    │
└────────┬─────────────────────┘
         │
         ▼
┌──────────────────────────────┐
│  Save User to MongoDB        │
└────────┬─────────────────────┘
         │
         ▼
┌──────────────────────────────┐
│  Generate JWT Token          │
│  (Secret Key: JWT_SECRET)    │
└────────┬─────────────────────┘
         │
         ▼
┌──────────────────────────────┐
│  Return Token + User Data    │
│  to Frontend                 │
└────────┬─────────────────────┘
         │
         ▼
┌──────────────────────────────┐
│  Frontend Stores in          │
│  localStorage                │
└──────────────────────────────┘

Later Requests:
┌──────────────────────┐
│  Retrieve Token from │
│  localStorage        │
└────────┬─────────────┘
         │
         ▼
┌──────────────────────────────┐
│  Add to request header:      │
│  Authorization: Bearer token │
└────────┬─────────────────────┘
         │
         ▼
┌──────────────────────────────┐
│  Auth Middleware Verifies    │
│  JWT Signature               │
└────────┬─────────────────────┘
         │
         ▼
┌──────────────────────────────┐
│  Extract userId from token   │
│  Proceed with request        │
└──────────────────────────────┘
```

## Database Schema Relationships

```
User
├── _id (ObjectId)
├── name
├── email (unique)
├── password (hashed)
├── isAdmin (boolean)
├── watchlist → [Show._id]  (Array of refs)
├── watchHistory → [
│   ├── show → Show._id (ref)
│   └── watchedAt (Date)
├── createdAt
└── updatedAt

Show
├── _id (ObjectId)
├── title
├── description
├── genre
├── language
├── releaseDate
├── rating (average)
├── thumbnail
├── bannerImage
├── videoUrl
├── duration
├── cast [String]
├── director
├── totalReviews (count)
├── reviews → [Review._id]  (Array of refs)
├── isActive (boolean)
├── createdAt
└── updatedAt

Review
├── _id (ObjectId)
├── user → User._id (ref)
├── show → Show._id (ref)
├── rating (1-5)
├── comment
├── createdAt
└── updatedAt
```

## Component Structure (Frontend)

```
App
├── AuthProvider (Context)
├── Router
│   ├── Navbar (Global)
│   └── Routes
│       ├── Home
│       │   └── ShowCard
│       ├── Browse
│       │   └── ShowCard
│       ├── ShowDetail
│       │   ├── Player
│       │   ├── Reviews
│       │   └── ReviewForm
│       ├── Login
│       ├── Register
│       ├── Watchlist
│       │   └── ShowCard
│       ├── History
│       │   └── HistoryItem
│       └── Admin
│           ├── Dashboard
│           ├── UsersList
│           └── ShowsList
```

## File Upload & Media Handling

Currently uses placeholder URLs. To add real files:

1. **Image Storage:**
   - Use Cloudinary or AWS S3
   - Upload to cloud service
   - Store URL in MongoDB

2. **Video Storage:**
   - Use Cloudinary, AWS S3, or Vimeo API
   - Generate streaming URLs
   - Store in Show model

## Scalability Considerations

### Current Design
- Suitable for small to medium projects
- Direct MongoDB queries
- In-memory authentication

### For Production Scaling

1. **Caching:**
   - Redis for frequently accessed shows
   - Cache JWT validation

2. **Database:**
   - MongoDB indexing on frequently queried fields
   - Separate read replicas

3. **API:**
   - Rate limiting
   - Request compression
   - Pagination limits

4. **Frontend:**
   - Code splitting
   - Lazy loading components
   - CDN for static assets

## Security Best Practices

1. ✅ Passwords hashed with bcryptjs
2. ✅ JWT for stateless authentication
3. ✅ Protected routes with auth middleware
4. ✅ CORS enabled for development
5. ✅ Environment variables for secrets

### To Enhance:
- Add request validation
- Implement rate limiting
- Add audit logging
- Use HTTPS in production
- Implement refresh tokens
- Add 2FA for admin accounts

## Performance Metrics

- API Response Time: < 200ms (typical)
- Frontend Load Time: < 3s
- Database Query Time: < 50ms

## Error Handling

### Backend
- Try-catch blocks in controllers
- Custom error messages
- Proper HTTP status codes
- Logging to console

### Frontend
- API call error handling
- User-friendly error messages
- Fallback UI states
- Error boundaries

## Future Enhancements

1. Video Streaming:
   - Implement adaptive bitrate streaming
   - Progress tracking
   - Resume watching feature

2. Recommendations:
   - Machine learning for recommendations
   - Collaborative filtering

3. Social Features:
   - User comments
   - Social sharing
   - Friend lists

4. Payment Integration:
   - Subscription plans
   - Payment gateway (Stripe, PayPal)

5. Analytics:
   - Viewing statistics
   - Popular shows tracking
   - User engagement metrics
