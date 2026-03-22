const Review = require('../models/Review');
const Show = require('../models/Show');

// Add Review
exports.addReview = async (req, res) => {
  try {
    const { showId, rating, comment } = req.body;

    if (!rating || !comment) {
      return res.status(400).json({ message: 'Please provide rating and comment' });
    }

    const show = await Show.findById(showId);
    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }

    let review = await Review.findOne({ user: req.userId, show: showId });

    if (review) {
      review.rating = rating;
      review.comment = comment;
      await review.save();
    } else {
      review = new Review({
        user: req.userId,
        show: showId,
        rating,
        comment,
      });
      await review.save();
      show.reviews.push(review._id);
      show.totalReviews += 1;
    }

    // Update show rating
    const reviews = await Review.find({ show: showId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    show.rating = avgRating;

    await show.save();

    res.status(201).json({ success: true, review, avgRating });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Reviews for Show
exports.getReviews = async (req, res) => {
  try {
    const { showId } = req.params;

    const reviews = await Review.find({ show: showId })
      .populate('user', 'name email')
      .sort('-createdAt');

    res.status(200).json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Review
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    if (review.user.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this review' });
    }

    await Review.findByIdAndDelete(req.params.id);

    const show = await Show.findById(review.show);
    show.reviews = show.reviews.filter((id) => id.toString() !== req.params.id);
    show.totalReviews -= 1;

    if (show.totalReviews > 0) {
      const reviews = await Review.find({ show: review.show });
      const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
      show.rating = avgRating;
    } else {
      show.rating = 0;
    }

    await show.save();

    res.status(200).json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
