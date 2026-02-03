"use client";

import { motion } from "framer-motion";
import {
  PhoneMissed,
  CalendarX,
  Users,
  CalendarOff,
  UserX,
  Globe,
} from "lucide-react";

const problems = [
  {
    title: "Missed Calls",
    stat: "40% of calls go to voicemail",
    line: "Lost patients daily",
    icon: PhoneMissed,
  },
  {
    title: "No-Shows",
    stat: "30% cancellation rate",
    line: "Empty chairs, wasted time",
    icon: CalendarX,
  },
  {
    title: "Staff Burnout",
    stat: "Manual work overload",
    line: "High turnover, errors",
    icon: Users,
  },
  {
    title: "Dead Schedules",
    stat: "Gaps never fill",
    line: "Revenue evaporates",
    icon: CalendarOff,
  },
  {
    title: "Inactive Patients",
    stat: "6,000+ patients forgotten",
    line: "$2M sitting untouched",
    icon: UserX,
  },
  {
    title: "Weak Online Presence",
    stat: "Poor reviews, outdated site",
    line: "New patients go elsewhere",
    icon: Globe,
  },
];

export default function ProblemSection() {
  return (
    <section id="problems" className="relative bg-black py-24 overflow-hidden w-full box-border">
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(252,163,17,0.04),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(236,72,153,0.04),transparent_50%)]" />

      <div className="container-premium relative z-10 max-w-7xl px-8 w-full box-border">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-[#FCA311] font-semibold mb-4">
            Practice Revenue Leaks
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white mb-5">
            The hidden leaks draining your practice
          </h2>
          <p className="text-xs sm:text-base lg:text-lg text-[#9ca3af] max-w-none md:whitespace-nowrap">
            Small leaks compound into massive losses across calls, schedules, staff, and retention.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative rounded-2xl p-6 bg-black border border-white/10 hover:border-[#FCA311]/50 transition-all duration-500"
                style={{
                  boxShadow:
                    "0 20px 60px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(252, 163, 17, 0.04)",
                }}
              >
                <div className="relative z-10 flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl flex items-center justify-center bg-zinc-900 border border-white/5 group-hover:border-[#FCA311] transition-all duration-500">
                    <Icon className="h-6 w-6 text-[#FCA311] transition-colors duration-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white group-hover:text-[#FCA311] mb-1 transition-colors duration-500">
                      {problem.title}
                    </h3>
                    <p className="text-sm text-[#E5E5E5] group-hover:text-white mb-2 transition-colors duration-500">
                      {problem.stat}
                    </p>
                    <p className="text-sm text-[#9ca3af] group-hover:text-[#9ca3af]/80 transition-colors duration-500">= {problem.line}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 flex justify-center"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-[#FCA311]/30 bg-[#0d0d0d] px-6 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FCA311]" />
            <p className="text-xs sm:text-base text-white">
              Every leak compounds. Together, they cost you
              <span className="text-[#FCA311] font-semibold"> $200K–$500K annually.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
