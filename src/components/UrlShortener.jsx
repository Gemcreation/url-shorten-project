import React, { useState } from 'react';

const UrlShortener = ({ onShortenSuccess }) => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!url.trim()) {
      setError(true);
      return;
    }

    setError(false);
    setIsLoading(true);

    try {
      const response = await fetch(`https://cleanuri.com/api/v1/shorten`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `url=${encodeURIComponent(url)}`,
      });

      const data = await response.json();

      if (data.result_url) {
        onShortenSuccess({
          original: url,
          shortened: data.result_url,
          id: Date.now(),
        });
        setUrl('');
      } else {
        setError(true);
      }
    } catch (err) {
      console.error('Error shortening URL:', err);
      setError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="shortener">
      <div className="container">
        <form className="shortener__form-container" onSubmit={handleSubmit}>
          <div className="shortener__input-group">
            <input 
              type="text" 
              className={`shortener__input ${error ? 'shortener__input--error' : ''}`}
              placeholder="Shorten a link here..."
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError(false);
              }}
            />
            {error && <span className="shortener__error-msg">Please add a link</span>}
          </div>
          <button 
            type="submit" 
            className="btn btn--square shortener__button"
            disabled={isLoading}
          >
            {isLoading ? 'Loading...' : 'Shorten It!'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default UrlShortener;
