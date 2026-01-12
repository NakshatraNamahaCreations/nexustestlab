import React from "react";
import { Link } from "react-router-dom";
import "./AboutBanner.css";

export default function AboutBanner({
  title = "Departments",
  description = "Delivering trusted diagnostic services through well-equipped departments, experienced specialists, and reliable testing standards designed to support accurate healthcare decisions.",
  backgroundImage = "/images/aboutbanner.jpg",
}) {
  return (
    <section
      className="page-banner"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="page-banner-overlay"></div>

      <div className="page-banner-content">
        <h1>{title}</h1>

        {/* Accent line */}
        <span className="banner-divider"></span>

        {/* Description */}
        <p className="page-banner-desc">{description}</p>
        <br />
        {/* Breadcrumbs */}
        <nav className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span className="active">{title}</span>
        </nav>
      </div>
    </section>
  );
}
