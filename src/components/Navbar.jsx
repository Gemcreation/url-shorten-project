import React, { useState } from 'react';
import logo from '../assets/images/logo.svg';
import MobileMenu from './MobileMenu';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar container">
      <div className="navbar__left">
        <div className="navbar__logo">
          <img src={logo} alt="Shortly" />
        </div>
        <ul className="navbar__links">
          <li><a href="#features">Features</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#resources">Resources</a></li>
        </ul>
      </div>

      <div className="navbar__right">
        <a href="#login" className="login-link">Login</a>
        <button className="btn btn--pill">Sign Up</button>
      </div>

      {/* Hamburger Menu Icon */}
      <div className="navbar__hamburger" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Mobile Menu Dropdown */}
      <MobileMenu isOpen={isMenuOpen} />
    </nav>
  );
};

export default Navbar;
