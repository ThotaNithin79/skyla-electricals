// src/components/About.jsx
import './About.css';
import { useInView } from 'react-intersection-observer';

// Import professional icons for the features
import { FaShieldAlt, FaClock, FaHandshake } from 'react-icons/fa';

// Updated data using the imported icon components
const features = [
  {
    icon: <FaShieldAlt />,
    title: 'Safety & Compliance',
    text: 'We adhere to the strictest safety standards and local regulations.'
  },
  {
    icon: <FaClock />,
    title: 'On-Time & Reliable',
    text: 'We respect your time and guarantee punctual and efficient service.'
  },
  {
    icon: <FaHandshake />,
    title: 'Transparent Pricing',
    text: 'Receive clear, upfront quotes with no hidden fees or surprises.'
  }
];

function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2, // Trigger when 20% of the section is visible
  });

  return (
    <section id="about" className="about-section" ref={ref}>
      <div className="about-container">
        <div className={`section-header ${inView ? 'is-visible' : ''}`}>
          <h2 className="section-title">Your Trusted Local Electricians</h2>
          <span className="section-title-underline"></span>
          <p className="section-subtitle">
            Founded in 2019, Skyla Electricals has been proudly serving the Ameenpur community with integrity and expertise.
          </p>
        </div>
        <div className="about-content">
          <div className={`about-image-wrapper ${inView ? 'is-visible' : ''}`}>
            <img src="/about-image.jpg" alt="Skyla Electricals Team" className="about-image" />
          </div>
          <div className={`about-text ${inView ? 'is-visible' : ''}`}>
            <h3>Our Mission</h3>
            <p>
              Our mission is to provide safe, high-quality, and reliable electrical and interior solutions that exceed our clients' expectations. We believe in building lasting relationships through exceptional workmanship and outstanding customer service.
            </p>
            <h3>Our Core Values</h3>
            <div className="about-features">
              {features.map((feature, index) => (
                <div 
                  className="feature-item" 
                  key={index}
                  style={{ transitionDelay: `${index * 150}ms` }} // Staggered animation for features
                >
                  <div className="feature-icon-wrapper">{feature.icon}</div>
                  <div className="feature-text">
                    <h4>{feature.title}</h4>
                    <p>{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <a href="#contact" className="btn btn-primary about-cta-btn">
              Contact Our Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;