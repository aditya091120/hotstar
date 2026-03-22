const User = require('../models/User');
const Show = require('../models/Show');

// Add to Watchlist
exports.addToWatchlist = async (req, res) => {
  try {
    const { showId } = req.body;

    const show = await Show.findById(showId);
    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }

    const user = await User.findById(req.userId);
    if (user.watchlist.includes(showId)) {
      return res.status(400).json({ message: 'Show already in watchlist' });
    }

    user.watchlist.push(showId);
    await user.save();

    res.status(200).json({ success: true, message: 'Added to watchlist', watchlist: user.watchlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove from Watchlist
exports.removeFromWatchlist = async (req, res) => {
  try {
    const { showId } = req.body;

    const user = await User.findById(req.userId);
    user.watchlist = user.watchlist.filter((id) => id.toString() !== showId);
    await user.save();

    res.status(200).json({ success: true, message: 'Removed from watchlist', watchlist: user.watchlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Watchlist
exports.getWatchlist = async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('watchlist');

    res.status(200).json({ success: true, watchlist: user.watchlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
