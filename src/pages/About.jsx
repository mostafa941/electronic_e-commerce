import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about_page container">
      <div className="about_header">
        <h1>About <span>Kabil Store</span></h1>
        <p>Your trusted destination for premium electronics and gadgets.</p>
      </div>

      <div className="about_content">
        <div className="about_item">
          <h2>Our Mission</h2>
          <p>We aim to provide the latest technology at the most affordable prices, ensuring that premium electronics are accessible to everyone. Our commitment to quality and customer satisfaction is what drives us every day.</p>
        </div>

        <div className="about_item">
          <h2>Why Choose Us?</h2>
          <ul>
            <li><strong>Quality Assurance:</strong> All our products undergo strict quality checks.</li>
            <li><strong>Expert Support:</strong> Our team is always ready to help you with technical queries.</li>
            <li><strong>Fast Delivery:</strong> We ensure your products reach you in the shortest time possible.</li>
            <li><strong>Secure Payments:</strong> Your financial data is always safe with our encrypted payment systems.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
