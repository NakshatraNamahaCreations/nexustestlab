import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaMapMarkerAlt,
} from "react-icons/fa";
import "./ContactInfoSection.css";

export default function ContactInfoSection() {
  return (
    <section className="contact-info-section premium">
      <div className="container">
        {/* HEADER */}
        <div className="contact-header">
          <span className="contact-tag">CATCH US HERE</span>
          <h2 className="contact-title">
            The feeling is mutual. These are the best ways to make it happen.
          </h2>
        </div>

        {/* CARDS */}
        <div className="contact-cards premium-grid">
          <div className="contact-card premium-card">
            <div className="icon-box premium-icon">
              <FaPhoneAlt />
            </div>
            <p className="card-title">Call Us</p>
            <p className="card-text">
              <a href="tel:+919876543210">+91 98765 43210</a>
            </p>
          </div>

          <div className="contact-card premium-card">
            <div className="icon-box premium-icon">
              <FaEnvelope />
            </div>
            <p className="card-title">Email Address</p>
            <p className="card-text">
              <a href="mailto:info@nexustestlabs.com">
                info@nexustestlabs.com
              </a>
            </p>
          </div>

          <div className="contact-card premium-card">
            <div className="icon-box premium-icon">
              <FaClock />
            </div>
            <p className="card-title">Opening Hours</p>
            <p className="card-text">
              Mon – Fri: 9:00 AM – 6:00 PM <br />
           
              Sun: Closed
            </p>
          </div>

          <div className="contact-card premium-card">
            <div className="icon-box premium-icon">
              <FaMapMarkerAlt />
            </div>
            <p className="card-title">Our Location</p>
            <p className="card-text">
              Bengaluru, Karnataka, India
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
