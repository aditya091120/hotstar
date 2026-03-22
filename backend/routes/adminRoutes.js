const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllUsers,
  getAllShowsAdmin,
  deleteUser,
  toggleAdminStatus,
} = require('../controllers/adminController');
const auth = require('../middleware/auth');

// Protected routes (Admin only)
router.get('/stats', auth, getDashboardStats);
router.get('/users', auth, getAllUsers);
router.get('/shows', auth, getAllShowsAdmin);
router.delete('/users/:id', auth, deleteUser);
router.patch('/users/:id/admin', auth, toggleAdminStatus);

module.exports = router;
