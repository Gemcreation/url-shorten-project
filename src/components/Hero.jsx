import React from 'react';
import heroImage from '../assets/images/illustration-working.svg';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero__container">
        <div className="hero__content">
          <h1>More than just shorter links</h1>
          <p>
            Build your brand’s recognition and get detailed insights on how your 
            links are performing.
          </p>
          <button className="btn btn--pill btn--large">Get Started</button>
        </div>
        <div className="hero__image">
          <img src={heroImage} alt="Illustration Working" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
