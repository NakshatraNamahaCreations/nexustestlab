import React from "react";
import "./JoinUs.css";
import { FaUsers, FaFlask, FaMicroscope } from "react-icons/fa";
import { Link } from "react-router-dom";
export default function JoinUs() {
  return (
    <section className="join-us">
      <div className="join-us__overlay"></div>

      <div className="container">
        {/* TOP CONTENT */}
        <div className="join-us__top">
          <div className="join-us__left">
            <span className="join-us__tagline">OUR TEAM</span>
            <h2 className="join-us__title">
              Skilled professionals driven by expertise, integrity, and innovation
            </h2>
          </div>

          <div className="join-us__right">
            <Link to="/contact-us" className="join-us__btn">
              Contact Us
            </Link>
          </div>
        </div>

        <br />

        {/* GRID */}
        <div className="join-us__grid">

          {/* CARD 1 – TEAM */}
          <div className="join-card">
            <div className="join-card__icon">
              <FaUsers />
            </div>

            <h4 className="join-card__title">Our People</h4>

            <p className="join-card__text">
              Nexus Test Labs fosters a transparent and encouraging workplace
              that values innovation, commitment, collaboration, and professionalism.
              Our empowered manpower is our greatest asset, ensuring pride,
              accountability, and consistently satisfied clients.
            </p>

            <span className="join-card__shape"></span>
          </div>



          {/* CARD 3 – INSTRUMENTS */}
          <div className="join-card">
            <div className="join-card__icon">
              <FaMicroscope />
            </div>

            <h4 className="join-card__title">Advanced Instrumentation</h4>

            <p className="join-card__text">
              Equipped with sophisticated instruments such as Atomic Absorption
              Spectrophotometers, ICP-OES, Gas Chromatography, UV-Visible
              Spectrophotometers, incubators, autoclaves, microscopes, and
              analytical support systems, we ensure precise and timely results.
            </p>

            <span className="join-card__shape"></span>
          </div>

        </div>
      </div>
    </section>
  );
}
