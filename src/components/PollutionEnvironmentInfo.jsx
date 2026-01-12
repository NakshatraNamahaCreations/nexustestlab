import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "./ChemicalInfo.css";

export default function PollutionEnvironmentInfo() {
  return (
    <section className="chemical-info chemical-info--reverse">
      <div className="container">
        <div className="chemical-info__grid">

          {/* IMAGE */}
          <div className="chemical-info__image-wrap">
            <div className="chemical-info__image-card">
              <img
                src="/images/environment1.jpg"  // update image if needed
                alt="Pollution and environment testing laboratory"
              />
            </div>
          </div>

          {/* CONTENT */}
          <div className="chemical-info__content" style={{ paddingLeft: "50px" }}>
            <span className="chemical-info__badge">POLLUTION & ENVIRONMENT</span>

            <h2>Pollution &amp; Environment</h2>

            <p>
              Combating air pollution is indeed a major challenge, making the
              testing and analysis of air quality at workplaces widely
              essential. The professionals at Nexus Test Labs are among the
              most trusted laboratories for air monitoring services due to
              their proficient skills, precision, and reliable testing
              practices.
            </p>

            <ul className="chemical-info__list">
              <li>
                <FaCheckCircle />
                Workplace air quality testing and monitoring
              </li>
              <li>
                <FaCheckCircle />
                Identification and analysis of airborne pollutants
              </li>
              <li>
                <FaCheckCircle />
                Compliance support for environmental and safety regulations
              </li>
              <li>
                <FaCheckCircle />
                Accurate air monitoring by experienced professionals
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
