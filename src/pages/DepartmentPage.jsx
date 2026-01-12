import React from "react";
import DepartmentsBanner from "../components/DepartmentsBanner";
import ServiceDetail from "../components/ServiceDetail";
import AboutSection1 from "../components/AboutSection1";
import WaterInfo from "../components/ChemicalInfo";
import BiologicalInfo from "../components/BiologicalInfo";
import AtmosphericPollutionInfo from "../components/AtmosphericPollutionInfo";
import PollutionEnvironmentInfo from "../components/PollutionEnvironmentInfo.JSX";
import ServiceGrid from "../components/ServiceGrid";
import FeatureHoverSection from "../components/FeatureHoverSection";


export default function DepartmentPage() {
  return (
    <>
    <DepartmentsBanner/>
    <ServiceDetail/>
    <ServiceGrid/>
    {/* <WaterInfo/>
    <BiologicalInfo/>
    <AtmosphericPollutionInfo/>
    <PollutionEnvironmentInfo/> */}

    <FeatureHoverSection/>
    </>
  );
}
