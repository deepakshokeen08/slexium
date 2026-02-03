"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "Honestly, we were skeptical at first. But within the first month, we recovered patients we thought were gone forever. The team didn't just implement software—they became part of our practice culture. Now my team jokes about how much easier their job is. That says everything.",
      doctor: "Dr. Marcus",
      city: "Miami, FL",
      image: "/marcus.png",
    },
    {
      quote:
        "I've never experienced customer support like this. They actually understand what we deal with every day. When I had a question at 6 PM, they answered in 15 minutes. My hygienists love using it—no training headaches. It's just... easy. And it works.",
      doctor: "Dr. Sarah",
      city: "Austin, TX",
      image: "/sarah.png",
    },
    {
      quote:
        "I've tried three different automation platforms. This one is completely different. It feels like they designed it while sitting in MY chair. The level of detail is insane. My practice is running smoother than it ever has. Worth every penny, times ten.",
      doctor: "Dr. James",
      city: "Denver, CO",
      image: "/James.png",
    },
  ];
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1] as any,
      },
    },
  };

  return (
    <section id="testimonials" className="relative bg-black py-6 lg:py-24 xl:py-32 overflow-hidden w-full box-border">
      {/* Background gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#FCA311]/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-[#FCA311]/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-2 lg:space-y-4 mb-10 lg:mb-24"
        >
          <p className="text-[10px] lg:text-sm tracking-[0.3em] uppercase text-[#FCA311] font-semibold mb-2 lg:mb-4">
            Social Proof
          </p>
          <h2 className="text-lg sm:text-3xl lg:text-5xl font-black text-white leading-tight">
            Loved by Practices <span className="text-[#FCA311]">Across America</span>
          </h2>
          <p className="text-xs sm:text-base lg:text-lg text-gray-400 max-w-3xl mx-auto">
            Real feedback from dental practice owners who've transformed their business with Slexium
          </p>
        </motion.div>

        {/* Testimonials Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto grid grid-cols-3 lg:grid-cols-3 gap-1.5 lg:gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                scale: 1.03,
                y: -8,
              }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <div className="relative group h-full">
                {/* Glowing border effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#FCA311]/20 to-[#E5A200]/20 rounded-lg lg:rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />

                {/* Card */}
                <div className="relative overflow-hidden rounded-lg lg:rounded-3xl border border-white/10 bg-gradient-to-br from-[#0a0a0a] to-[#111] hover:border-[#FCA311]/40 transition-all duration-500 h-full flex flex-col">
                  {/* Avatar Section */}
                  <div className="h-8 lg:h-32 bg-gradient-to-br from-[#FCA311]/5 to-transparent flex items-center justify-center border-b border-white/10">
                    <div className="w-6 h-6 lg:w-24 lg:h-24 rounded-full overflow-hidden shadow-lg ring-1 lg:ring-4 ring-[#FCA311]/30">
                      <Image
                        src={testimonial.image}
                        alt={`${testimonial.doctor} - ${testimonial.city} - Slexium client testimonial`}
                        width={96}
                        height={96}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-1 lg:p-8 flex flex-col flex-1">
                    {/* Star Rating */}
                    <div className="flex gap-[1px] lg:gap-1 mb-0.5 lg:mb-3 justify-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-1.5 h-1.5 lg:w-4 lg:h-4 fill-[#FCA311] text-[#FCA311]" />
                      ))}
                    </div>

                    {/* Author - Moved here */}
                    <div className="mb-1 lg:mb-5 text-center">
                      <p className="text-white font-bold text-[5px] md:text-xs lg:text-base leading-tight">
                        {testimonial.doctor}
                      </p>
                      <p className="text-gray-500 text-[4px] md:text-[10px] lg:text-sm leading-tight">
                        {testimonial.city}
                      </p>
                    </div>

                    {/* Quote Icon */}
                    <div className="mb-1 lg:mb-4 hidden sm:block">
                      <Quote className="w-2 h-2 lg:w-8 lg:h-8 text-[#FCA311] opacity-50" />
                    </div>

                    {/* Quote Text */}
                    <p className="text-[4px] md:text-xs lg:text-base text-gray-300 leading-normal lg:leading-relaxed flex-1 overflow-hidden line-clamp-4 lg:line-clamp-none">
                      "{testimonial.quote}"
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
