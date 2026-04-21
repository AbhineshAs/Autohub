import React from 'react';
import './TopMarquee.css';

const TopMarquee = () => {
  const items = [
    'AI SOLUTIONS',
    'ENTERPRISE MODERNIZATION',
    'DIGITAL STRATEGY',
    'MOBILITY SOLUTIONS',
    'CLOUD ARCHITECTURE',
    'SYSTEM INTEGRATION'
  ];

  // Repeat items to ensure seamless scroll
  const repeatedItems = [...items, ...items, ...items, ...items];

  return (
    <div className="top-marquee-container">
      <div className="top-marquee-track">
        {repeatedItems.map((item, index) => (
          <div key={index} className="top-marquee-item">
            <span className="marquee-accent">{item.split(' ')[0]}</span>
            <span className="marquee-base">{item.split(' ').slice(1).join(' ')}</span>
            <span className="marquee-divider">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopMarquee;
