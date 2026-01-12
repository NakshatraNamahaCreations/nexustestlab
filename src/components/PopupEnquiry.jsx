import React, { useEffect, useState } from "react";
import { FaTimes, FaUser, FaEnvelope, FaPhone } from "react-icons/fa";
import "./PopupEnquiry.css";

export default function PopupEnquiry({
  show = false,
  onClose,
  autoOpen = true,
  delay = 2000,
}) {
  const [autoVisible, setAutoVisible] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    testType: "",
  });

  /* AUTO OPEN TIMER */
  useEffect(() => {
    if (!autoOpen) return;

    const timer = setTimeout(() => {
      setAutoVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [autoOpen, delay]);

  /* FINAL VISIBILITY (DERIVED, NO EFFECT) */
  const isVisible = show || autoVisible;

  if (!isVisible) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleClose = () => {
    setAutoVisible(false);
    onClose?.();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, phone, testType } = formData;

    const toEmail = "info@nexustestlabs.com";
    const subject = `Test Enquiry - ${testType}`;

    const body = `
Name: ${name}
Email: ${email}
Phone: ${phone}
Type of Test: ${testType}
    `;

    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${toEmail}&su=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.open(gmailLink, "_blank");

    setFormData({
      name: "",
      email: "",
      phone: "",
      testType: "",
    });

    handleClose();
  };

  return (
    <div className="popup-overlay">
      <div className="popup-card">
        <button className="popup-close" onClick={handleClose}>
          <FaTimes />
        </button>

        <h3 className="popup-title">Book Your Test</h3>

        <form className="popup-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <span className="input-icon">
              <FaUser />
              <input
                name="name"
                placeholder="Your Name"
                onChange={handleChange}
                required
              />
            </span>
          </div>

          <div className="input-group">
            <span className="input-icon">
              <FaEnvelope />
              <input
                name="email"
                placeholder="Email Address"
                onChange={handleChange}
                required
              />
            </span>
          </div>

          <div className="input-group">
            <span className="input-icon">
              <FaPhone />
              <input
                name="phone"
                placeholder="Phone Number"
                onChange={handleChange}
                required
              />
            </span>
          </div>

          <div className="select-wrapper">
            <select name="testType" onChange={handleChange} required>
              <option value="">Select Type of Test</option>
              <option value="Water Testing">Water Testing</option>
              <option value="Air Testing">Air Testing</option>
              <option value="Soil Testing">Soil Testing</option>
            </select>
            <span className="select-arrow">▾</span>
          </div>

          <button type="submit" className="popup-submit">
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
}
