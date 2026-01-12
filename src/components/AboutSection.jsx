import React from "react";
import {
  FaPhoneAlt,
  FaCheckCircle,
  FaFlask,
  FaBullseye
} from "react-icons/fa";

import "./AboutSection.css";

export default function AboutSection() {
  return (
    <section className="about-modern py-5">
      <div className="container">
        <div className="row align-items-center gy-5">

          {/* LEFT IMAGE COLUMN */}
          <div className="col-lg-6 position-relative about-bg-shape">
            <span className="about-green-bar"></span>

            <div className="about-image-wrapper">
              <div className="about-img top-img">
                <img
                  src="/images/aboutimage.jpg"
                  alt="Nexus Test Labs Laboratory"
                  className="img-fluid rounded-4"
                />
              </div>

              <div className="about-img bottom-img">
                <img
                  src="/images/aboutimage1.jpg"
                  alt="Analytical Testing"
                  className="img-fluid rounded-4"
                />

                {/* CALL BOX */}
                <div className="call-box">
                  <div className="icon-hex">
                    <FaPhoneAlt color="#fff" />
                  </div>
                  <div>
                    <small>Call Anytime</small>
                    <a href="tel:+919876543210">+91 9876543210</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT COLUMN */}
          <div className="col-lg-6">
            <div className="about-content ps-lg-4">

              <span className="section-tag">About Us</span>

          <h2 className="section-title mt-2 mb-3">
  Trusted analytical testing since 2009
</h2>

<p className="section-description mb-2">
  Incepted in 2009, <strong>Nexus Test Labs</strong> is a premier public
  analytical testing laboratory catering to a wide range of
  industries including MNCs, hospitality, food services, BPOs,
  pharmaceuticals, hospitals, institutions, residential complexes,
  schools, NGOs, and shopping malls.
</p>

<p className="section-description mb-2">
  Beyond commercial testing, Nexus Test Labs actively supports
  students and professionals through <strong>Industrial Training of
  Analysis (ITA)</strong>, covering chemical, instrumental, and
  microbiological testing for academic and industry-oriented learning.
</p>

              {/* FEATURES */}
              <div className="row g-4 mb-4">
                <div className="col-md-6">
                  <div className="feature-card h-100">
                    <div className="icon-hex">
                      <FaFlask />
                    </div>
                    <h6 className="fw-semibold mt-3">
                      Advanced analytical testing
                    </h6>
                    <p className="text-muted small mb-0">
                      Comprehensive chemical, instrumental, and microbiological
                      testing backed by modern laboratory infrastructure.
                    </p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="feature-card h-100">
                    <div className="icon-hex">
                      <FaBullseye />
                    </div>
                    <h6 className="fw-semibold mt-3">
                      Accuracy, integrity & transparency
                    </h6>
                    <p className="text-muted small mb-0">
                      Client-oriented services delivered with high ethical
                      standards and precise, reliable results.
                    </p>
                  </div>
                </div>
              </div>

              {/* LIST */}
              <ul className="list-unstyled mb-4 about-list">
                <li>
                  <FaCheckCircle />
                  Renowned infrastructure with sophisticated testing equipment
                </li>
                <li>
                  <FaCheckCircle />
                  Elite team of highly skilled technical experts
                </li>
                <li>
                  <FaCheckCircle />
                  Reliable, precise, and timely analytical results
                </li>
              </ul>


            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
