import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { historyAPI } from '../services/api';
import './History.css';

const History = ({ onShowClick }) => {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const response = await historyAPI.getHistory();
      setHistory(response.data.watchHistory);
    } catch (error) {
      console.error('Error fetching history:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = async () => {
    if (window.confirm('Are you sure you want to clear your watch history?')) {
      try {
        await historyAPI.clearHistory();
        setHistory([]);
      } catch (error) {
        console.error('Error clearing history:', error);
      }
    }
  };

  return (
    <div className="history">
      <div className="history-header">
        <h1>Watch History</h1>
        {history.length > 0 && (
          <button className="clear-btn" onClick={handleClearHistory}>
            Clear History
          </button>
        )}
      </div>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : history.length > 0 ? (
        <div className="history-list">
          {history.map((item) => (
            <div
              key={item.show._id}
              className="history-item"
              onClick={() => navigate(`/show/${item.show._id}`)}
            >
              <img src={item.show.thumbnail} alt={item.show.title} />
              <div className="history-info">
                <h3>{item.show.title}</h3>
                <p className="genre">{item.show.genre}</p>
                <p className="watched-at">
                  Watched: {new Date(item.watchedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty">No watch history yet</p>
      )}
    </div>
  );
};

export default History;
