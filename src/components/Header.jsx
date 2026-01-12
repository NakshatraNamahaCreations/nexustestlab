import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Header.css";
import nexusLogo from "../assets/nexuslogo.png";
import PopupEnquiry from "./PopupEnquiry";
import { FaPhoneAlt, FaMapMarkerAlt, FaClock } from "react-icons/fa";

export default function Header() {
  const [showPopup, setShowPopup] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
        <div className="top-bar">
          <div className="top-bar__inner">
            <span>
              <FaPhoneAlt /> Phone Number : +91 98765 43210
            </span>
            <span>
              <FaMapMarkerAlt /> Location : Bengaluru, Karnataka, India
            </span>
            <span>
              <FaClock /> Mon - Fri : 9:00 am - 6:00 pm
            </span>
          </div>
        </div>
      <header className="main-header">
        {/* LOGO */}
        <div className="logo">
          <Link to="/">
            <img src={nexusLogo} alt="Nexus Logo" />
          </Link>
        </div>

        {/* DESKTOP NAV */}
        <nav className="nav-menu">
          <Link to="/">Home</Link>
          <Link to="/about-us">About Us</Link>
          <Link to="/departments">Departments</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact-us">Contact Us</Link>
        </nav>

        {/* ACTIONS */}
        <div className="header-actions">
          <button
            className="book-btn"
            onClick={() => setShowPopup(true)}
          >
            Book A Lab Visit
          </button>

          {/* HAMBURGER */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
   {/* MOBILE MENU */}
<div className={`mobile-menu ${menuOpen ? "open" : ""}`}>

  {/* CLOSE BUTTON */}
  <button
    className="mobile-close"
    onClick={() => setMenuOpen(false)}
    aria-label="Close Menu"
  >
    <FaTimes />
  </button>

  <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
  <Link to="/about-us" onClick={() => setMenuOpen(false)}>About Us</Link>
  <Link to="/departments" onClick={() => setMenuOpen(false)}>Departments</Link>
  <Link to="/careers" onClick={() => setMenuOpen(false)}>Careers</Link>
  <Link to="/contact-us" onClick={() => setMenuOpen(false)}>Contact Us</Link>

  <button
    className="mobile-book-btn"
    onClick={() => {
      setShowPopup(true);
      setMenuOpen(false);
    }}
  >
    Book A Lab Visit
  </button>
</div>


      {/* POPUP */}
      <PopupEnquiry
        show={showPopup}
        onClose={() => setShowPopup(false)}
        autoOpen={true}
        delay={2000}
      />
    </>
  );
}
