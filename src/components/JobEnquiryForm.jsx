  import React, { useState } from "react";
  import "./JobEnquiryForm.css";

  export default function JobEnquiryForm() {
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      phone: "",
      position: "",
      message: "",
    });

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    };

    const handleSubmit = (e) => {
      e.preventDefault();

      const { name, email, phone, position, message } = formData;

      const toEmail = "info@nexustestlabs.com";
      const subject = `Job Application - ${position}`;

      const body = `
  Name: ${name}
  Email: ${email}
  Phone: ${phone}
  Position Applied For: ${position}

  Message:
  ${message}
      `;

      const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${toEmail}&su=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      // Open Gmail compose in new tab
      window.open(gmailLink, "_blank");

      // Optional: reset form after opening email
      setFormData({
        name: "",
        email: "",
        phone: "",
        position: "",
        message: "",
      });
    };

    return (
      <section className="job-enquiry">
        <div className="container">
          <div className="job-form-card">
            <span className="form-tag">CAREERS</span>
            <h2 className="form-title">Apply for a Position</h2>

            <form className="job-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  required
                  onChange={handleChange}
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={formData.email}
                  required
                  onChange={handleChange}
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone number"
                  value={formData.phone}
                  required
                  onChange={handleChange}
                />

                <select
                  name="position"
                  value={formData.position}
                  required
                  onChange={handleChange}
                >
                  <option value="">Select position</option>
                  <option value="Marketing Manager">Marketing Manager</option>
                  <option value="Water Quality Analyst">Water Quality Analyst</option>
                  <option value="Environmental Testing Specialist">
                    Environmental Testing Specialist
                  </option>
                  <option value="Cosmetic Product Testing Technician">
                    Cosmetic Product Testing Technician
                  </option>
                  <option value="Air Quality Testing Engineer">
                    Air Quality Testing Engineer
                  </option>
                </select>
              </div>

              <textarea
                name="message"
                placeholder="Tell us about yourself and your experience"
                value={formData.message}
                onChange={handleChange}
              ></textarea>

              <button type="submit" className="submit-btn">
                Send Application
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }
