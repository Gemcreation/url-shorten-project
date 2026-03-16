import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UrlShortener from './components/UrlShortener';
import LinkItem from './components/LinkItem';
import Statistics from './components/Statistics';
import Boost from './components/Boost';
import Footer from './components/Footer';

function App() {
  const [links, setLinks] = useState(() => {
    const savedLinks = localStorage.getItem('shortly-links');
    return savedLinks ? JSON.parse(savedLinks) : [];
  });

  useEffect(() => {
    localStorage.setItem('shortly-links', JSON.stringify(links));
  }, [links]);

  const handleShortenSuccess = (newLink) => {
    setLinks((prevLinks) => [newLink, ...prevLinks]);
  };

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <div className="bg-light">
          <div className="container">
            <UrlShortener onShortenSuccess={handleShortenSuccess} />
            <div className="shortener__results">
              {links.map((link) => (
                <LinkItem 
                  key={link.id} 
                  original={link.original} 
                  shortened={link.shortened} 
                />
              ))}
            </div>
          </div>
          <Statistics />
        </div>
        <Boost />
      </main>
      <Footer />
    </div>
  );
}

export default App;
