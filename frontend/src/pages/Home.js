import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { showAPI, watchlistAPI } from '../services/api';
import ShowCard from '../components/ShowCard';
import './Home.css';

const Home = ({ onShowClick }) => {
  const navigate = useNavigate();
  const [allShows, setAllShows] = useState([]);
  const [dramaShows, setDramaShows] = useState([]);
  const [comedyShows, setComedyShows] = useState([]);
  const [actionShows, setActionShows] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAllShows();
  }, []);

  const fetchAllShows = async () => {
    try {
      setLoading(true);
      const response = await showAPI.getAllShows({ limit: 100 });
      const shows = response.data.shows;
      setAllShows(shows);
      
      // Filter shows by genre
      setDramaShows(shows.filter(s => s.genre === 'Drama').slice(0, 8));
      setComedyShows(shows.filter(s => s.genre === 'Comedy').slice(0, 8));
      setActionShows(shows.filter(s => s.genre === 'Action' || s.genre === 'Thriller').slice(0, 8));
    } catch (error) {
      console.error('Error fetching shows:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToWatchlist = async (showId) => {
    try {
      await watchlistAPI.addToWatchlist(showId);
      alert('Added to watchlist!');
    } catch (error) {
      console.error('Error adding to watchlist:', error);
      alert('Please login to add to watchlist');
    }
  };

  const handleCardClick = (showId) => {
    navigate(`/show/${showId}`);
  };

  const renderShowSection = (title, shows) => (
    <div className="shows-section">
      <h2>{title}</h2>
      {shows.length > 0 ? (
        <div className="shows-grid">
          {shows.map((show) => (
            <ShowCard
              key={show._id}
              show={show}
              onCardClick={handleCardClick}
              onAddToWatchlist={handleAddToWatchlist}
            />
          ))}
        </div>
      ) : (
        <p>No shows available</p>
      )}
    </div>
  );

  return (
    <div className="home">
      <div className="hero">
        <div className="hero-content">
          <h1>Welcome to Hotstar</h1>
          <p>Stream your favorite shows and movies in stunning quality</p>
        </div>
      </div>

      {loading ? (
        <div className="shows-section">
          <p>Loading content...</p>
        </div>
      ) : (
        <>
          {renderShowSection('All Shows', allShows)}
          {renderShowSection('Drama Series', dramaShows)}
          {renderShowSection('Comedy Specials', comedyShows)}
          {renderShowSection('Action & Thriller', actionShows)}
        </>
      )}
    </div>
  );
};

export default Home;
