"use client";

import { ArrowRight, CheckCircle2, Calendar } from "lucide-react";
import InteractiveBox from "@/components/InteractiveBox";
import { useQuery } from "@/hooks/useQuery";

export default function Hero() {
  const { openQuery } = useQuery();

  return (
    <section className="relative min-h-screen flex items-center bg-black pt-20 pb-4 lg:pb-16 overflow-hidden w-full box-border">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#FCA311]/10 via-black to-black"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full box-border">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 lg:gap-12 items-start md:items-center">

          {/* Left Column: Content */}
          <div className="text-left md:col-span-3 order-1">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-[#FCA311]/10 border border-[#FCA311]/30 rounded-full px-4 py-2 mb-3 lg:mb-8">
              <span className="w-2 h-2 bg-[#FCA311] rounded-full animate-pulse"></span>
              <span className="text-[#FCA311] text-sm font-medium">
                AI Automation for Dental Practices
              </span>
            </div>

            {/* H1 - Primary Keyword */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 lg:mb-6 leading-tight">
              Stop Losing{" "}
              <span className="text-[#FCA311]">$20,000/Month</span>
              <br />
              to Missed Calls & No-Shows
            </h1>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-base text-gray-300 mb-3 lg:mb-8 leading-relaxed max-w-xl">
              10 AI agents working 24/7 to automate appointments, reactivate dormant patients, and eliminate staff burnout—without hiring a single person.
            </p>

            {/* Social Proof Stat */}
            <div className="flex items-center space-x-2 mb-4 lg:mb-10">
              <CheckCircle2 className="text-[#FCA311] flex-shrink-0" size={20} />
              <p className="text-gray-400 text-sm">
                Practices using Slexium recover{" "}
                <span className="text-white font-semibold">
                  $10,000-$25,000 monthly
                </span>{" "}
                from existing patient files
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-row items-start gap-2 sm:gap-4 mb-4 lg:mb-12">
              <a
                href="#pricing"
                className="group bg-[#FCA311] text-black px-4 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-xs sm:text-sm hover:bg-[#FCA311]/90 transition-all hover:scale-105 flex items-center gap-1 sm:gap-2 flex-1 sm:flex-initial justify-center"
              >
                <span>See Plans & Pricing</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
              </a>
              <button
                onClick={openQuery}
                className="border-2 border-white/20 text-white px-4 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-xs sm:text-sm hover:border-[#FCA311] hover:text-[#FCA311] transition-all flex-1 sm:flex-initial justify-center flex items-center gap-1 sm:gap-2"
              >
                <Calendar size={16} />
                <span className="hidden sm:inline">Book Free Revenue Audit</span>
                <span className="sm:hidden">Book Audit</span>
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-4 gap-2 lg:gap-4 pt-4 lg:pt-8 border-t border-white/5">
              <div className="p-2 lg:p-4 rounded-xl bg-[#111111] border border-white/5 hover:border-[#FCA311]/30 hover:bg-[#1A1A1A] transition-all duration-300 group">
                <div className="text-base lg:text-2xl font-bold text-[#FCA311] mb-1 group-hover:scale-110 transition-transform origin-left">24/7</div>
                <div className="text-[8px] lg:text-[10px] text-gray-500 font-medium uppercase tracking-widest">AI Availability</div>
              </div>
              <div className="p-2 lg:p-4 rounded-xl bg-[#111111] border border-white/5 hover:border-[#FCA311]/30 hover:bg-[#1A1A1A] transition-all duration-300 group">
                <div className="text-base lg:text-2xl font-bold text-[#FCA311] mb-1 group-hover:scale-110 transition-transform origin-left">10</div>
                <div className="text-[8px] lg:text-[10px] text-gray-500 font-medium uppercase tracking-widest">AI Agents</div>
              </div>
              <div className="p-2 lg:p-4 rounded-xl bg-[#111111] border border-white/5 hover:border-[#FCA311]/30 hover:bg-[#1A1A1A] transition-all duration-300 group">
                <div className="text-base lg:text-2xl font-bold text-[#FCA311] mb-1 group-hover:scale-110 transition-transform origin-left">30</div>
                <div className="text-[8px] lg:text-[10px] text-gray-500 font-medium uppercase tracking-widest">Day Setup</div>
              </div>
              <div className="p-2 lg:p-4 rounded-xl bg-[#111111] border border-white/5 hover:border-[#FCA311]/30 hover:bg-[#1A1A1A] transition-all duration-300 group">
                <div className="text-base lg:text-2xl font-bold text-[#FCA311] mb-1 group-hover:scale-110 transition-transform origin-left">100%</div>
                <div className="text-[8px] lg:text-[10px] text-gray-500 font-medium uppercase tracking-widest">HIPAA Compliant</div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual - Hidden on mobile */}
          <div className="relative h-[350px] sm:h-[450px] md:h-full lg:h-[600px] w-full md:col-span-2 perspective-1000 order-2 hidden md:block">
            {/* Dynamic Card Container */}
            <div className="relative h-full w-full rounded-3xl bg-[#111111]/50 border border-white/5 backdrop-blur-sm overflow-hidden group hover:border-[#FCA311]/20 transition-all duration-500">

              {/* Ambient Glows */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#FCA311]/10 rounded-full blur-[100px] group-hover:bg-[#FCA311]/20 transition-all duration-700"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] group-hover:bg-blue-500/20 transition-all duration-700"></div>

              {/* Scanline Effect */}
              <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:30px_30px]"></div>

              {/* 3D Content */}
              <div className="relative z-10 h-full w-full">
                <InteractiveBox />
              </div>

              {/* Corner Accents */}
              <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#FCA311]/30"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 rounded-full bg-white/10"></div>
            </div>
          </div>

        </div>
      </div>


    </section>
  );
}
