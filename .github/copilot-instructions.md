# Hotstar Full-Stack Streaming Platform

## Project Overview

This is a complete full-stack online streaming platform (similar to Hotstar) built with:
- **Backend:** Node.js + Express + MongoDB
- **Frontend:** React
- **Features:** Auth, Browse Shows, Video Playback, Watchlist, Reviews, Admin Dashboard

## Development Workflow

When working on this project:

1. **Backend Development:** Changes to `backend/` folder require restarting the server with `npm run dev`
2. **Frontend Development:** React auto-reloads on changes
3. **Database:** Ensure MongoDB is running locally or connected via Atlas
4. **Environment:** Update `.env` files in both backend and frontend before running

## Key Commands

### Backend
- `npm install` - Install dependencies
- `npm start` - Run production server
- `npm run dev` - Run with nodemon (hot reload)

### Frontend
- `npm install` - Install dependencies
- `npm start` - Run development server (auto reload)
- `npm build` - Build for production

## API Server
- Runs on `http://localhost:5000`
- All API endpoints start with `/api/`

## Frontend Server
- Runs on `http://localhost:3000`
- Connected to backend API automatically

## Important Notes

1. MongoDB must be running before starting the backend
2. Backend must be running before frontend can fetch data
3. Default port: 5000 (backend), 3000 (frontend)
4. JWT tokens expire after 7 days
5. Only admins can access `/admin` routes

## Features Implementation Status
- ✅ User Authentication (Register/Login)
- ✅ Browse Shows with Filters
- ✅ Show Details with Reviews
- ✅ Watchlist Management
- ✅ Watch History Tracking
- ✅ Rating & Reviews System
- ✅ Admin Dashboard
- ✅ Responsive UI
