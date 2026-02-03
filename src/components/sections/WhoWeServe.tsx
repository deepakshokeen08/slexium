"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Clock, Shield } from "lucide-react";
import { useQuery } from "@/hooks/useQuery";

export default function WhoWeServe() {
  const { openQuery } = useQuery();

  const cities = [
    { name: "New York", state: "NY", region: "East" },
    { name: "Charlotte", state: "NC", region: "East" },
    { name: "Miami", state: "FL", region: "East" },
    { name: "Nashville", state: "TN", region: "Central" },
    { name: "Chicago", state: "IL", region: "Central" },
    { name: "Austin", state: "TX", region: "Central" },
    { name: "Dallas", state: "TX", region: "Central" },
    { name: "Denver", state: "CO", region: "West" },
    { name: "Phoenix", state: "AZ", region: "West" },
    { name: "San Diego", state: "CA", region: "West" },
    { name: "Los Angeles", state: "CA", region: "West" },
    { name: "Houston", state: "TX", region: "Central" },
  ];

  const mapCoordinates = [
    { city: "Los Angeles", x: "17%", y: "47%" },
    { city: "San Diego", x: "15%", y: "54%" },
    { city: "Phoenix", x: "20%", y: "57%" },
    { city: "Denver", x: "35%", y: "42%" },
    { city: "Dallas", x: "47%", y: "54%" },
    { city: "Austin", x: "48%", y: "60%" },
    { city: "Chicago", x: "58%", y: "35%" },
    { city: "Nashville", x: "60%", y: "52%" },
    { city: "Charlotte", x: "70%", y: "52%" },
    { city: "New York", x: "82%", y: "32%" },
    { city: "Miami", x: "73%", y: "73%" },
    { city: "New York East", x: "85%", y: "42%" },
  ];

  return (
    <section id="coverage" className="relative bg-black py-4 lg:py-24 overflow-hidden w-full box-border">
      {/* Background gradients */}
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-[#FCA311]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full box-border">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-2 lg:space-y-4 mb-8 lg:mb-16 max-w-7xl mx-auto"
        >
          <span className="text-[10px] lg:text-xs font-bold uppercase tracking-widest mb-2 lg:mb-4 block text-[#FCA311]">
            US Coast-to-Coast Coverage
          </span>
          <h2 className="text-base sm:text-2xl md:text-3xl lg:text-5xl font-black text-white tracking-tight">
            Powering Dental Practices <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FCA311] to-[#ffb02e]">Nationwide.</span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 md:grid-cols-3 gap-2 lg:gap-6 max-w-3xl mx-auto mb-8 lg:mb-16 px-2 lg:px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#0a0a0a] border border-white/10 rounded-lg lg:rounded-xl p-2 lg:p-4 text-center hover:border-[#FCA311]/30 transition-colors"
          >
            <div className="w-6 h-6 lg:w-10 lg:h-10 bg-[#FCA311]/10 rounded-lg lg:rounded-xl flex items-center justify-center mx-auto mb-1 lg:mb-3">
              <MapPin className="text-[#FCA311]" size={12} />
            </div>
            <div className="text-sm lg:text-2xl font-black text-white mb-0 lg:mb-1">12</div>
            <p className="text-gray-400 font-medium text-[8px] lg:text-sm">Major Cities</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-[#0a0a0a] border border-white/10 rounded-lg lg:rounded-xl p-2 lg:p-4 text-center hover:border-[#FCA311]/30 transition-colors"
          >
            <div className="w-6 h-6 lg:w-10 lg:h-10 bg-[#FCA311]/10 rounded-lg lg:rounded-xl flex items-center justify-center mx-auto mb-1 lg:mb-3">
              <Clock className="text-[#FCA311]" size={12} />
            </div>
            <div className="text-sm lg:text-2xl font-black text-white mb-0 lg:mb-1">24/7</div>
            <p className="text-gray-400 font-medium text-[8px] lg:text-sm">AI Active</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-[#0a0a0a] border border-white/10 rounded-lg lg:rounded-xl p-2 lg:p-4 text-center hover:border-[#FCA311]/30 transition-colors"
          >
            <div className="w-6 h-6 lg:w-10 lg:h-10 bg-[#FCA311]/10 rounded-lg lg:rounded-xl flex items-center justify-center mx-auto mb-1 lg:mb-3">
              <Shield className="text-[#FCA311]" size={12} />
            </div>
            <div className="text-sm lg:text-2xl font-black text-white mb-0 lg:mb-1">100%</div>
            <p className="text-gray-400 font-medium text-[8px] lg:text-sm">US-Based</p>
          </motion.div>
        </div>

        {/* Compact Map with Modern Design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mb-4 lg:mb-16"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0a] p-2 md:p-4">
            {/* Map Container */}
            <div className="relative w-full aspect-[16/9] bg-[#111] rounded-2xl overflow-hidden border border-white/5">
              <Image
                src="/usa-map.jpeg"
                alt="USA Map - Dental Practice Locations"
                fill
                className="object-cover opacity-40 grayscale"
                sizes="(max-width: 768px) 100vw, 800px"
              />

              {/* Animated pulse overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FCA311]/5 via-transparent to-transparent" />

              {/* City markers - Modern yellow dots */}
              {mapCoordinates.map((city, idx) => (
                <motion.div
                  key={idx}
                  className="absolute"
                  style={{
                    left: city.x,
                    top: city.y,
                    transform: "translate(-50%, -50%)",
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                >
                  {/* Pulsing glow */}
                  <motion.div
                    className="absolute inset-0 w-8 h-8 -translate-x-1/2 -translate-y-1/2"
                    animate={{
                      scale: [1, 1.8, 1],
                      opacity: [0.3, 0, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: idx * 0.1,
                    }}
                  >
                    <div className="w-full h-full rounded-full bg-[#FCA311]" />
                  </motion.div>

                  {/* Main dot */}
                  <motion.div
                    className="relative w-3 h-3 rounded-full bg-[#FCA311] shadow-[0_0_15px_rgba(252,163,17,0.6)]"
                    whileHover={{ scale: 1.5 }}
                  />

                  {/* City name on hover */}
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1 bg-black/90 border border-[#FCA311]/40 rounded-full whitespace-nowrap z-20"
                  >
                    <span className="text-xs font-bold text-[#FCA311]">{city.city}</span>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Cities Grid */}
        <div className="grid grid-cols-4 md:grid-cols-4 lg:grid-cols-4 gap-1 lg:gap-4 max-w-5xl mx-auto mb-8 lg:mb-16">
          {cities.map((city, index) => (
            <div
              key={index}
              className="bg-[#0a0a0a] border border-white/10 rounded-lg lg:rounded-xl p-2 lg:p-5 hover:border-[#FCA311] transition-all group cursor-default"
            >
              <div className="flex items-start justify-between mb-1 lg:mb-3">
                <MapPin
                  className="text-[#FCA311] group-hover:scale-110 transition-transform"
                  size={12}
                />
                <span className="text-[6px] lg:text-[10px] font-bold uppercase tracking-wider text-gray-500 bg-white/5 px-1 lg:px-2 py-0.5 lg:py-1 rounded-full">{city.region}</span>
              </div>
              <h3 className="text-xs md:text-base lg:text-lg font-bold text-white mb-0 lg:mb-0.5">
                {city.name}
              </h3>
              <p className="text-gray-500 text-[8px] md:text-xs lg:text-xs font-semibold">{city.state}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <p className="text-gray-400 mb-2 lg:mb-6 font-medium text-xs lg:text-base">
            Don't see your city? We're expanding nationwide.
          </p>

          <button
            onClick={openQuery}
            className="inline-flex items-center bg-[#FCA311] text-black px-3 py-1.5 lg:px-8 lg:py-4 rounded-lg lg:rounded-xl font-bold text-[8px] lg:text-base hover:bg-[#FCA311]/90 transition-all hover:scale-105 shadow-lg shadow-[#FCA311]/20"
          >
            Check Availability in Your Area
          </button>
        </div>
      </div>
    </section>
  );
}
