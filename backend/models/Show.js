const mongoose = require('mongoose');

const showSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
    },
    description: {
      type: String,
      required: true,
    },
    genre: {
      type: String,
      required: true,
      enum: ['Comedy', 'Drama', 'Action', 'Thriller', 'Horror', 'Romance', 'Documentary', 'Other'],
    },
    language: {
      type: String,
      required: true,
      enum: ['English', 'Hindi', 'Tamil', 'Telugu', 'Marathi', 'Other'],
    },
    releaseDate: {
      type: Date,
      required: true,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 10,
    },
    thumbnail: {
      type: String,
      required: true,
    },
    poster: {
      type: String,
    },
    bannerImage: {
      type: String,
    },
    videoUrl: {
      type: String,
      required: true,
    },
    duration: {
      type: Number, // in minutes
      required: true,
    },
    cast: [String],
    director: String,
    totalReviews: {
      type: Number,
      default: 0,
    },
    reviews: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Review',
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Show', showSchema);
