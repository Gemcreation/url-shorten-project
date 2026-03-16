import React from 'react';
import facebookIcon from '../assets/images/icon-facebook.svg';
import twitterIcon from '../assets/images/icon-twitter.svg';
import pinterestIcon from '../assets/images/icon-pinterest.svg';
import instagramIcon from '../assets/images/icon-instagram.svg';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__container">
        <div className="footer__logo">Shortly</div>
        
        <div className="footer__links-container">
          <div className="footer__group">
            <h4>Features</h4>
            <ul>
              <li><a href="#!">Link Shortening</a></li>
              <li><a href="#!">Branded Links</a></li>
              <li><a href="#!">Analytics</a></li>
            </ul>
          </div>
          
          <div className="footer__group">
            <h4>Resources</h4>
            <ul>
              <li><a href="#!">Blog</a></li>
              <li><a href="#!">Developers</a></li>
              <li><a href="#!">Support</a></li>
            </ul>
          </div>
          
          <div className="footer__group">
            <h4>Company</h4>
            <ul>
              <li><a href="#!">About</a></li>
              <li><a href="#!">Our Team</a></li>
              <li><a href="#!">Careers</a></li>
              <li><a href="#!">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__socials">
          <a href="#!"><img src={facebookIcon} alt="Facebook" /></a>
          <a href="#!"><img src={twitterIcon} alt="Twitter" /></a>
          <a href="#!"><img src={pinterestIcon} alt="Pinterest" /></a>
          <a href="#!"><img src={instagramIcon} alt="Instagram" /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
