import React from "react";
import "./ExpertiseSection.css";
import { FaMicroscope, FaFlask } from "react-icons/fa";

import bgImg from "../assets/lab.jpg";
import cardImg from "../assets/lab.jpg";

export default function ExpertiseSection() {
  return (
    <section
      className="expertise-section"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      {/* BLUE OVERLAY */}
      <div className="expertise-overlay"></div>

      <div className="expertise-container">
        {/* LEFT */}
        <div className="expertise-left">
          <span className="expertise-subtitle">
            Trusted Testing. Accurate Results. Regulatory Confidence.
          </span>

          <h2 className="expertise-title">
            Delivering Reliable Laboratory 
            Insights You Can Depend On.
          </h2>

          <div className="expertise-image-wrapper">
            <img src={cardImg} alt="Nexus Test Labs Facility" />

            <div className="experience-badge">
              <span>25+</span>
              <p>Years of Expertise</p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="expertise-right">
          <p>
            Nexus Test Labs is a NABL-accredited laboratory delivering precise,
            compliant, and timely analytical testing services. Our operations
            are designed to support government bodies, private organizations,
            consultants, and industries with dependable data and insights.
          </p>

          <p>
            From sample collection to final reporting, our processes follow
            stringent quality protocols to ensure accuracy, traceability, and
            regulatory acceptance across environmental and analytical domains.
          </p>

          <div className="expertise-features">
            <div className="feature-item">
              <FaMicroscope />
              <div>
                <h4>Advanced Analytical Capabilities</h4>
                <p style={{color:"#fff"}}>
                  Equipped with modern instrumentation and validated methods,
                  we deliver high-precision testing that meets national and
                  international standards.
                </p>
              </div>
            </div>

            <div className="feature-item">
              <FaFlask />
              <div>
                <h4>Compliance & Quality Assurance</h4>
                    <p style={{color:"#fff"}}>
                  Our quality systems ensure consistency, transparency, and
                  audit-ready documentation across all laboratory services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
