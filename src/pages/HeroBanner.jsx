import React, { useEffect, useState } from "react";
import "./HeroBanner.css";

import slide1 from "../assets/nsbanner1.webp";
import slide2 from "../assets/nsbanner2.webp";
import slide3 from "../assets/nsbanner3.jpg";
import shape from "../assets/bannershape.webp";

const slides = [
  {
    image: slide1,
    title: "Testing results that are",
    subtitle: "transparent, relatable, and informative",
  },
  {
    image: slide2,
    title: "Innovative Testing Solutions",
    subtitle: "for modern healthcare needs",
  },
  {
    image: slide3,
    title: "Trusted laboratory solutions",
    subtitle: "with fast & accurate reporting",
  },
];

export default function HeroBanner() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`hero-slide ${i === active ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="image-filter" />
        </div>
      ))}

      {/* SHAPE WITH TRANSPARENT WHITE OVERLAY */}
      {/* <div className="shape-wrapper">
        <img src={shape} alt="shape" className="shape-img" />
        <div className="shape-overlay" />
      </div> */}

      {/* TEXT */}
      <div className="hero-content">
        <h1>
          {slides[active].title}
          <br />
          <span>{slides[active].subtitle}</span>
        </h1>
        <button className="hero-btn">Get Started</button>
      </div>

      {/* DOTS */}
      <div className="hero-dots">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === active ? "active" : ""}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </section>
  );
}
