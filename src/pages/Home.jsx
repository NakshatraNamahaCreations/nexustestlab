import React from "react";
import HexHeroSlider from "./HexHeroSlider";
import AboutUs from "./AboutUs";
import ServicesSection from "./ServicesSection";
import VisitExpectSection from "./VisitExpectSection";
import ExpertiseSection from "./ExpertiseSection";
import WhyChooseUs from "./WhyChooseUs";
import TrustedSection from "./TrustedSection";
import Testimonials from "./Testimonials";

export default function Home() {
  return (
    <>
      <HexHeroSlider />
      <AboutUs />
      <ServicesSection />
      <VisitExpectSection />
      <ExpertiseSection />
      <WhyChooseUs />
      <TrustedSection />
      <Testimonials />
    </>
  );
}
