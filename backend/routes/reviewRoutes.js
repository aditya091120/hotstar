const express = require('express');
const router = express.Router();
const {
  addReview,
  getReviews,
  deleteReview,
} = require('../controllers/reviewController');
const auth = require('../middleware/auth');

// Public routes
router.get('/:showId', getReviews);

// Protected routes
router.post('/add', auth, addReview);
router.delete('/:id', auth, deleteReview);

module.exports = router;
