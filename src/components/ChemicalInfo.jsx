import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "./ChemicalInfo.css";

export default function ChemicalInfo() {
  return (
    <>
    <section className="chemical-info">
      <div className="container">
        <div className="chemical-info__grid">

          {/* IMAGE */}
          <div className="chemical-info__image-wrap">
            <div className="chemical-info__image-card">
              <img
                src="/images/5.jpg"   // update image if needed
                alt="Chemical testing laboratory"
              />
            </div>
          </div>

          {/* CONTENT */}
          <div className="chemical-info__content">
            <span className="chemical-info__badge">CHEMICAL TESTING</span>

            <h2>Chemical</h2>

            <p>
              Chemical testing is a vital quantitative and qualitative analysis
              designed to identify and understand the composition, properties,
              and quality of chemical substances used by industries in their
              products.
            </p>

            <ul className="chemical-info__list">
              <li>
                <FaCheckCircle />
                Identification of chemical composition and purity
              </li>
              <li>
                <FaCheckCircle />
                Quality assessment for industrial and commercial products
              </li>
              <li>
                <FaCheckCircle />
                Compliance with regulatory and safety standards
              </li>
              <li>
                <FaCheckCircle />
                Reliable testing to support informed decision-making
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
    


    
    
    </>
  );
}
