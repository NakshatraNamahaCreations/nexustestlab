import React, { useState } from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
} from "react-icons/fa";
import "./ContactForm.css";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const toEmail = "info@nexustestlabs.com";
    const subject = formData.subject || "Website Contact Enquiry";

    const body =
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n\n` +
      `Message:\n${formData.message}`;

    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${toEmail}&su=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.open(gmailLink, "_blank");
  };

  return (
    <section className="contact-one">
      <div className="container">
        <div className="contact-grid">

          {/* LEFT IMAGE PANEL */}
          <div className="contact-left">
            <div className="image-wrapper">
              <img
                src="/images/7.jpg"
                alt="Nexus Test Labs Contact"
              />

              {/* FLOATING SOCIAL ICON BAR */}
              <div className="social-float">
                <a href="https://instagram.com" target="_blank" rel="noreferrer">
                  <FaInstagram />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer">
                  <FaFacebookF />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer">
                  <FaTwitter />
                </a>
                <a href="https://pinterest.com" target="_blank" rel="noreferrer">
                  <FaPinterestP />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT FORM PANEL */}
          <div className="contact-right">
            <span className="contact-tag">CONTACT WITH US</span>
            <h2 className="contact-heading">
              Feel free to write us anytime
            </h2>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  required
                  onChange={handleChange}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  required
                  onChange={handleChange}
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  onChange={handleChange}
                />
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  onChange={handleChange}
                />
              </div>

              <textarea
                name="message"
                placeholder="Write a message"
                required
                onChange={handleChange}
              />

              <button type="submit" className="submit-btn">
                Send a message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
