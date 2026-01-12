import React from "react";
import { FaArrowRight } from "react-icons/fa";
import "./ServiceDetail.css";

const services = [
  { label: "Chemical", id: "chemical" },
  { label: "Biological", id: "biological" },
  { label: "Atmospheric Pollution", id: "atmospheric-pollution" },
  { label: "Pollution & Environment", id: "pollution-environment" },
  { label: "Food & Agriculture", id: "food-agriculture" },
];


export default function ServiceDetail() {
  return (
    <section className="service-detail">
      <div className="container">
         <h2 className="careers-title1">Our Core Testing Divisions</h2>
                       {/* <p className="carreer-desc1">Our specialized testing departments deliver accurate, compliant, and reliable analytical services aligned with NABL and regulatory standards. We support industries with precise testing, monitoring, and quality assurance across environmental and product domains.</p> */}

        <div className="row align-items-start gy-5">

          {/* LEFT SIDEBAR */}
          <div className="col-lg-4">
            <aside className="service-sidebar">

              {/* SERVICE LIST */}
              <div className="service-box">
                <h3 className="service-box__title">All Service</h3>

               <ul className="service-list">
  {services.map((item, index) => (
    <li key={index}>
      <a href={`#${item.id}`}>
        <span>{item.label}</span>
        <FaArrowRight />
      </a>
    </li>
  ))}
</ul>

              </div>

              {/* CTA BOX */}
              {/* <div className="service-contact">
                <h4>
                  Get a free  quick solution
                </h4>
                <a href="/contact" className="service-contact__btn">
                  Contact
                </a>
              </div> */}

            </aside>
          </div>

          {/* RIGHT CONTENT */}
          <div className="col-lg-8">
            <div className="service-content1">

              {/* IMAGE ALIGNED WITH SIDEBAR */}
              <img
                src="/images/6.jpg"
                alt="Chemical research"
                className="service-main-img"
              />

         

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
