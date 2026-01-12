import React from "react";
import "./ServicesSection.css";
import { FaMicroscope, FaDna, FaFlask } from "react-icons/fa";
import { BsCheckCircleFill } from "react-icons/bs";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
export default function ServicesSection() {
  return (
    <section className="services-section">
      <div className="services-container">

        <span className="services-subtitle">
          Find the Right Test for Your Needs!
        </span>

        <h2 className="services-title">
          Providing the Diverse Needs <br />
          of Your Patient Community
        </h2>

        <div className="services-grid">

          {/* CARD 1 */}
          <div className="service-card">
            <div className="service-content">
              <FaMicroscope className="service-icon" />

              <h3>
                General <br /> Diagnostic Tests
              </h3>

              <p>
                We are leader in ensuring exceptional quality testing in our
                facilities, driven by a passion to ensure you have critical
                information about your health.
              </p>

              <ul>
                <li><BsCheckCircleFill /> Gastrointestinal Health</li>
                <li><BsCheckCircleFill /> Immunological Disorders</li>
                <li><BsCheckCircleFill /> Cardiovascular Health</li>
              </ul>
            </div>

            <div className="service-footer">
              <Link to="/contact-us" className="service-btn-link">
  <button className="service-btn">
    Explore More <FaArrowRight />
  </button>
</Link>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="service-card">
            <div className="service-content">
              <FaDna className="service-icon" />

              <h3>
                Specialized <br /> Genetic Testing
              </h3>

              <p>
                Genetic testing can be useful at different stages of life,
                like discovering that a family member has a condition
                that can be passed down.
              </p>

              <ul>
                <li><BsCheckCircleFill /> Reproductive Health</li>
                <li><BsCheckCircleFill /> Genetic Disorders</li>
                <li><BsCheckCircleFill /> Hereditary Cancer</li>
              </ul>
            </div>

            <div className="service-footer">
                  <Link to="/contact-us" className="service-btn-link">
  <button className="service-btn">
    Explore More <FaArrowRight />
  </button>
</Link>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="service-card">
            <div className="service-content">
              <FaFlask className="service-icon" />

              <h3>
                Naturopathic Lab <br /> Testing
              </h3>

              <p>
                From hormone levels to food reactions, to identifying
                environmental toxins, we provide objective insights
                for wellness.
              </p>

              <ul>
                <li><BsCheckCircleFill /> Salivary Hormone</li>
                <li><BsCheckCircleFill /> Food Sensitivity</li>
                <li><BsCheckCircleFill /> Inhalant Allergy</li>
              </ul>
            </div>

            <div className="service-footer">
                 <Link to="/contact-us" className="service-btn-link">
  <button className="service-btn">
    Explore More <FaArrowRight />
  </button>
</Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
