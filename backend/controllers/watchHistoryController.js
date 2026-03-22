const User = require('../models/User');

// Add to Watch History
exports.addToWatchHistory = async (req, res) => {
  try {
    const { showId } = req.body;

    const user = await User.findById(req.userId);
    
    // Remove if exists, then add (to keep latest at the beginning)
    user.watchHistory = user.watchHistory.filter(
      (h) => h.show.toString() !== showId
    );
    
    user.watchHistory.unshift({
      show: showId,
      watchedAt: new Date(),
    });

    // Keep only last 20 entries
    if (user.watchHistory.length > 20) {
      user.watchHistory = user.watchHistory.slice(0, 20);
    }

    await user.save();

    res.status(200).json({ success: true, message: 'Added to watch history' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Watch History
exports.getWatchHistory = async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('watchHistory.show');

    res.status(200).json({ success: true, watchHistory: user.watchHistory });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Clear Watch History
exports.clearWatchHistory = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    user.watchHistory = [];
    await user.save();

    res.status(200).json({ success: true, message: 'Watch history cleared' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
