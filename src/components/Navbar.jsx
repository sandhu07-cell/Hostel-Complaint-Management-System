import React, { useState } from 'react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.setAttribute(
      'data-theme',
      darkMode ? 'light' : 'dark'
    );
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <nav className="navbar">
        <div className="container nav-container">

          <a href="#home" className="brand-logo" onClick={closeMenu}>
            <div className="brand-logo-icon">
              <i className="fa-solid fa-building-user"></i>
            </div>
            <span>HostelHub</span>
          </a>

          <button
            className="mobile-nav-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            <i className="fa-solid fa-bars"></i>
          </button>

          <ul className={`nav-menu ${menuOpen ? 'show-menu' : ''}`}>
            <li><a href="#home" className="nav-link" onClick={closeMenu}>Home</a></li>
            <li><a href="#categories" className="nav-link" onClick={closeMenu}>Categories</a></li>
            <li><a href="#submit-complaint" className="nav-link" onClick={closeMenu}>Lodge Complaint</a></li>
            <li><a href="#track-status" className="nav-link" onClick={closeMenu}>Track Ticket</a></li>
            <li><a href="#student-dashboard" className="nav-link" onClick={closeMenu}>Student Portal</a></li>
            <li><a href="#admin-dashboard" className="nav-link" onClick={closeMenu}>Admin Portal</a></li>
            <li><a href="#login" className="nav-link" onClick={closeMenu}>Sign In</a></li>
            <li><a href="#signup" className="nav-link" onClick={closeMenu}>Sign Up</a></li>
          </ul>

          <div className="nav-controls">
            <button
              className="theme-moon-btn"
              onClick={toggleTheme}
              title="Toggle Light/Dark Theme"
            >
              <i className={`fa-solid ${darkMode ? 'fa-moon' : 'fa-sun'}`}></i>
            </button>
          </div>

        </div>
      </nav>
    </header>
  );
}

export default Navbar;