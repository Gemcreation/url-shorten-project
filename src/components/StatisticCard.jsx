import React from 'react';

const StatisticCard = ({ icon, title, description, index }) => {
  return (
    <div className={`stat-card stat-card--offset-${index}`}>
      <div className="stat-card__icon">
        <img src={icon} alt={title} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default StatisticCard;
