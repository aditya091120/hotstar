# Hotstar - Full Stack Streaming Platform

A complete full-stack streaming platform built with **Node.js/Express**, **React**, and **MongoDB**. Stream your favorite shows, manage watchlists, write reviews, and access an admin dashboard.

## 🎯 Features

### User Features
- ✅ User Authentication (Register/Login)
- ✅ Browse Shows with Filters (Genre, Language, Search)
- ✅ Stream Shows with Video Player
- ✅ Watchlist Management (Add/Remove)
- ✅ Watch History Tracking
- ✅ Rate & Review Shows
- ✅ Responsive UI Design

### Admin Features
- ✅ Dashboard with Statistics
- ✅ Manage Shows (Create, Update, Delete)
- ✅ Manage Users
- ✅ View Analytics

## 📋 Tech Stack

### Backend
- **Node.js** + **Express.js** - REST API Server
- **MongoDB** - NoSQL Database
- **JWT** - Authentication
- **bcryptjs** - Password Hashing
- **mongoose** - MongoDB ODM

### Frontend
- **React** - UI Framework
- **React Router** - Client-side Routing
- **Axios** - HTTP Client
- **CSS3** - Styling

## 📁 Project Structure

```
Hotstar/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── showController.js
│   │   ├── watchlistController.js
│   │   ├── reviewController.js
│   │   ├── watchHistoryController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Show.js
│   │   └── Review.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── showRoutes.js
│   │   ├── watchlistRoutes.js
│   │   ├── reviewRoutes.js
│   │   ├── watchHistoryRoutes.js
│   │   └── adminRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── ShowCard.js
    │   │   └── (CSS files)
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Browse.js
    │   │   ├── ShowDetail.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Watchlist.js
    │   │   ├── History.js
    │   │   ├── Admin.js
    │   │   └── (CSS files)
    │   ├── services/
    │   │   └── api.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── package.json
    └── .env
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB (Local or Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables (backend/.env):**
   ```env
   MONGODB_URI=mongodb://localhost:27017/hotstar
   JWT_SECRET=hotstar_secret_key_2024
   JWT_EXPIRE=7d
   PORT=5000
   NODE_ENV=development
   ```

4. **Start MongoDB** (if running locally):
   ```bash
   mongod
   ```

5. **Run the backend server:**
   ```bash
   npm start
   # Or for development with auto-reload
   npm run dev
   ```

   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend folder:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   Frontend runs on `http://localhost:3000`

## 📡 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register a new user
- `POST /login` - Login user
- `GET /profile` - Get user profile (Protected)

### Shows (`/api/shows`)
- `GET /` - Get all shows (Paginated, Filterable)
- `GET /:id` - Get show details
- `POST /` - Create show (Admin)
- `PUT /:id` - Update show (Admin)
- `DELETE /:id` - Delete show (Admin)

### Watchlist (`/api/watchlist`)
- `POST /add` - Add to watchlist (Protected)
- `POST /remove` - Remove from watchlist (Protected)
- `GET /` - Get user's watchlist (Protected)

### Reviews (`/api/reviews`)
- `GET /:showId` - Get reviews for a show
- `POST /add` - Add/Update review (Protected)
- `DELETE /:id` - Delete review (Protected)

### Watch History (`/api/history`)
- `POST /add` - Add to history (Protected)
- `GET /` - Get watch history (Protected)
- `DELETE /clear` - Clear history (Protected)

### Admin (`/api/admin`)
- `GET /stats` - Get dashboard stats (Admin)
- `GET /users` - Get all users (Admin)
- `GET /shows` - Get all shows (Admin)
- `DELETE /users/:id` - Delete user (Admin)
- `PATCH /users/:id/admin` - Toggle admin status (Admin)

## 🔐 Authentication Flow

1. User registers → Password hashed with bcrypt → Stored in DB
2. User logs in → Credentials verified → JWT token generated
3. Token stored in localStorage
4. Token sent in every API request header: `Authorization: Bearer <token>`
5. Backend verifies token before accessing protected routes

## 🎨 UI Features

- **Dark Theme** - Modern dark interface (Hotstar style)
- **Responsive Design** - Works on desktop, tablet, mobile
- **Show Grid** - Hover effects and smooth transitions
- **Search & Filter** - Find shows by genre, language, title
- **User Profiles** - Watchlist, history, reviews section
- **Admin Dashboard** - Stats, user management, content management

## 📊 Database Schema

### User Model
```
{
  name, email, password, isAdmin,
  watchlist: [Show IDs],
  watchHistory: [{show, watchedAt}]
}
```

### Show Model
```
{
  title, description, genre, language,
  releaseDate, rating, thumbnail, bannerImage,
  videoUrl, duration, cast, director,
  totalReviews, reviews: [Review IDs]
}
```

### Review Model
```
{
  user (ref), show (ref),
  rating (1-5), comment
}
```

## 🧪 Testing the API

You can test the API using Postman:

1. **Register a User:**
   ```
   POST http://localhost:5000/api/auth/register
   Body: { "name": "John Doe", "email": "john@example.com", "password": "123456" }
   ```

2. **Login:**
   ```
   POST http://localhost:5000/api/auth/login
   Body: { "email": "john@example.com", "password": "123456" }
   Returns: { token, user }
   ```

3. **Browse Shows:**
   ```
   GET http://localhost:5000/api/shows?genre=Action&language=English&page=1&limit=10
   ```

4. **Add to Watchlist:**
   ```
   POST http://localhost:5000/api/watchlist/add
   Headers: Authorization: Bearer <token>
   Body: { "showId": "show_id" }
   ```

## 🛠️ Development Tips

### Adding New Features

1. **Backend:**
   - Create controller method in `/controllers`
   - Create route in `/routes`
   - Mount route in `server.js`

2. **Frontend:**
   - Create component/page in `/src/pages` or `/src/components`
   - Add service call in `/src/services/api.js`
   - Create route in `App.js`

### Debugging

- Backend: Check console for error logs
- Frontend: Use browser DevTools (F12)
- API: Use Postman or browser Network tab

## 🔒 Security Notes

- Passwords hashed with bcryptjs
- JWT for stateless authentication
- Protected routes require valid token
- Admin routes verify admin status
- CORS enabled for development

## 📝 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/hotstar
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🚀 Deployment

### Backend (Heroku/Node Cloud)
```bash
cd backend
npm install
npm start
```

### Frontend (Netlify/Vercel)
```bash
cd frontend
npm run build
# Deploy the 'build' folder
```

## 📞 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`

### CORS Error
- Check backend `.env` and CORS settings
- Ensure frontend URL matches backend CORS settings

### Token Issues
- Clear localStorage and login again
- Check token expiration time
- Verify JWT_SECRET matches in backend

## 🎓 Learning Resources

- [Express.js Docs](https://expressjs.com/)
- [React Docs](https://react.dev/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [JWT Introduction](https://jwt.io/introduction)

## 📄 License

MIT License - Feel free to use this project for learning and development.

## 🎉 Enjoy!

Happy coding! If you have any questions or suggestions, feel free to reach out.
