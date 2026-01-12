import React, { useEffect, useState } from "react";
import "./Testimonials.css";
import { FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";

import user1 from "../assets/2.jpg";
import user2 from "../assets/2.jpg";
import user3 from "../assets/2.jpg";
import user4 from "../assets/2.jpg";
import user5 from "../assets/2.jpg";

const testimonials = [
  {
    name: "Dr. Ramesh Kumar",
    role: "Consultant Physician",
    image: user1,
    rating: 5,
    review:
      "The accuracy and turnaround time of reports are outstanding. Their diagnostic support has greatly improved patient confidence.",
  },
  {
    name: "Anita Sharma",
    role: "Patient",
    image: user2,
    rating: 5,
    review:
      "Booking tests was very easy and reports were delivered on time. The staff was helpful and the experience was completely stress-free.",
  },
  {
    name: "Rahul Mehta",
    role: "Healthcare Administrator",
    image: user3,
    rating: 4,
    review:
      "Highly professional lab services with reliable reporting. Their digital access to reports makes workflow smooth.",
  },
  {
    name: "Sneha Verma",
    role: "Patient",
    image: user4,
    rating: 5,
    review:
      "Very clean lab environment and quick report delivery. I highly recommend their services.",
  },
  {
    name: "Dr. Kiran Rao",
    role: "Pathologist",
    image: user5,
    rating: 5,
    review:
      "Consistent accuracy and professional reporting standards. Excellent lab infrastructure.",
  },
];

export default function Testimonials() {
  const visible = 3; // number of visible cards
  const maxIndex = testimonials.length - visible;

  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prev = () => {
    setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="testimonial-section">
      <div className="testimonial-header">
        <span>TESTIMONIALS</span>
        <h2>What our clients say about us</h2>
        <p>
          Trusted by patients and healthcare professionals for reliable
          diagnostic services.
        </p>
      </div>

      <div className="testimonial-wrapper">
        <button className="nav-btn left" onClick={prev}>
          <FaChevronLeft />
        </button>

        <div className="testimonial-viewport">
          <div
            className="testimonial-track"
            style={{
              transform: `translateX(-${index * (100 / visible)}%)`,
            }}
          >
            {testimonials.map((item, i) => (
              <div className="testimonial-card" key={i}>
                <img src={item.image} alt={item.name} />

                <p className="review">“{item.review}”</p>

                <div className="stars">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>

                <h4>{item.name}</h4>
                <span className="role">{item.role}</span>
              </div>
            ))}
          </div>
        </div>

        <button className="nav-btn right" onClick={next}>
          <FaChevronRight />
        </button>
      </div>

      {/* DOTS */}
      <div className="dots">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
