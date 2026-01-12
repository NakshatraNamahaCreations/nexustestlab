import React from "react";
import "./TrustedSection.css";
import { FaFlask, FaUserMd, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function TrustedSection() {
  return (
    <section className="trusted-section">
      {/* TOP CONTENT */}
      <div className="trusted-top">
        <div className="trusted-left">
          <div className="trusted-icon">
            <FaFlask />
          </div>

          <div>
            <h2 className="trusted-h2">Trusted Data For Clear Health Decisions</h2>
            <p>
              Your focus is on providing patients the best possible care and
              we're here to help. To complement our comprehensive menu of tests,
              we provide resources to registered healthcare professionals to
              support your testing needs.
            </p>
          </div>
        </div>

       
      </div>

      {/* BOTTOM CARDS */}
      <div className="trusted-cards">
        <div className="trusted-card">
          <div className="card-icon">
            <FaUserMd />
          </div>

          <h3>I’m a Healthcare Provider</h3>
          <p>
            We pioneer in clinical testing with industry leaders to make sure
            your patients have the information.
          </p>

         <Link to="/contact-us" className="provider-link">
  Provider Registration <FaArrowRight />
</Link>
        </div>

        <div className="trusted-card">
          <div className="card-icon">
            <FaFlask />
          </div>

          <h3>I’m a Patient</h3>
          <p>
            We do that by offering tests that focus on prevention & early
            identification of potential health conditions.
          </p>

          <Link to="/contact-us" className="provider-link">
          Book An Appointment <FaArrowRight /></Link>
        </div>
      </div>
    </section>
  );
}
