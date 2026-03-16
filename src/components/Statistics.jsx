import React from 'react';
import StatisticCard from './StatisticCard';
import brandRecognitionIcon from '../assets/images/icon-brand-recognition.svg';
import detailedRecordsIcon from '../assets/images/icon-detailed-records.svg';
import fullyCustomizableIcon from '../assets/images/icon-fully-customizable.svg';

const Statistics = () => {
  const stats = [
    {
      icon: brandRecognitionIcon,
      title: 'Brand Recognition',
      description: "Boost your brand recognition with each click. Generic links don't mean a thing. Branded links help instil confidence in your content."
    },
    {
      icon: detailedRecordsIcon,
      title: 'Detailed Records',
      description: "Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions."
    },
    {
      icon: fullyCustomizableIcon,
      title: 'Fully Customizable',
      description: "Improve brand awareness and content discoverability through customizable links, supercharging audience engagement."
    }
  ];

  return (
    <section className="statistics">
      <div className="container">
        <div className="statistics__header text-center">
          <h2>Advanced Statistics</h2>
          <p>
            Track how your links are performing across the web with our 
            advanced statistics dashboard.
          </p>
        </div>
        <div className="statistics__cards">
          {stats.map((stat, index) => (
            <StatisticCard 
              key={index}
              index={index}
              icon={stat.icon}
              title={stat.title}
              description={stat.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
