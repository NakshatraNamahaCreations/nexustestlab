import React from "react";
import "./AboutUs.css";
import labImg from "../assets/3.png";

import {
  FaAward,
  FaMicroscope,
  FaHandshake,
  FaInfoCircle
} from "react-icons/fa";

export default function AboutUs() {
  return (
    <section className="about-section">
      <div className="about-container">

        {/* LEFT SIDE */}
        <div className="about-left">
          <div className="hex-image-wrapper">
            <img src={labImg} alt="Lab Testing" className="hex-image" />
          </div>

          {/* Floating Hex Cards */}
          <div className="hex-card hex-card--blue">
            <FaAward />
            <p>NABL <br />Accredited</p>
          </div>

          <div className="hex-card hex-card--lime">
            <FaMicroscope />
            <p>Advanced <br />Instruments</p>
          </div>

          <div className="hex-card hex-card--white">
            <FaHandshake />
            <p>Client-Centric <br />Approach</p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="about-right">
          <h2>
            Continually Harnessing Our Medical Expertise To Deliver Trusted
            Diagnostics
          </h2>

          <p className="about-desc">
            Nexus Test Labs is a NABL accredited testing laboratory, well-equipped,
            efficient, and client-centric. We offer comprehensive environmental
            analytical testing services to government, non-government,
            quasi-government organizations, public and private clientele, and
            engineering consultants.
          </p>

          <ul className="about-list">
            <li>✔ Environmental & Analytical Testing Services</li>
            <li>✔ High Accuracy & Quality Assurance</li>
            <li>✔ Trusted by Public & Private Sectors</li>
          </ul>

          <div className="about-note">
            <FaInfoCircle />
            <p>
              Our laboratory infrastructure and expert team ensure consistent,
              reliable, and compliant testing outcomes.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
