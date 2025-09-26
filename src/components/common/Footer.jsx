import React from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <Heart className="footer-logo-icon" />
              <span className="footer-logo-text">MatrimonyConnect</span>
            </div>
            <p className="footer-description">
              Connecting hearts and creating lasting relationships. Your perfect
              match is just a click away.
            </p>
            <div className="social-links">
              <a
                href="#"
                className="social-link"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Facebook page coming soon! 📘");
                }}
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="social-link"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Twitter page coming soon! 🐦");
                }}
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="social-link"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Instagram page coming soon! 📸");
                }}
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li>
                <Link to="/search">Search Profiles</Link>
              </li>
              <li>
                <Link to="/register">Register</Link>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Success Stories page coming soon! 💕");
                  }}
                >
                  Success Stories
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Membership Plans page coming soon! 💎");
                  }}
                >
                  Membership Plans
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Support</h3>
            <ul className="footer-links">
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Help Center coming soon! 🆘");
                  }}
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Contact Us page coming soon! 📞");
                  }}
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Privacy Policy coming soon! 🔒");
                  }}
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Terms of Service coming soon! 📋");
                  }}
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Contact Info</h3>
            <div className="contact-info">
              <div className="contact-item">
                <Mail size={16} />
                <span>info@matrimonyconnect.com</span>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <span>+1-800-MATRIMONY</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>123 Love Street, Heart City, HC 12345</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 MatrimonyConnect. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Privacy Policy coming soon! 🔒");
                }}
              >
                Privacy
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Terms coming soon! 📋");
                }}
              >
                Terms
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Cookie Policy coming soon! 🍪");
                }}
              >
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
