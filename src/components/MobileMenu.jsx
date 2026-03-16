import React from 'react';

const MobileMenu = ({ isOpen }) => {
  return (
    <div className={`mobile-menu ${isOpen ? 'mobile-menu--active' : ''}`}>
      <ul className="mobile-menu__links">
        <li><a href="#!">Features</a></li>
        <li><a href="#!">Pricing</a></li>
        <li><a href="#!">Resources</a></li>
      </ul>
      <div className="mobile-menu__divider"></div>
      <div className="mobile-menu__auth">
        <a href="#!" className="login-link">Login</a>
        <button className="btn btn--pill btn--full">Sign Up</button>
      </div>
    </div>
  );
};

export default MobileMenu;
