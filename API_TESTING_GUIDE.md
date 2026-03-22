# API Testing Guide for Hotstar

## Using Postman

### 1. Register a New User

```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "isAdmin": false
  }
}
```

### 2. Login

```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### 3. Get All Shows (Public)

```
GET http://localhost:5000/api/shows?page=1&limit=10&genre=Action&language=English
```

### 4. Get Show Details

```
GET http://localhost:5000/api/shows/:showId
```

### 5. Add to Watchlist (Protected)

```
POST http://localhost:5000/api/watchlist/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "showId": "show_id_here"
}
```

### 6. Get Watchlist (Protected)

```
GET http://localhost:5000/api/watchlist
Authorization: Bearer <token>
```

### 7. Add Review (Protected)

```
POST http://localhost:5000/api/reviews/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "showId": "show_id_here",
  "rating": 5,
  "comment": "Amazing show! Highly recommended."
}
```

### 8. Get Reviews for a Show

```
GET http://localhost:5000/api/reviews/:showId
```

### 9. Add to Watch History (Protected)

```
POST http://localhost:5000/api/history/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "showId": "show_id_here"
}
```

### 10. Get Watch History (Protected)

```
GET http://localhost:5000/api/history
Authorization: Bearer <token>
```

### 11. Clear Watch History (Protected)

```
DELETE http://localhost:5000/api/history/clear
Authorization: Bearer <token>
```

### 12. Admin: Get Dashboard Stats (Admin Only)

```
GET http://localhost:5000/api/admin/stats
Authorization: Bearer <admin_token>
```

### 13. Admin: Get All Users (Admin Only)

```
GET http://localhost:5000/api/admin/users?page=1&limit=10
Authorization: Bearer <admin_token>
```

### 14. Admin: Get All Shows (Admin Only)

```
GET http://localhost:5000/api/admin/shows?page=1&limit=10
Authorization: Bearer <admin_token>
```

### 15. Admin: Delete User (Admin Only)

```
DELETE http://localhost:5000/api/admin/users/:userId
Authorization: Bearer <admin_token>
```

### 16. Admin: Create Show (Admin Only)

```
POST http://localhost:5000/api/shows
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "title": "New Show",
  "description": "A great new show",
  "genre": "Action",
  "language": "English",
  "releaseDate": "2024-03-22",
  "thumbnail": "https://...",
  "bannerImage": "https://...",
  "videoUrl": "https://...",
  "duration": 60,
  "cast": ["Actor 1", "Actor 2"],
  "director": "Director Name"
}
```

## Using cURL

### Example: Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Example: Get Shows
```bash
curl -X GET "http://localhost:5000/api/shows?page=1&limit=10"
```

### Example: Add to Watchlist
```bash
curl -X POST http://localhost:5000/api/watchlist/add \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "showId": "show_id_here"
  }'
```

## Postman Environment Setup

1. Create a new Environment called "Hotstar"
2. Add the following variables:
   - `base_url`: `http://localhost:5000/api`
   - `token`: (will be updated after login)
   - `userId`: (populate as needed)
   - `showId`: (populate as needed)

3. In login response, use Tests tab to save token:
```javascript
var jsonData = pm.response.json();
pm.environment.set("token", jsonData.token);
```

4. Use `{{base_url}}`, `{{token}}`, `{{userId}}` in requests

## Database Seeding

Populate sample data:
```bash
cd backend
node seed.js
```

This will create 8 sample shows in the database.

## Error Codes

- `400` - Bad Request (invalid data)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (not authorized for this action)
- `404` - Not Found (resource doesn't exist)
- `500` - Server Error

## Testing Tips

1. Always get token after login and use it for protected routes
2. Test pagination: `?page=1&limit=5`
3. Test filters: `?genre=Action&language=Hindi`
4. Check response status codes
5. Validate response data structure
6. Test with Postman Collection Runner for batch testing
