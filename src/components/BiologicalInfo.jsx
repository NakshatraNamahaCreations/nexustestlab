import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "./ChemicalInfo.css";

export default function BiologicalInfo() {
  return (
    <section className="chemical-info chemical-info--reverse">
      <div className="container" >
        <div className="chemical-info__grid">

          {/* IMAGE */}
          <div className="chemical-info__image-wrap">
            <div className="chemical-info__image-card">
              <img
                src="/images/biology1.jpg"  // update image if needed
                alt="Biological testing laboratory"
              />
            </div>
          </div>

          {/* CONTENT */}
          <div className="chemical-info__content" style={{paddingLeft:"50px"}}>
            <span className="chemical-info__badge">BIOLOGICAL TESTING</span>

            <h2>Biological</h2>

            <p>
              Technological advances have significantly enhanced biological
              testing. These biological assays help identify the levels of
              biodegradable organic matter and assess the growth of bacterial
              species present in the environment, air, water, soil, and food.
            </p>

            <ul className="chemical-info__list">
              <li>
                <FaCheckCircle />
                Detection of biodegradable organic matter
              </li>
              <li>
                <FaCheckCircle />
                Assessment of bacterial growth and microbial activity
              </li>
              <li>
                <FaCheckCircle />
                Testing across air, water, soil, food, and environmental samples
              </li>
              <li>
                <FaCheckCircle />
                Reliable biological analysis for safety and regulatory compliance
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
