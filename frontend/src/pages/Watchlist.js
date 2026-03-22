import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { watchlistAPI } from '../services/api';
import ShowCard from '../components/ShowCard';
import './Watchlist.css';

const Watchlist = ({ onShowClick }) => {
  const navigate = useNavigate();
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const fetchWatchlist = async () => {
    try {
      setLoading(true);
      const response = await watchlistAPI.getWatchlist();
      setWatchlist(response.data.watchlist);
    } catch (error) {
      console.error('Error fetching watchlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (showId) => {
    try {
      await watchlistAPI.removeFromWatchlist(showId);
      setWatchlist(watchlist.filter((show) => show._id !== showId));
    } catch (error) {
      console.error('Error removing from watchlist:', error);
    }
  };

  const handleCardClick = (showId) => {
    navigate(`/show/${showId}`);
  };

  return (
    <div className="watchlist">
      <div className="watchlist-header">
        <h1>My Watchlist</h1>
        <p>{watchlist.length} shows</p>
      </div>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : watchlist.length > 0 ? (
        <div className="watchlist-grid">
          {watchlist.map((show) => (
            <div key={show._id} className="watchlist-item">
              <ShowCard
                show={show}
                onCardClick={handleCardClick}
                onAddToWatchlist={() => {}}
              />
              <button
                className="remove-btn"
                onClick={() => handleRemove(show._id)}
              >
                ✕ Remove
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty">No shows in your watchlist yet</p>
      )}
    </div>
  );
};

export default Watchlist;
