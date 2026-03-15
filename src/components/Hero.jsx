import React from 'react';
import illustrationWorking from '../assets/images/illustration-working.svg';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero__container">
        <div className="hero__content">
          <h1 className="hero__title">More than just shorter links</h1>
          <p className="hero__subtitle">
            Build your brand's recognition and get detailed insights on how your
            links are performing.
          </p>
          <a href="#shortener" className="btn btn--cta">Get Started</a>
        </div>
        <div className="hero__image">
          {/* Overflows visually to the right on desktop */}
          <img src={illustrationWorking} alt="Person working at desk" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
