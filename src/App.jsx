import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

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
      <Hero />
    </div>
  );
}

export default App;
