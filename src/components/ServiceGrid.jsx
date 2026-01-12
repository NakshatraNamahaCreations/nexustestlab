import React from "react";
import {
  FaCheckCircle,
  FaCertificate,
  FaIndustry,
  FaCogs
} from "react-icons/fa";
import "./ServiceGrid.css";

const services = [
  {
    icon: <FaCheckCircle />,
    title: "Quality & Compliance",
    desc:
      "Accurate and reliable testing services delivered in strict adherence to national and international standards including ISO/IEC 17025:2017."
  },
  {
    icon: <FaCertificate />,
    title: "Accreditations & Approvals",
    desc:
      "Validated by regulatory authorities with NABL, ISO 9001:2015, ISO 45001:2018, ISO/IEC 17025:2017, and MOEF certifications."
  },
  {
    icon: <FaIndustry />,
    title: "Laboratory Infrastructure",
    desc:
      "Advanced laboratory facilities with segregated testing areas designed to prevent cross-contamination and ensure safety and sustainability."
  },
  {
    icon: <FaCogs />,
    title: "Departments & Instrumentation",
    desc:
      "Equipped with specialized departments and modern analytical instruments for chemical, microbiological, environmental, food, and soil testing."
  }
];

export default function ServiceGrid() {
  return (
    <section className="lab-capabilities">
      <div className="container">
        <h2 className="careers-title1">
          Laboratory Strength, Compliance & Capabilities
        </h2>

        <div className="lab-capabilities__grid">
          {services.map((item, index) => (
            <div className="capability-card" key={index}>
              <div className="capability-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
