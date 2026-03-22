const express = require('express');
const router = express.Router();
const {
  addToWatchlist,
  removeFromWatchlist,
  getWatchlist,
} = require('../controllers/watchlistController');
const auth = require('../middleware/auth');

// Protected routes
router.post('/add', auth, addToWatchlist);
router.post('/remove', auth, removeFromWatchlist);
router.get('/', auth, getWatchlist);

module.exports = router;
