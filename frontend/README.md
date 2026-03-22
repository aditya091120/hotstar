# Hotstar Frontend - React UI

## Quick Start

```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:3000`

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.js       # Navigation bar
│   └── ShowCard.js     # Show grid card
├── pages/              # Full page components
│   ├── Home.js         # Homepage
│   ├── Browse.js       # Browse/Search shows
│   ├── ShowDetail.js   # Show details & player
│   ├── Login.js        # Login page
│   ├── Register.js     # Registration page
│   ├── Watchlist.js    # Saved shows
│   ├── History.js      # Watched shows
│   └── Admin.js        # Admin dashboard
├── context/
│   └── AuthContext.js  # Authentication state
├── services/
│   └── api.js          # API client & calls
├── App.js              # Main app router
└── index.js            # React entry point
```

## Key Components

### AuthContext
Manages user authentication state globally
- `user` - Current user object
- `token` - JWT token
- `isAuthenticated` - Auth status
- `isAdmin` - Admin status
- `login()`, `register()`, `logout()` - Auth methods

### API Service
Centralized API calls with axios
- Auto-adds auth token to requests
- Error handling
- Endpoint grouping by feature

### Pages

- **Home** - Displays popular shows
- **Browse** - Search and filter shows
- **ShowDetail** - Full show info, video player, reviews
- **Watchlist** - Saved shows
- **History** - Recently watched
- **Admin** - User and show management

## Routing

```
/                  - Home
/browse            - Browse shows
/show/:id          - Show details
/login             - Login
/register          - Registration
/watchlist         - My watchlist (protected)
/history           - Watch history (protected)
/admin             - Admin dashboard (admin only)
```

## Styling

- Dark theme (Hotstar-inspired)
- CSS modules for component styles
- Responsive grid layout
- Hover effects and transitions
- Mobile-friendly design

## Environment

Create `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Development

- Hot reload on file changes
- React DevTools for debugging
- Browser Network tab for API calls
- Console logs for troubleshooting
