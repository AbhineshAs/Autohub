import React from 'react';
import './Preloader.css';
import logo from '../assets/logo.png';

const Preloader = ({ isExit, progress }) => {
  return (
    <div className={`preloader-wrapper ${isExit ? 'preloader-exit' : ''}`}>
      <div className="preloader-content">
        <div className="logo-pulse-container">
          <img src={logo} alt="Auto Hub Loading..." className="preloader-logo" />
          <div className="logo-glow"></div>
        </div>
        <div className="loading-bar-container">
          <div className="loading-bar-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="loading-percentage">{progress}%</div>
      </div>
    </div>
  );
};

export default Preloader;
