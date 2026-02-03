"use client";

import { useEffect } from "react";
import Hero from "@/components/sections/Hero";
import AboutUs from "@/components/sections/AboutUs";

import RevenueLeaks from "@/components/sections/RevenueLeaks";
import ROICalculator from "@/components/sections/ROICalculator";
import SolutionOverview from "@/components/sections/SolutionOverview";
import AIAgents from "@/components/sections/AIAgents";

import Comparison from "@/components/sections/Comparison";
import HowItWorks from "@/components/sections/HowItWorks";
import Features from "@/components/sections/Features";
import Testimonials from "@/components/sections/Testimonials";
import WhoWeServe from "@/components/sections/WhoWeServe";
import BlogPreview from "@/components/sections/BlogPreview";
import Pricing from "@/components/sections/Pricing";
import TechnologyStack from "@/components/sections/TechnologyStack";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import FloatingSpeedDial from "@/components/FloatingSpeedDial";

function HomeContent() {
  // Handle hash navigation on page load
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const sectionId = hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, []);

  return (
    <>
      <main className="min-h-screen bg-black">
        <Hero />
        <AboutUs />

        <RevenueLeaks />
        <ROICalculator />
        <SolutionOverview />
        <AIAgents />

        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <TechnologyStack />
        <WhoWeServe />
        <Comparison />
        <BlogPreview />

        <FAQ />


        <CTA />
        <FloatingSpeedDial />
      </main>
    </>
  );
}

export default function Home() {
  return (
    <HomeContent />
  );
}
