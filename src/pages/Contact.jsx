import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Sending...');
    
    // Simulate form submission
    setTimeout(() => {
      setStatus('Message sent successfully!');
      e.target.reset();
    }, 2000);
  };

  return (
    <div className="contact_page container">
      <div className="contact_header">
        <h1>Contact <span>Us</span></h1>
        <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      </div>

      <div className="contact_container">
        <div className="contact_info">
          <div className="info_card">
            <FaPhone />
            <div>
              <h3>Phone</h3>
              <p>+20 123 456 789</p>
            </div>
          </div>
          <div className="info_card">
            <FaEnvelope />
            <div>
              <h3>Email</h3>
              <p>support@kabilstore.com</p>
            </div>
          </div>
          <div className="info_card">
            <FaMapMarkerAlt />
            <div>
              <h3>Address</h3>
              <p>Cairo, Egypt</p>
            </div>
          </div>
        </div>

        <form className="contact_form" onSubmit={handleSubmit}>
          <div className="form_row">
            <div className="form_group">
              <label>Full Name</label>
              <input type="text" placeholder="John Doe" required />
            </div>
            <div className="form_group">
              <label>Email</label>
              <input type="email" placeholder="john@example.com" required />
            </div>
          </div>
          <div className="form_group">
            <label>Subject</label>
            <input type="text" placeholder="Product Inquiry" required />
          </div>
          <div className="form_group">
            <label>Message</label>
            <textarea placeholder="How can we help you?" rows="5" required></textarea>
          </div>
          <button type="submit" className="submit_btn">
            <FaPaperPlane /> {status || 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
