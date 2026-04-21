import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import './BackToTop.css';

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Show/Hide button
      const scrolled = window.scrollY;
      setIsVisible(scrolled > 300);

      // Calculate progress
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolledPercentage = (scrolled / height) * 100;
      setScrollProgress(scrolledPercentage);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div 
      className={`back-to-top ${isVisible ? 'visible' : ''}`} 
      onClick={scrollToTop}
      aria-label="Back to Top"
    >
      <svg className="progress-circle" width="50" height="50" viewBox="0 0 50 50">
        <circle
          className="progress-circle-bg"
          cx="25"
          cy="25"
          r="22"
          fill="none"
          stroke="rgba(0,0,0,0.1)"
          strokeWidth="3"
        />
        <circle
          className="progress-circle-fg"
          cx="25"
          cy="25"
          r="22"
          fill="none"
          stroke="var(--secondary)"
          strokeWidth="3"
          strokeDasharray="138"
          strokeDashoffset={138 - (138 * scrollProgress) / 100}
          strokeLinecap="round"
        />
      </svg>
      <div className="arrow-icon">
        <ArrowUp size={20} />
      </div>
    </div>
  );
};

export default BackToTop;
