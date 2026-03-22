const express = require('express');
const router = express.Router();
const {
  addToWatchHistory,
  getWatchHistory,
  clearWatchHistory,
} = require('../controllers/watchHistoryController');
const auth = require('../middleware/auth');

// Protected routes
router.post('/add', auth, addToWatchHistory);
router.get('/', auth, getWatchHistory);
router.delete('/clear', auth, clearWatchHistory);

module.exports = router;
