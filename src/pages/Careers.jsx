import React from "react";
import AboutUs from "./AboutUs";
import WhyChooseUs from "../components/WhyChooseUs";
import TrustedSection from "./TrustedSection";
import AboutBanner from "../components/AboutBanner";
import AboutSection from "../components/AboutSection";
import JoinUs from "../components/JoinUs";
import Testimonials from "./Testimonials";
import FunFacts from "../components/FunFacts";
import CareersBanner from "../components/CareersBanner";
import JobsCareers from "../components/JobsCareers";
import JobEnquiryForm from "../components/JobEnquiryForm";

export default function Careers() {
  return (
    <>
   <CareersBanner/>
   <JobsCareers/>
   <JobEnquiryForm  />
    </>
  );
}
