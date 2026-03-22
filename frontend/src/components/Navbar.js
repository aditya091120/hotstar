import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo" onClick={() => navigate('/')}>
          🎬 HOTSTAR
        </div>

        <ul className="nav-menu">
          <li>
            <button onClick={() => navigate('/browse')}>Browse</button>
          </li>
          {isAuthenticated && (
            <>
              <li>
                <button onClick={() => navigate('/watchlist')}>Watchlist</button>
              </li>
              <li>
                <button onClick={() => navigate('/history')}>History</button>
              </li>
              {user?.isAdmin && (
                <li>
                  <button onClick={() => navigate('/admin')}>Admin</button>
                </li>
              )}
            </>
          )}
        </ul>

        <div className="nav-auth">
          {isAuthenticated ? (
            <>
              <span className="user-name">{user?.name}</span>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                className="login-btn"
                onClick={() => navigate('/login')}
              >
                Login
              </button>
              <button
                className="register-btn"
                onClick={() => navigate('/register')}
              >
                Register
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
