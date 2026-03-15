import React, { useState } from 'react';
import logo from '../assets/images/logo.svg';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="navbar container">
      <div className="navbar__logo">
        <img src={logo} alt="Shortly Logo" />
      </div>

      {/* Desktop Menu */}
      <div className="navbar__menu navbar__menu--desktop">
        <ul className="navbar__links">
          <li><a href="#features">Features</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#resources">Resources</a></li>
        </ul>
        <div className="navbar__auth">
          <a href="#login" className="login-link">Login</a>
          <a href="#signup" className="btn btn--pill">Sign Up</a>
        </div>
      </div>

      {/* Mobile Toggle Button */}
      <button 
        className={`navbar__toggle ${mobileMenuOpen ? 'open' : ''}`} 
        onClick={toggleMenu}
        aria-label="Toggle Navigation"
      >
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </button>

      {/* Mobile Dropdown Menu */}
      <div className={`navbar__dropdown ${mobileMenuOpen ? 'active' : ''}`}>
        <ul className="navbar__links">
          <li><a href="#features" onClick={toggleMenu}>Features</a></li>
          <li><a href="#pricing" onClick={toggleMenu}>Pricing</a></li>
          <li><a href="#resources" onClick={toggleMenu}>Resources</a></li>
        </ul>
        <div className="divider"></div>
        <div className="navbar__auth">
          <a href="#login" className="login-link" onClick={toggleMenu}>Login</a>
          <a href="#signup" className="btn btn--pill btn--full" onClick={toggleMenu}>Sign Up</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
