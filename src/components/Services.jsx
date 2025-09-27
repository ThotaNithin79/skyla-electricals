// src/components/Services.jsx
import './Services.css';
import { useInView } from 'react-intersection-observer';

// Import professional icons from the 'react-icons' library
import { FaBolt, FaBuilding, FaHardHat, FaLightbulb, FaShieldAlt, FaChargingStation } from 'react-icons/fa';

// Updated data using the imported icon components
const servicesData = [
  {
    icon: <FaHardHat />,
    title: 'Residential Wiring',
    description: 'Complete wiring solutions for new homes, renovations, and upgrades, ensuring safety and compliance.'
  },
  {
    icon: <FaBuilding />,
    title: 'Commercial Installations',
    description: 'Expert electrical services for offices, retail spaces, and commercial buildings, from planning to execution.'
  },
  {
    icon: <FaLightbulb />,
    title: 'Lighting & Fixtures',
    description: 'Installation and maintenance of modern, energy-efficient lighting systems and fixtures for any space.'
  },
  {
    icon: <FaShieldAlt />,
    title: 'Safety Inspections',
    description: 'Thorough electrical safety audits and inspections to identify potential hazards and ensure code compliance.'
  },
  {
    icon: <FaChargingStation />,
    title: 'EV Charger Installation',
    description: 'Future-proof your home with professional installation of electric vehicle charging stations.'
  },
  {
    icon: <FaBolt />,
    title: 'Emergency Repairs',
    description: '24/7 emergency services to quickly and safely resolve unexpected electrical issues and outages.'
  }
];

function Services() {
  // The 'ref' will be attached to the section, and 'inView' will be true when it's visible
  const { ref, inView } = useInView({
    triggerOnce: true, // The animation will only trigger once
    threshold: 0.1,    // Trigger when 10% of the section is visible
  });

  return (
    <section id="services" className="services-section" ref={ref}>
      <div className="services-container">
        <div className={`section-header ${inView ? 'is-visible' : ''}`}>
          <h2 className="section-title">Our Core Services</h2>
          <span className="section-title-underline"></span>
          <p className="section-subtitle">
            Providing expert solutions for all your electrical needs with a commitment to quality and safety.
          </p>
        </div>
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div 
              className={`service-card ${inView ? 'is-visible' : ''}`} 
              key={index}
              style={{ transitionDelay: `${index * 100}ms` }} // Staggered animation delay
            >
              <div className="service-icon-wrapper">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <a href="#" className="learn-more-link">
                Learn More <span>&rarr;</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;