import React from 'react';
import './ShowCard.css';

const ShowCard = ({ show, onCardClick, onAddToWatchlist }) => {
  return (
    <div className="show-card">
      <div className="show-thumbnail" onClick={() => onCardClick(show._id)}>
        <img src={show.poster || show.thumbnail} alt={show.title} />
        <div className="overlay">
          <button className="play-btn">▶ Watch</button>
        </div>
      </div>
      <div className="show-info">
        <h3>{show.title}</h3>
        <p className="genre">{show.genre}</p>
        <div className="footer">
          <span className="rating">⭐ {show.rating.toFixed(1)}</span>
          <button
            className="watchlist-btn"
            onClick={() => onAddToWatchlist(show._id)}
          >
            ➕ Watchlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShowCard;
