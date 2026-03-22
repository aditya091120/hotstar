# Hotstar Backend API Documentation

## Quick Start

```bash
cd backend
npm install
npm run dev
```

Server runs on `http://localhost:5000`

## API Structure

All endpoints are prefixed with `/api`

### Authentication
- `POST /auth/register` - Create account
- `POST /auth/login` - Login to account
- `GET /auth/profile` - Get authenticated user profile

### Shows
- `GET /shows` - Browse all shows (paginated, filterable)
- `GET /shows/:id` - Get show details
- `POST /shows` - Create show (admin only)
- `PUT /shows/:id` - Update show (admin only)
- `DELETE /shows/:id` - Delete show (admin only)

### Watchlist
- `POST /watchlist/add` - Add to watchlist
- `POST /watchlist/remove` - Remove from watchlist
- `GET /watchlist` - Get watchlist

### Reviews
- `GET /reviews/:showId` - Get reviews for show
- `POST /reviews/add` - Add review
- `DELETE /reviews/:id` - Delete review

### Watch History
- `POST /history/add` - Add to history
- `GET /history` - Get watch history
- `DELETE /history/clear` - Clear history

### Admin
- `GET /admin/stats` - Dashboard statistics
- `GET /admin/users` - List all users
- `GET /admin/shows` - List all shows
- `DELETE /admin/users/:id` - Delete user
- `PATCH /admin/users/:id/admin` - Toggle admin role

## Database

MongoDB Collections:
- `users` - User accounts and preferences
- `shows` - TV shows and movies
- `reviews` - User reviews and ratings

## Files Structure

- `server.js` - Main server entry point
- `config/database.js` - MongoDB connection
- `middleware/auth.js` - JWT authentication middleware
- `models/` - MongoDB schemas
- `controllers/` - Route logic
- `routes/` - API routes
