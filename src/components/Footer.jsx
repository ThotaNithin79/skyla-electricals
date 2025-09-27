// src/components/Footer.jsx
import React, { useState, useEffect } from 'react';
import './Footer.css';

// Import professional icons for contact and social media
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import { FaArrowUp } from 'react-icons/fa'; // Icon for the Back to Top button

function Footer() {
  // State to manage the visibility of the scroll-to-top button
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Smoothly scroll to the top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    // Cleanup function to remove the event listener
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1: Brand Info */}
        <div className="footer-col">
          <h3 className="footer-logo">SKYLA ELECTRICALS</h3>
          <p className="footer-about">
            Your trusted partner for safe and reliable electrical and interior solutions in Telangana since 2019.
          </p>
        </div>
        
        {/* Column 2: Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul>
            <li><a href="tel:+910000000000"><FaPhoneAlt className="footer-icon" /> +91 (000) 000-0000</a></li>
            <li><a href="mailto:contact@skylaelectricals.com"><FaEnvelope className="footer-icon" /> contact@skylaelectricals.com</a></li>
            <li><span><FaMapMarkerAlt className="footer-icon" /> Ameenpur, Sangareddy</span></li>
          </ul>
        </div>

        {/* Column 4: Social Media */}
        <div className="footer-col">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#" aria-label="Facebook"><FaFacebook /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Skyla Electricals And Interior. All Rights Reserved.</p>
      </div>
      
      {/* Back to Top Button */}
      {isVisible && (
        <button onClick={scrollToTop} className="scroll-to-top">
          <FaArrowUp />
        </button>
      )}
    </footer>
  );
}

export default Footer;