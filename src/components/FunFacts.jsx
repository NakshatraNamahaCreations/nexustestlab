import React from "react";
import "./FunFacts.css";
import { FaVials, FaCheckCircle, FaUserCog, FaCalendarAlt } from "react-icons/fa";

const stats = [
  {
    icon: <FaVials />,
    value: "10K+",
    label: "Tests going on",
  },
  {
    icon: <FaCheckCircle />,
    value: "50K+",
    label: "Tests completed",
  },
  {
    icon: <FaUserCog />,
    value: "65",
    label: "Technicians working for you",
  },
  {
    icon: <FaCalendarAlt />,
    value: "11",
    label: "Years of experience",
  },
];

export default function FunFacts() {
  return (
    <section className="stats">
      <div className="container">
        <div className="stats__grid">
          {stats.map((item, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-icon">{item.icon}</div>
              <h3>{item.value}</h3>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
