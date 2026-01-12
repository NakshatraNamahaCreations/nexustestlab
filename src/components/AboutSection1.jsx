import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "./AboutSection1.module.css";

export default function AboutSection1() {
  return (
    <section className="water-info">
      <div className="container">
        <div className="water-info__grid">

          {/* LEFT IMAGE */}
          <div className="water-info__image-wrap">
            <div className="water-info__image-mask">
              <img
                src="/images/water-testing.jpg"
                alt="Water testing laboratory"
              />
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="water-info__content">
            <h2>Regular Water Testing Helps You Ensure:</h2>

            <p>
              Regular water testing is critical for maintaining public health,
              regulatory compliance, and operational safety. It helps identify
              contaminants early and ensures water quality meets national and
              international standards.
            </p>

            <ul className="water-info__list">
              <li>
                <FaCheckCircle />
                Protection of public health and safety
              </li>
              <li>
                <FaCheckCircle />
                Compliance with FSSAI, BIS, WHO, CPCB, and ISO standards
              </li>
              <li>
                <FaCheckCircle />
                Prevention of penalties, shutdowns, and operational risks
              </li>
              <li>
                <FaCheckCircle />
                Stronger trust with customers, regulators, and stakeholders
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
