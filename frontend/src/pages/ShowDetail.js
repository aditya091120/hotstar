import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { showAPI, historyAPI, reviewAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import VideoPlayer from '../components/VideoPlayer';
import './ShowDetail.css';

const ShowDetail = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [show, setShow] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [loading, setLoading] = useState(true);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);

  useEffect(() => {
    fetchShowDetail();
    fetchReviews();
  }, [id]);

  const fetchShowDetail = async () => {
    try {
      const response = await showAPI.getShowById(id);
      setShow(response.data.show);
      if (isAuthenticated) {
        await historyAPI.addToHistory(id);
      }
    } catch (error) {
      console.error('Error fetching show:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await reviewAPI.getReviews(id);
      setReviews(response.data.reviews);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    try {
      await reviewAPI.addReview({
        showId: id,
        ...newReview,
      });
      setNewReview({ rating: 5, comment: '' });
      fetchReviews();
      alert('Review submitted!');
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('Please login to submit a review');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  if (!show) return <div className="error">Show not found</div>;

  return (
    <>
      {isPlayerOpen && (
        <VideoPlayer show={show} onClose={() => setIsPlayerOpen(false)} />
      )}
      <div className="show-detail">
        <div className="banner" style={{ backgroundImage: `url(${show.bannerImage})` }}>
          <div className="banner-overlay">
            <div className="banner-content">
              <h1>{show.title}</h1>
              <p>{show.description}</p>
              <div className="show-meta">
                <span>⭐ Rating: {show.rating.toFixed(1)}/10</span>
                <span>🎬 Director: {show.director}</span>
                <span>🎭 Genre: {show.genre}</span>
                <span>🌐 Language: {show.language}</span>
                <span>⏱️ Duration: {show.duration} mins</span>
              </div>
              <button 
                className="play-button"
                onClick={() => setIsPlayerOpen(true)}
              >
                ▶ Play Now
              </button>
            </div>
          </div>
        </div>

        <div className="details-container">
          <div className="cast-section">
            <h3>Cast</h3>
            <div className="cast-list">
              {show.cast?.map((actor, index) => (
                <span key={index} className="cast-item">
                  {actor}
                </span>
              ))}
            </div>
          </div>

          <div className="reviews-section">
            <h3>Reviews ({show.totalReviews})</h3>

            {isAuthenticated && (
              <form className="review-form" onSubmit={handleSubmitReview}>
                <div className="form-group">
                  <label>Rating:</label>
                  <select
                    value={newReview.rating}
                    onChange={(e) =>
                      setNewReview({ ...newReview, rating: parseInt(e.target.value) })
                    }
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {num} ⭐
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Comment:</label>
                  <textarea
                    value={newReview.comment}
                    onChange={(e) =>
                      setNewReview({ ...newReview, comment: e.target.value })
                    }
                    placeholder="Write your review..."
                    required
                  />
                </div>
                <button type="submit" className="submit-btn">
                  Submit Review
                </button>
              </form>
            )}

            <div className="reviews-list">
              {reviews.map((review) => (
                <div key={review._id} className="review-item">
                  <div className="review-header">
                    <strong>{review.user.name}</strong>
                    <span className="rating">{'⭐'.repeat(review.rating)}</span>
                  </div>
                  <p>{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShowDetail;
