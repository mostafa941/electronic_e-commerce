import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import './footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer_container">
        <div className="footer_col">
          <h3>Electric <span>Store</span></h3>
          <p>
            Your one-stop destination for the latest electronics, smart gadgets, and household appliances.
            We provide top-quality products at the best prices with excellent customer support.
          </p>
          <div className="social_links">
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedin /></a>
          </div>
        </div>

        <div className="footer_col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/accessories">Shop</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer_col">
          <h3>Customer Service</h3>
          <ul>
            <li><Link to="/login">My Account</Link></li>
            <li><Link to="/orders">Order History</Link></li>
            <li><Link to="/cart">Shopping Cart</Link></li>
            <li><Link to="/favorites">Wishlist</Link></li>
          </ul>
        </div>

        <div className="footer_col">
          <h3>Contact Info</h3>
          <ul className="contact_info">
            <li><FaMapMarkerAlt /> 123 Electronics Ave, Tech City</li>
            <li><FaPhoneAlt /> +1 (800) 123-4567</li>
            <li><FaEnvelope /> support@electricstore.com</li>
          </ul>
        </div>
      </div>

      <div className="footer_bottom wrapper">
        <p>&copy; {new Date().getFullYear()} Electric Store. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
