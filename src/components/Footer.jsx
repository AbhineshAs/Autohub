import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import footerLogo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="footer-v2">
      <div className="footer-background-accent"></div>
      <div className="container footer-grid-container">
        {/* Column 1: Brand */}
        <div className="footer-col brand-col">
          <div className="footer-logo">
            <img src={footerLogo} alt="Auto Hub Logo" />
          </div>
          <div className="footer-tagline">
            <p>Need a winning digital strategy?</p>
            <p><strong>Contact us today!</strong></p>
          </div>
        </div>

        {/* Column 2: Services */}
        <div className="footer-col">
          <h4>Services</h4>
          <ul className="footer-links-list">
            <li><Link to="/ai-solutions">Artificial Intelligence</Link></li>
            <li><Link to="/what-we-do">Web Application</Link></li>
            <li><Link to="/what-we-do">Mobile Application</Link></li>
            <li><Link to="/what-we-do">IT Consulting & Support</Link></li>
            <li><Link to="/what-we-do">Data Science & Engineering</Link></li>
            <li><Link to="/what-we-do">Cyber Security</Link></li>
            <li><Link to="/what-we-do">Business Intelligence</Link></li>
          </ul>
        </div>

        {/* Column 3: Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul className="footer-links-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/who-we-are">Who we are</Link></li>
            <li><Link to="/customer-stories">Customer Stories</Link></li>
            <li><Link to="/blogs">Blogs</Link></li>
            <li><Link to="/careers">Career</Link></li>
            <li><Link to="/awards">Awards & Certifications</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Column 4: Get in Touch */}
        <div className="footer-col touch-col">
          <h4>Get in Touch</h4>
          <div className="location-list">
            <p>USA | UK | Australia | Canada | UAE | India</p>
          </div>
          <div className="contact-info">
            <a href="mailto:info@autohub.com" className="footer-email">autohubh@gmail.com</a>
            <p className="footer-phone">+971 56 412 4227 | +971 56 692 3057</p>
          </div>
          <div className="footer-socials">
            <a href="#" className="social-icon fb" aria-label="Facebook">
              <svg viewBox="0 0 320 512" width="16" height="16"><path fill="currentColor" d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" /></svg>
            </a>
            <a href="#" className="social-icon x" aria-label="X">
              <svg viewBox="0 0 512 512" width="16" height="16"><path fill="currentColor" d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" /></svg>
            </a>
            <a href="#" className="social-icon yt" aria-label="YouTube">
              <svg viewBox="0 0 576 512" width="16" height="16"><path fill="currentColor" d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.781 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" /></svg>
            </a>
            <a href="#" className="social-icon ln" aria-label="LinkedIn">
              <svg viewBox="0 0 448 512" width="16" height="16"><path fill="currentColor" d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" /></svg>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom-v2">
        <div className="container">
          <p>&copy; 2026 Auto Hub Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
