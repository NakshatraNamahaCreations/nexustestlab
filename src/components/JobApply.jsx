import React, { useState } from "react";
import "./JobApply.css";

export default function JobApply() {
  // ✅ get job title from URL (sent from Careers page)
  const params = new URLSearchParams(window.location.search);
  const jobTitle = params.get("job") || "Job Position";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    currentCTC: "",
    expectedCTC: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Gmail compose submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const toEmail = "info@nexustestlabs.com";
    const subject = `Job Application - ${jobTitle}`;

    const body =
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Location: ${formData.location}\n\n` +
      `Position Applied For: ${jobTitle}\n\n` +
      `Current CTC: ${formData.currentCTC} LPA\n` +
      `Expected CTC: ${formData.expectedCTC} LPA\n\n` +
      `Message:\n${formData.message}\n\n` +
      `(Please find my resume attached for your consideration.)`;

    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${toEmail}&su=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    // ✅ Open Gmail compose
    window.open(gmailLink, "_blank");
  };

  return (
    <section className="job-enquiry">
      <div className="job-form-card">
        <span className="form-tag">CAREERS</span>
        <h2 className="form-title">Apply for {jobTitle}</h2>

        <form className="job-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <input name="name" placeholder="Full Name*" required onChange={handleChange} />
            <input type="email" name="email" placeholder="Email Address*" required onChange={handleChange} />
            <input name="phone" placeholder="Phone Number*" required onChange={handleChange} />
            <input name="location" placeholder="Location*" required onChange={handleChange} />
            <input name="currentCTC" placeholder="Current CTC (LPA)*" required onChange={handleChange} />
            <input name="expectedCTC" placeholder="Expected CTC (LPA)*" required onChange={handleChange} />
          </div>

          <textarea
            name="message"
            placeholder="Additional message (optional)"
            onChange={handleChange}
          />

          <button className="submit-btn" type="submit">
            Submit Application
          </button>
        </form>
      </div>
    </section>
  );
}
