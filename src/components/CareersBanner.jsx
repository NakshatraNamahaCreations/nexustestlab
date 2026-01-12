import React from "react";
import { Link } from "react-router-dom";
import "./AboutBanner.css";

export default function CareersBanner() {
  return (
    <section
      className="page-banner"
      style={{ backgroundImage: `url(/images/aboutbanner.jpg)` }}
    >
      <div className="page-banner-overlay"></div>

      <div className="page-banner-content">
        <h1>Careers</h1>

        <span className="banner-divider"></span>

        <p className="page-banner-desc">
          Grow your career with us. Be part of a passionate team delivering
          trusted testing, research, and scientific solutions.
        </p>

        <br />

        <nav className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span className="active">Careers</span>
        </nav>
      </div>
    </section>
  );
}
