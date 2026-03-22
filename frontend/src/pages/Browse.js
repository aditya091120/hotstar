import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { showAPI, watchlistAPI } from '../services/api';
import ShowCard from '../components/ShowCard';
import './Browse.css';

const Browse = ({ onShowClick }) => {
  const navigate = useNavigate();
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    genre: '',
    language: '',
    search: '',
  });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchShows();
  }, [filters, page]);

  const fetchShows = async () => {
    try {
      setLoading(true);
      const response = await showAPI.getAllShows({
        ...filters,
        page,
        limit: 12,
      });
      setShows(response.data.shows);
      setTotalPages(response.data.pages);
    } catch (error) {
      console.error('Error fetching shows:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
    setPage(1);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
  };

  const handleAddToWatchlist = async (showId) => {
    try {
      await watchlistAPI.addToWatchlist(showId);
      alert('Added to watchlist!');
    } catch (error) {
      console.error('Error:', error);
      alert('Please login to add to watchlist');
    }
  };

  const handleCardClick = (showId) => {
    navigate(`/show/${showId}`);
  };

  return (
    <div className="browse">
      <div className="filters-section">
        <h2>Browse Shows</h2>
        <form className="filters" onSubmit={handleSearch}>
          <input
            type="text"
            name="search"
            placeholder="Search shows..."
            value={filters.search}
            onChange={handleFilterChange}
          />
          <select
            name="genre"
            value={filters.genre}
            onChange={handleFilterChange}
          >
            <option value="">All Genres</option>
            <option value="Comedy">Comedy</option>
            <option value="Drama">Drama</option>
            <option value="Action">Action</option>
            <option value="Thriller">Thriller</option>
            <option value="Horror">Horror</option>
            <option value="Romance">Romance</option>
            <option value="Documentary">Documentary</option>
          </select>
          <select
            name="language"
            value={filters.language}
            onChange={handleFilterChange}
          >
            <option value="">All Languages</option>
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
            <option value="Tamil">Tamil</option>
            <option value="Telugu">Telugu</option>
            <option value="Marathi">Marathi</option>
          </select>
          <button type="submit">Search</button>
        </form>
      </div>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : shows.length > 0 ? (
        <>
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

          <div className="pagination">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              className="prev-btn"
            >
              Previous
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage(page + 1)}
              disabled={page === totalPages}
              className="next-btn"
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <p className="no-results">No shows found</p>
      )}
    </div>
  );
};

export default Browse;
