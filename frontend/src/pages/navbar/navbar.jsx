import React from 'react';
import './navbar.css';
import logoImg from '../../assets/logo.png';

const Navbar = ({ isLoggedIn, activePage, onNavigate, onLogout }) => {
  return (
    <nav className="navbar">
      <div 
        className="navbar-logo" 
        onClick={() => onNavigate(isLoggedIn ? 'homeLog' : 'homeNelog')}
      >
        <span className="logo-vlog">Vlog</span>
        <img src={logoImg} className="navbar-logo-img" />
      </div>

      <div className="navbar-links">
        <button
          className={`nav-item ${activePage === 'search' ? 'active' : ''}`}
          onClick={() => onNavigate('search')}
        >
          Search
        </button>

        {!isLoggedIn ? (
          <>
            <button
              className={`nav-item ${activePage === 'login' ? 'active' : ''}`}
              onClick={() => onNavigate('login')}
            >
              Login
            </button>
            <button
              className={`nav-item ${activePage === 'register' ? 'active' : ''}`}
              onClick={() => onNavigate('register')}
            >
              Register
            </button>
          </>
        ) : (
          <>
            <button
              className={`nav-item ${activePage === 'profile' ? 'active' : ''}`}
              onClick={() => onNavigate('profile')}
            >
              Profil
            </button>
            <button
              className="nav-item"
              onClick={onLogout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;