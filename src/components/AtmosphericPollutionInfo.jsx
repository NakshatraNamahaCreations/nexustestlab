import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "./ChemicalInfo.css";

export default function AtmosphericPollutionInfo() {
  return (
    <section className="chemical-info">
      <div className="container">
        <div className="chemical-info__grid">

          {/* IMAGE */}
          <div className="chemical-info__image-wrap">
            <div className="chemical-info__image-card">
              <img
                src="/images/pollution1.jpg"   // update image if needed
                alt="Atmospheric pollution testing laboratory"
              />
            </div>
          </div>

          {/* CONTENT */}
          <div className="chemical-info__content">
            <span className="chemical-info__badge">ATMOSPHERIC POLLUTION</span>

            <h2>Atmospheric Pollution</h2>

            <p>
              Microbial growth can be evaluated using advanced biological and
              biochemical methods. Nexus Test Labs ensures accurate detection
              and identification of microorganisms in materials such as food,
              water, air, and environmental samples, helping maintain safety
              and regulatory compliance for all clients.
            </p>

            <ul className="chemical-info__list">
              <li>
                <FaCheckCircle />
                Evaluation of microbial growth in air and environmental samples
              </li>
              <li>
                <FaCheckCircle />
                Detection and identification of microorganisms
              </li>
              <li>
                <FaCheckCircle />
                Testing across food, water, air, and environmental materials
              </li>
              <li>
                <FaCheckCircle />
                Ensuring safety, quality, and regulatory compliance
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
