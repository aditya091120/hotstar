const Show = require('../models/Show');

// Get All Shows
exports.getAllShows = async (req, res) => {
  try {
    const { genre, language, search, page = 1, limit = 10 } = req.query;

    let query = { isActive: true };

    if (genre) query.genre = genre;
    if (language) query.language = language;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;

    const shows = await Show.find(query)
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Show.countDocuments(query);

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

// Get Show Details
exports.getShowById = async (req, res) => {
  try {
    const show = await Show.findById(req.params.id).populate('reviews');

    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }

    res.status(200).json({ success: true, show });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create Show (Admin only)
exports.createShow = async (req, res) => {
  try {
    const { title, description, genre, language, releaseDate, thumbnail, bannerImage, videoUrl, duration, cast, director } = req.body;

    const show = new Show({
      title,
      description,
      genre,
      language,
      releaseDate,
      thumbnail,
      bannerImage,
      videoUrl,
      duration,
      cast,
      director,
    });

    await show.save();

    res.status(201).json({ success: true, show });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Show (Admin only)
exports.updateShow = async (req, res) => {
  try {
    let show = await Show.findById(req.params.id);

    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }

    show = await Show.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, show });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Show (Admin only)
exports.deleteShow = async (req, res) => {
  try {
    const show = await Show.findByIdAndDelete(req.params.id);

    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }

    res.status(200).json({ success: true, message: 'Show deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
