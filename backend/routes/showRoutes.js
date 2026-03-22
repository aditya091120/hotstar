const express = require('express');
const router = express.Router();
const {
  getAllShows,
  getShowById,
  createShow,
  updateShow,
  deleteShow,
} = require('../controllers/showController');
const auth = require('../middleware/auth');

// Public routes
router.get('/', getAllShows);
router.get('/:id', getShowById);

// Protected routes (Admin only)
router.post('/', auth, createShow);
router.put('/:id', auth, updateShow);
router.delete('/:id', auth, deleteShow);

module.exports = router;
