    import { useState } from "react";
    import "./FeatureHoverSection.css";

    const FEATURES = [

  {
    id: "chemical",
    title: "Chemical",
    desc: "Chemical testing is a vital quantitative & qualitative analysis, designed to identify and comprehend the composition/quality of chemical substances used by industries in their products.",
    image: "/images/5.jpg",
  },
  {
    id: "biological",
    title: "Biological",
    desc: "Technological advances have aided biological testing extensively. These biological assays identify the levels of biodegradable organic matter together with assessing the growth of bacterial species in the environment, air, water, soil and food.",
    image: "/images/biology1.jpg",
  },
  {
    id: "atmospheric-pollution",
    title: "Atmospheric Pollution",
    desc: "Microbial growth can be evaluated using biological and biochemical methods. Nexus test labs ensure the detection and identification of microorganisms in any material such as food, water and environment together with assuring safety to all clients.",
    image: "/images/8.jpg",
  },
  {
    id: "pollution-environment",
    title: "Pollution & Environment",
    desc: "Combating air pollution is indeed a challenge. Testing and analyzing the air quality at workplaces  is widely essential. The professionals at Nexus test labs are the most approved lab for air monitoring services merely because of proficient and precise skills.",
    image: "/images/10.jpg",
  },
  {
    id: "food-agriculture",
    title: "Food & Agriculture",
    desc: "Food testing and analysis is mandatory for the routine quality control of foods and food products. At Nexus Test Labs food testing and analysis is performed using physical and chemical testing techniques to evaluate food quality.",
    image: "/images/11.jpg",
  },


    ];

    export default function FeatureHoverSection() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="feature-section">
              <h2 className="careers-title1">Quality, Safety & Environmental Testing</h2>
        <div className="container feature-grid">

            {/* LEFT – IMAGE */}
            <div className="feature-image">
            {FEATURES.map((item, index) => (
                <img
                key={index}
                src={item.image}
                alt={item.title}
                className={activeIndex === index ? "active" : ""}
                />
            ))}
            </div>

            {/* RIGHT – CONTENT */}
            <div className="feature-content">
            {FEATURES.map((item, index) => (
  <div
    key={index}
    id={item.id}                 // 👈 IMPORTANT
    className={`feature-item1 ${activeIndex === index ? "active" : ""}`}
    onMouseEnter={() => setActiveIndex(index)}
  >
    <h3>{item.title}</h3>
    <p>{item.desc}</p>
  </div>
))}

            </div>

        </div>
        </section>
    );
    }
