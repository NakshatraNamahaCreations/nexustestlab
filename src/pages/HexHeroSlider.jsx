import React, { useEffect, useState } from "react";
import "./HeroHexSlider.css";
import { FaCheckCircle, FaChevronUp, FaChevronDown } from "react-icons/fa";
import { Link } from "react-router-dom";
import slide1 from "../assets/5.png";
import slide2 from "../assets/3.png";
import slide3 from "../assets/4.png";
import shapes from "../assets/shapes.webp";

const slides = [
  {
    bg: slide1,
    image: slide1,
    titleLine1: "High quality lab",
    titleLine2: "analytical reports",
    points: [
      "Led by passionate experts",
      "Safe diagnoses and effective therapies",
      "Affordable health packages",
    ],
  },
  {
    bg: slide2,
    image: slide2,
    titleLine1: "Innovative Testing ",
    titleLine2: "Solutions",
    points: [
      "Modern lab infrastructure",
      "Highly trained professionals",
      "Quick and reliable reports",
    ],
  },
  {
    bg: slide3,
    image: slide3,
    titleLine1: "Trusted healthcare",
    titleLine2: "partner",
    points: [
      "Accurate results",
      "Patient-first approach",
      "Nationwide presence",
    ],
  },
];

export default function HeroHexSlider() {
  const [active, setActive] = useState(0);

  const next = () => setActive((p) => (p + 1) % slides.length);
  const prev = () =>
    setActive((p) => (p - 1 + slides.length) % slides.length);

  useEffect(() => {
    const timer = setInterval(next, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="hero-hex"
      style={{ backgroundImage: `url(${slides[active].bg})` }}
    >
      {/* BLUE OVERLAY */}
      <div className="hero-bg-overlay" />

      {/* LEFT CONTENT */}
      <div className="hero-left">
        <div className="arrow-controls">
          <button onClick={prev}>
            <FaChevronUp />
          </button>
          <button onClick={next}>
            <FaChevronDown />
          </button>
        </div>

        <h1 className="hero-title">
          <span>{slides[active].titleLine1}</span>
          <span>{slides[active].titleLine2}</span>
        </h1>

        <ul>
          {slides[active].points.map((p, i) => (
            <li key={i}>
              <FaCheckCircle /> {p}
            </li>
          ))}
        </ul>

        <Link to="/contact-us">
  <button className="cta-btn">Get Started</button>
</Link>
        <div className="dots1">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`dot ${i === active ? "active" : ""}`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="hero-right">
        {/* key forces animation ONLY on slide change */}
        <div key={active} className="image-border-wrapper">
          <img src={slides[active].image} alt="slide" />
        </div>

        <img src={shapes} alt="decor" className="right-shape" />
      </div>
    </section>
  );
}
