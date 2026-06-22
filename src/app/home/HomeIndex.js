"use client";

import AboutPreview from "@/components/home/AboutPreview";
import HeroSection from "@/components/home/HeroSection";
import ProcessFlow from "@/components/home/ProcessFlow";
import ServiceGrid from "@/components/home/ServiceGrid";
import TrustedPartners from "@/components/home/TrustedPartners";
import WhyChooseUs from "@/components/home/WhyChooseUs";


export default function HomeIndex() {
  return (
    <>
     <HeroSection/>
     <TrustedPartners/>
     <AboutPreview/>
     <ServiceGrid/>
     <WhyChooseUs/>
     <ProcessFlow/>
    </>
  );
}
