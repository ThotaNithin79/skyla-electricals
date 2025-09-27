// src/components/Hero.jsx
// NO CHANGES NEEDED - The structure is perfect.

import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-background"></div>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">
          Professional Electrical & Interior Solutions
        </h1>
        <p className="hero-subtitle">
          Reliable, Safe, and Certified Services for Homes and Businesses in Ameenpur & Surrounding Areas.
        </p>
        <div className="hero-cta-container">
          <a href="#contact" className="btn btn-primary">
            Request a Free Quote
          </a>
          <a href="#services" className="btn btn-secondary">
            Explore Our Services
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;