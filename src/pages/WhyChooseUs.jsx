import React from "react";
import "./WhyChooseUs.css";
import { FaFlask, FaClipboardCheck, FaHeadset } from "react-icons/fa";

import doctorImg from "../assets/chooseus.webp";
import shape1 from "../assets/shape1.webp";
import shape2 from "../assets/shape2.webp";

export default function WhyChooseUs() {
  return (
    <section className="why-section">
      {/* FLOATING SHAPES */}
      <img src={shape1} alt="decor dna" className="why-shape shape-left" />
      <img src={shape2} alt="decor atom" className="why-shape shape-right" />

      <div className="why-container">
        {/* LEFT IMAGE */}
        <div className="why-left">
          <img src={doctorImg} alt="Why choose us" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="why-right">
          <span className="why-tag">WHY CHOOSE US</span>

          <h2>Why you should choose our diagnostic services</h2>

          <p className="why-desc">
            We are committed to delivering precise diagnostics using modern
            technology, expert professionals, and a patient-first approach to
            healthcare.
          </p>

          {/* FEATURE CARDS */}
          <div className="why-cards">
            <div className="why-card">
              <div className="why-icon">
                <FaFlask />
              </div>
              <div>
                <h4>Fast & accurate testing</h4>
                <p>
                  Advanced laboratory systems ensure quick processing with
                  reliable and consistent results.
                </p>
              </div>
            </div>

            <div className="why-card">
              <div className="why-icon">
                <FaClipboardCheck />
              </div>
              <div>
                <h4>Quality driven services</h4>
                <p>
                  Every test follows strict quality protocols to maintain
                  precision and patient safety.
                </p>
              </div>
            </div>

            <div className="why-card">
              <div className="why-icon">
                <FaHeadset />
              </div>
              <div>
                <h4>24/7 customer assistance</h4>
                <p>
                  Our support team is always available to help you with reports,
                  appointments, and guidance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
