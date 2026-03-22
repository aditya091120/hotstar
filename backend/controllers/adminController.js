const User = require('../models/User');
const Show = require('../models/Show');
const Review = require('../models/Review');

// Get Dashboard Stats
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalShows = await Show.countDocuments();
    const totalReviews = await Review.countDocuments();

    const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5);
    const recentShows = await Show.find().sort({ createdAt: -1 }).limit(5);

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalShows,
        totalReviews,
      },
      recentUsers,
      recentShows,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Users
exports.getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const users = await User.find()
      .limit(parseInt(limit))
      .skip(skip)
      .select('-password');

    const total = await User.countDocuments();

    res.status(200).json({
      success: true,
      users,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Shows (Admin)
exports.getAllShowsAdmin = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const shows = await Show.find()
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Show.countDocuments();

    res.status(200).json({
      success: true,
      shows,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete User
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Toggle User Admin Status
exports.toggleAdminStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.isAdmin = !user.isAdmin;
    await user.save();

    res.status(200).json({ success: true, message: 'Admin status updated', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
