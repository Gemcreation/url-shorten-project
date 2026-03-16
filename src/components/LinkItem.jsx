import React, { useState } from 'react';

const LinkItem = ({ original, shortened }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(shortened).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  };

  return (
    <div className="link-item">
      <div className="link-item__original">
        {original}
      </div>
      <div className="link-item__right">
        <span className="link-item__shortened">{shortened}</span>
        <button 
          className={`btn btn--square link-item__copy-btn ${isCopied ? 'btn--copied' : ''}`}
          onClick={handleCopy}
        >
          {isCopied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  );
};

export default LinkItem;
