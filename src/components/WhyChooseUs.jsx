import React from "react";
import "./WhyChooseUs.css";

export default function WhyChooseUs() {
  return (
    <section className="choose-us">
      <div className="choose-us__bg"></div>

     <div className="container" style={{padding:"0 40px"}}>
  <div className="choose-us__grid">

    {/* LEFT CONTENT */}
    <div className="choose-us__left">
      <span className="choose-us__tag">WHY CHOOSE US</span>

      <h2 className="choose-us__title">
        Excellence driven by people, process, and precision
      </h2>

      <p className="choose-us__desc">
        Nexus Test Labs fosters an open, transparent, and encouraging
        workplace culture that values innovation, commitment,
        collaboration, and professionalism. Our empowered and highly
        skilled manpower is our greatest strength, enabling us to deliver
        precise, reliable, and timely analytical results consistently.
      </p>

      <p className="choose-us__desc">
        A blend of proficient analysts, superior technology, and strict
        adherence to national and international testing standards allows
        Nexus Test Labs to ensure accuracy, integrity, and complete client
        satisfaction across all testing services.
      </p>

      <div className="choose-us__features">
        <div className="feature-hex">
          <div className="hex-img">
            <img src="/images/1.jpg" alt="Vision and mission" />
          </div>
          <h5>Vision, mission & values</h5>
          <p>
            Guided by strong values of professionalism, integrity,
            teamwork, and environmental responsibility, our vision is to
            evolve into a globally renowned environmental analytical
            testing & laboratory.
          </p>
        </div>

        <div className="feature-hex">
          <div className="hex-img">
            <img src="/images/2.jpg" alt="Quality and standards" />
          </div>
          <h5>Quality, standards & compliance</h5>
          <p>
            All testing activities are performed in accordance with
            validated national and international standards including IS,
            APHA, FSSAI, AOAC, USEPA, BIS, and ISO/IEC 17025:2017.
          </p>
        </div>
      </div>
    </div>

    {/* RIGHT IMAGE */}
    <div className="choose-us__right">
      <div className="choose-us__image">
        <img
          src="/images/3.jpg"
          alt="Nexus Test Labs infrastructure"
          className="img-fluid"
        />
      </div>
    </div>

  </div>
</div>

    </section>
  );
}
