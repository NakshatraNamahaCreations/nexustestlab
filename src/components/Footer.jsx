import React, { useEffect, useState } from "react";
import "./Footer.css";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaArrowUp,
  FaWhatsapp,
  FaMapMarkerAlt
} from "react-icons/fa";
import { FaClock } from "react-icons/fa";
import logo from "../assets/nexuslogo.png";
import { Link } from "react-router-dom";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 250);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <footer className="footer">
        <div className="footer-container">

          {/* BRAND */}
          <div className="footer-brand">
            <img src={logo} alt="Nexus Test Labs" />
            <p>
              Nexus Test Labs is a NABL-accredited laboratory delivering accurate,
              compliant and timely analytical testing services for industries,
              institutions and government bodies.
            </p>
          </div>

          {/* LINKS */}
          <div className="footer-links">
            <h4>Quick Links</h4>
           <ul>
  <li><Link to="/about-us">About Us</Link></li>
  <li><Link to="/departments">Departments</Link></li>

  <li><Link to="/careers">Careers</Link></li>
  <li>   <Link to="/contact-us">Contact Us</Link></li>
</ul>

          </div>

          {/* CONTACT */}
          <div className="footer-contact">
            <h4>Contact</h4>

            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <span>Bengaluru, Karnataka, India</span>
            </div>

            <div className="contact-item">
              <FaPhoneAlt className="contact-icon" />
              <a href="tel:+919876543210">+91 98765 43210</a>
            </div>

            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <a href="mailto:info@nexustestlabs.com">
                info@nexustestlabs.com
              </a>
            </div>

            <div className="social-icons">
              <span><FaFacebookF /></span>
              <span><FaTwitter /></span>
              <span><FaInstagram /></span>
            </div>
          </div>

          {/* OPENING HOURS */}
         <div className="opening-hours">
  <h4 >Opening Hours</h4>

  <div className="hours-card-dark">
    <div className="hours-item">
      <span className="clock-icon"><FaClock /></span>
    <span className="day">Monday - Saturday</span>
      <span className="time">9am – 6pm</span>
    </div>

    <div className="hours-item">
      <span className="clock-icon"><FaClock /></span>
      <span className="day">Sunday</span>
      <span className="time">Closed</span>
    </div>

  </div>

          </div>
        </div>

        <div className="footer-bottom">
          © 2025 Nexus Test Labs. All Rights Reserved.
        </div>
      </footer>

      {/* BACK TO TOP */}
      {showTop && (
        <div
          className="back-to-top"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
        >
          <FaArrowUp />
          <span>Top</span>
        </div>
      )}

      {/* WHATSAPP */}
      <a
        href="https://wa.me/919876543210"
        className="whatsapp-float"
        target="_blank"
        rel="noreferrer"
      >
        <FaWhatsapp />
      </a>
    </>
  );
}
