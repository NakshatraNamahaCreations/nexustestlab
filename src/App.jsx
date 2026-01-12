import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import DepartmentPage from "./pages/DepartmentPage";
import Careers from "./pages/Careers";
import JobApply from "./components/JobApply";
import ContactUs from "./pages/ContactUs";
import PopupEnquiry from "./components/PopupEnquiry";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <BrowserRouter>
    < ScrollToTop/>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutPage />} />

          <Route path="/departments" element={<DepartmentPage />} />
    <Route path="/careers" element={<Careers  />} />

    <Route path="/apply" element={<JobApply/>} />
    <Route path="/contact-us" element={<ContactUs/>} />
    
      </Routes>
      <PopupEnquiry/>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
