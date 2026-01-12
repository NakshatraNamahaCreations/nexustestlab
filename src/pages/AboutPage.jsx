import React from "react";
import AboutUs from "./AboutUs";
import WhyChooseUs from "../components/WhyChooseUs";
import TrustedSection from "./TrustedSection";
import AboutBanner from "../components/AboutBanner";
import AboutSection from "../components/AboutSection";
import JoinUs from "../components/JoinUs";
import Testimonials from "./Testimonials";
import FunFacts from "../components/FunFacts";

export default function AboutPage() {
  return (
    <>
    <AboutBanner/>
      {/* <AboutUs /> */}
      <AboutSection/>
      <JoinUs/>
      <Testimonials/>
        <WhyChooseUs/>
        <br />
        <FunFacts/>
        <br />
        <br />
        <br />
    </>
  );
}
