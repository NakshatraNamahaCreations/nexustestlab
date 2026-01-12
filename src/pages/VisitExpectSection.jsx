import React from "react";
import "./VisitExpectSection.css";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaPlay, FaUser } from "react-icons/fa";

// ✅ IMPORT IMAGE PROPERLY (Vite way)
import visitLabImg from "../assets/lab.jpg";

export default function VisitExpectSection() {
  return (
    <section className="visit-section">
      <div className="visit-container">

        {/* LEFT CONTENT */}
        <div className="visit-left">
          <h2>What to Expect During Your Visit</h2>

          <p>
            To reduce your wait time, we encourage you to complete your personal
            information and test requisition forms in advance. While most routine
            diagnostic tests are covered under standard health plans, certain
            specialized tests may require prior approval.
          </p>

          <p>
            At Nexus Test Labs, we strictly follow safety and hygiene protocols.
            To maintain a smooth and safe process, you may be requested to wait
            briefly outside while your documents are verified and registered in
            our system.
          </p>

          <div className="visit-actions">
            <Link to="/contact-us" className="primary-btn">
  Tests and Services <FaArrowRight />
</Link>

          
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="visit-right">
          <div className="visit-image-wrapper">
            <img
              src={visitLabImg}
              alt="Lab Testing at Nexus Test Labs"
            />

            {/* <div className="play-button">
              <FaPlay />
            </div> */}
          </div>
        </div>

      </div>

      {/* BOTTOM BLUE STRIP */}
    
    </section>
  );
}
