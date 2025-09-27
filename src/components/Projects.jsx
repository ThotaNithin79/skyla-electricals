// src/components/Projects.jsx
import React, { useState, useMemo } from 'react';
import './Projects.css';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion'; // Import Framer Motion

// Dummy data for our projects portfolio
const projectsData = [
  { id: 1, title: 'Modern Home Re-wiring', category: 'Residential', image: '/project-01.jpg' },
  { id: 2, title: 'Office LED Lighting Upgrade', category: 'Commercial', image: '/project-02.jpg' },
  { id: 3, title: 'Kitchen Accent Lighting', category: 'Lighting', image: '/project-03.jpg' },
  { id: 4, title: 'New Build Electrical System', category: 'Residential', image: '/project-04.jpg' },
  { id: 5, title: 'Retail Store Power Distribution', category: 'Commercial', image: '/project-05.jpg' },
  { id: 6, title: 'Outdoor Security Lighting', category: 'Lighting', image: '/project-06.jpg' },
];

const categories = ['All', 'Residential', 'Commercial', 'Lighting'];

function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projectsData;
    return projectsData.filter(project => project.category === activeFilter);
  }, [activeFilter]);
  
  // Handler for the mobile dropdown
  const handleFilterChange = (e) => {
    setActiveFilter(e.target.value);
  };

  return (
    <section id="projects" className="projects-section" ref={ref}>
      <div className="projects-container">
        <div className={`section-header ${inView ? 'is-visible' : ''}`}>
          <h2 className="section-title">Our Featured Work</h2>
          <span className="section-title-underline"></span>
          <p className="section-subtitle">
            A showcase of our commitment to quality, safety, and excellence in every project we undertake.
          </p>
        </div>
        
        {/* Filter UI - Desktop Buttons */}
        <div className={`filter-buttons ${inView ? 'is-visible' : ''}`}>
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Filter UI - Mobile Dropdown */}
        <div className={`filter-select-wrapper ${inView ? 'is-visible' : ''}`}>
            <select className="filter-select" value={activeFilter} onChange={handleFilterChange}>
                {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                ))}
            </select>
        </div>

        {/* Animated Projects Grid */}
        <motion.div layout className="projects-grid">
          <AnimatePresence>
            {filteredProjects.map(project => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="project-card"
              >
                <img src={project.image} alt={project.title} className="project-image" />
                <div className="project-overlay">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-category">{project.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;