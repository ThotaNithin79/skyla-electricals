// src/components/Contact.jsx
import React, { useState } from 'react';
import './Contact.css';
import { useInView } from 'react-intersection-observer';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'; // Professional Icons

function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  
  // State for form fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'General Inquiry',
    message: '',
  });

  // State for form submission status
  const [formStatus, setFormStatus] = useState({ submitting: false, success: false, error: false });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus({ submitting: true, success: false, error: false });

    // --- MOCK SUBMISSION ---
    // In a real app, you would send `formData` to a backend API here.
    // We'll simulate a network request with a timeout.
    setTimeout(() => {
      // Simulate a successful submission
      console.log('Form Submitted:', formData);
      setFormStatus({ submitting: false, success: true, error: false });
      setFormData({ name: '', email: '', service: 'General Inquiry', message: '' }); // Clear form
      
      // To simulate an error, you could uncomment the next line instead:
      // setFormStatus({ submitting: false, success: false, error: true });
    }, 1500); // 1.5 second delay
  };

  return (
    <section id="contact" className="contact-section" ref={ref}>
      <div className="contact-container">
        <div className={`section-header ${inView ? 'is-visible' : ''}`}>
          <h2 className="section-title">Get In Touch</h2>
          <span className="section-title-underline"></span>
          <p className="section-subtitle">
            Have a project in mind or need an emergency repair? We're here to help. Contact us today for a free, no-obligation quote.
          </p>
        </div>
        <div className="contact-content">
          {/* Column 1: Contact Info & Map */}
          <div className={`contact-info ${inView ? 'is-visible' : ''}`}>
            <h3>Contact Information</h3>
            <p>
              Feel free to call or email us. We are available during business hours to discuss your electrical and interior needs.
            </p>
            <div className="info-item">
              <span className="info-icon"><FaPhoneAlt /></span>
              <a href="tel:+910000000000">+91 (000) 000-0000</a>
            </div>
            <div className="info-item">
              <span className="info-icon"><FaEnvelope /></span>
              <a href="mailto:contact@skylaelectricals.com">contact@skylaelectricals.com</a>
            </div>
            <div className="info-item">
              <span className="info-icon"><FaMapMarkerAlt /></span>
              <span>43, Ameenpur, Nanda Meadows Colony, Sangareddy, Telangana – 502032</span>
            </div>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.523533479207!2d78.33082531535978!3d17.48227690412803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb917a9ffffff%3A0x6bfffffffff!2sAmeenpur%2C%20Telangana!5e0!3m2!1sen!2sin!4v1672848972981!5m2!1sen!2sin"
                width="100%" height="250" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
          
          {/* Column 2: Interactive Contact Form */}
          <div className={`contact-form-container ${inView ? 'is-visible' : ''}`}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send Us a Message</h3>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="service">Service of Interest</label>
                <select id="service" name="service" value={formData.service} onChange={handleChange}>
                  <option>General Inquiry</option>
                  <option>Residential Wiring</option>
                  <option>Commercial Installation</option>
                  <option>Lighting & Fixtures</option>
                  <option>Emergency Repair</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} required></textarea>
              </div>
              <button type="submit" className="btn btn-primary form-submit-btn" disabled={formStatus.submitting}>
                {formStatus.submitting ? 'Sending...' : 'Submit Inquiry'}
              </button>
              {formStatus.success && <p className="form-message success">Thank you! Your message has been sent.</p>}
              {formStatus.error && <p className="form-message error">Something went wrong. Please try again.</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;