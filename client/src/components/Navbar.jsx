import React from 'react';
import './Navbar.css';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAppContext();

  const handleLogin = () => {
    navigate('/login');
  };

  const handleLogout = () => {
    logout(); // clears user from context
    navigate('/'); // optional: redirect to home on logout
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="navbar-title" onClick={() => navigate('/')}>Cuisine Quest</h1>
      </div>
      <div className="navbar-right">
        <button className="btn discover-btn" onClick={() => navigate('/discover')}>
          Discover
        </button>

        {user ? (
          <>
            <span className="navbar-user">Welcome, {user.username || user.name}</span>
            <button className="btn logout-btn" onClick={handleLogout}>
              Logout
            </button>
            <button className='btn post-btn' onClick={()=>navigate('/postRecipe')}>
              Post your recipe
            </button>
          </>
        ) : (
          <>
            <button className="btn login-btn" onClick={handleLogin}>
              Login
            </button>
            <button className="btn register-btn" onClick={() => navigate('/register')}>
              Register
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;