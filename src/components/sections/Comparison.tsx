"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { X, Check } from "lucide-react";

export default function ComparisonSection() {
  return (
    <section id="comparison" className="relative bg-black py-12 lg:py-24 overflow-hidden w-full box-border">
      {/* Background gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-amber-500/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-pink-500/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container-premium relative z-10 max-w-7xl px-8 w-full box-border">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-2 lg:space-y-4 mb-8 lg:mb-16"
        >
          <p className="text-[10px] md:text-sm lg:text-sm tracking-[0.3em] uppercase text-[#FCA311] font-semibold">
            The Transformation
          </p>
          <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-5xl font-black text-white leading-tight">
            Chaos vs Automation
          </h2>
          <p className="text-[10px] md:text-base lg:text-lg text-[#9ca3af] max-w-2xl mx-auto">
            See how AI transforms your practice from manual chaos to fully automated.
          </p>
        </motion.div>

        {/* Side by Side Comparison */}
        <div className="grid grid-cols-2 lg:grid-cols-2 gap-2 lg:gap-8 mb-6 lg:mb-12">
          {/* BEFORE - CHAOS */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-1 lg:space-y-4"
          >
            {/* Label Above */}
            <div className="flex items-center gap-1 lg:gap-3">
              <div className="flex items-center gap-0.5 md:gap-1.5 lg:gap-2 px-2 py-0.5 md:px-3 md:py-1.5 lg:px-4 lg:py-2 bg-red-500/20 border border-red-500/40 rounded-full">
                <X className="w-2 h-2 md:w-3 md:h-3 lg:w-4 lg:h-4 text-red-400" />
                <span className="text-[6px] md:text-xs lg:text-sm font-bold text-red-300 uppercase tracking-wider">
                  Before
                </span>
              </div>
            </div>

            {/* Clean Image - 16:9 */}
            <div className="relative w-full aspect-video rounded-lg lg:rounded-2xl overflow-hidden border border-red-500/30 shadow-2xl shadow-red-500/10 group bg-black flex items-center justify-center">
              <Image
                src="/before-ai.jpg"
                alt="Before chaos - manual operations"
                fill
                className="object-contain group-hover:scale-105 transition-transform duration-700"
                priority
                quality={100}
              />
            </div>

            {/* Stats Below */}
            <div className="grid grid-cols-3 gap-1 lg:gap-3">
              <div className="bg-[#0a0a0a] border border-red-500/20 rounded-md lg:rounded-xl p-1 md:p-3 lg:p-4 text-center">
                <div className="text-[8px] md:text-lg lg:text-2xl font-black text-red-400 mb-0 lg:mb-1">Multiple</div>
                <div className="text-[6px] md:text-[8px] lg:text-[10px] text-[#666] uppercase tracking-wider">Tools</div>
              </div>
              <div className="bg-[#0a0a0a] border border-red-500/20 rounded-md lg:rounded-xl p-1 md:p-3 lg:p-4 text-center">
                <div className="text-[8px] md:text-lg lg:text-2xl font-black text-red-400 mb-0 lg:mb-1">Manual</div>
                <div className="text-[6px] md:text-[8px] lg:text-[10px] text-[#666] uppercase tracking-wider">Work</div>
              </div>
              <div className="bg-[#0a0a0a] border border-red-500/20 rounded-md lg:rounded-xl p-1 md:p-3 lg:p-4 text-center">
                <div className="text-[8px] md:text-lg lg:text-2xl font-black text-red-400 mb-0 lg:mb-1">Errors</div>
                <div className="text-[6px] md:text-[8px] lg:text-[10px] text-[#666] uppercase tracking-wider">Prone</div>
              </div>
            </div>
          </motion.div>

          {/* AFTER - AUTOMATED */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-1 lg:space-y-4"
          >
            {/* Label Above */}
            <div className="flex items-center gap-1 lg:gap-3">
              <div className="flex items-center gap-0.5 md:gap-1.5 lg:gap-2 px-2 py-0.5 md:px-3 md:py-1.5 lg:px-4 lg:py-2 bg-gradient-to-r from-[#FCA311]/20 to-[#ec4899]/20 border border-[#FCA311]/40 rounded-full">
                <Check className="w-2 h-2 md:w-3 md:h-3 lg:w-4 lg:h-4 text-[#FCA311]" />
                <span className="text-[6px] md:text-xs lg:text-sm font-bold text-[#FCA311] uppercase tracking-wider">
                  After
                </span>
              </div>
            </div>

            {/* Clean Image - 16:9 */}
            <div className="relative w-full aspect-video rounded-lg lg:rounded-2xl overflow-hidden border border-[#FCA311]/30 shadow-2xl shadow-[#FCA311]/10 group bg-black flex items-center justify-center">
              <Image
                src="/after-ai.jpg"
                alt="After automation - streamlined operations"
                fill
                className="object-contain group-hover:scale-105 transition-transform duration-700"
                priority
                quality={100}
              />
            </div>

            {/* Stats Below */}
            <div className="grid grid-cols-3 gap-1 lg:gap-3">
              <div className="bg-[#0a0a0a] border border-[#FCA311]/20 rounded-md lg:rounded-xl p-1 md:p-3 lg:p-4 text-center">
                <div className="text-[8px] md:text-lg lg:text-2xl font-black text-[#FCA311] mb-0 lg:mb-1">One</div>
                <div className="text-[6px] md:text-[8px] lg:text-[10px] text-[#666] uppercase tracking-wider">AI System</div>
              </div>
              <div className="bg-[#0a0a0a] border border-[#FCA311]/20 rounded-md lg:rounded-xl p-1 md:p-3 lg:p-4 text-center">
                <div className="text-[8px] md:text-lg lg:text-2xl font-black text-[#FCA311] mb-0 lg:mb-1">24/7</div>
                <div className="text-[6px] md:text-[8px] lg:text-[10px] text-[#666] uppercase tracking-wider">Automated</div>
              </div>
              <div className="bg-[#0a0a0a] border border-[#FCA311]/20 rounded-md lg:rounded-xl p-1 md:p-3 lg:p-4 text-center">
                <div className="text-[8px] md:text-lg lg:text-2xl font-black text-[#FCA311] mb-0 lg:mb-1">100%</div>
                <div className="text-[6px] md:text-[8px] lg:text-[10px] text-[#666] uppercase tracking-wider">Reliable</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Comparison Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex gap-1 lg:gap-4 justify-center flex-wrap"
        >
          <div className="bg-red-500/10 border border-red-500/30 rounded-full px-2 py-1 md:px-4 md:py-2 lg:px-6 lg:py-3 text-center">
            <p className="text-[6px] md:text-xs lg:text-sm text-red-300 font-medium">Chaos: Staff scheduling • Missed calls • No-shows</p>
          </div>
          <div className="bg-[#FCA311]/10 border border-[#FCA311]/30 rounded-full px-2 py-1 md:px-4 md:py-2 lg:px-6 lg:py-3 text-center">
            <p className="text-[6px] md:text-xs lg:text-sm text-[#FCA311] font-medium">Automated: AI handles • No missed calls • 100% reliable</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
