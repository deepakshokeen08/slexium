"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

import { useState } from "react";
import { useQuery } from "@/hooks/useQuery";

const faqs = [
  {
    question: "How long before we see ROI?",
    answer: "Most dental practices see positive ROI within 4–6 weeks. One recovered implant case ($6K–$15K) pays for the entire system. We provide a 90-day money-back guarantee because we're confident in the results."
  },
  {
    question: "Will this integrate with my existing practice management software?",
    answer: "Yes. We integrate with Dentrix, Open Dental, Eaglesoft, Curve, and other major platforms. If you use a less common system, we can set up custom integrations within 48 hours at no extra cost."
  },
  {
    question: "How much AI training or technical setup is required from my team?",
    answer: "Zero. We handle everything—API setup, data migration, AI configuration, and staff training. You get a dedicated onboarding specialist who works with your team for the first 4 weeks. Most practices are fully operational in 72 hours."
  },
  {
    question: "Is patient data secure? Are we HIPAA compliant?",
    answer: "100% HIPAA compliant. We use enterprise-grade encryption, secure servers in the US, and comply with all dental industry regulations. Your data never leaves our secure infrastructure, and we conduct quarterly security audits."
  },
  {
    question: "Can we cancel anytime if it's not working?",
    answer: "Yes. No long-term contracts. Month-to-month billing. If you're not seeing results after 90 days, we refund your setup fees. But 94% of our clients stay because the ROI is undeniable."
  },
  {
    question: "What if we already have a receptionist and scheduling person?",
    answer: "Perfect. They're your bottleneck anyway. Slexium removes the repetitive work—after-hours calls, follow-ups, scheduling gaps. Your team focuses on what humans do best: building relationships and complex problem-solving. Most practices redeploy staff to high-value tasks instead of hiring more."
  },
  {
    question: "Do you work with multi-location practices?",
    answer: "Yes. Our Elite plan is built for multi-location practices. Centralized dashboard, cross-location patient insights, and AI agents that understand your entire network. We currently support practices with 1–50 locations."
  },
  {
    question: "What happens if the AI makes a mistake or says something wrong to a patient?",
    answer: "Our AI is trained specifically for dentistry—it knows treatment protocols, compliance rules, and how to handle escalations. But it's not 100% infallible (no system is). That's why we built human override: your team can always jump in, correct the AI, and learn from it. Our AI improves from each interaction."
  }
];

export default function FAQ() {
  const { openQuery } = useQuery();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // FAQ Schema for SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section id="faq" className="py-12 lg:py-24 bg-black relative overflow-hidden w-full box-border">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#FCA311]/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-[#FCA311]/10 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full box-border">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8 lg:mb-16"
          >
            <p className="text-xs lg:text-sm tracking-[0.3em] uppercase text-[#FCA311] font-semibold mb-2 lg:mb-4">
              Questions?
            </p>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-white mb-2 lg:mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-[10px] sm:text-sm md:text-base lg:text-base text-gray-400 max-w-2xl mx-auto">
              Everything you need to know about implementing Slexium in your practice.
            </p>
          </motion.div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-[#0a0a0a] to-[#111] border border-white/10 rounded-2xl overflow-hidden hover:border-[#FCA311]/40 transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-3 py-2.5 lg:px-8 lg:py-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors duration-200"
                >
                  <span className="text-xs md:text-base lg:text-lg font-bold text-white pr-4">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown
                      size={20}
                      className="text-[#FCA311]"
                      strokeWidth={2.5}
                    />
                  </motion.div>
                </button>

                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: openIndex === index ? "auto" : 0,
                    opacity: openIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-3 py-2.5 lg:px-8 lg:py-6 bg-black/40 border-t border-white/10">
                    <p className="text-xs md:text-sm lg:text-base text-gray-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Footer CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-8 lg:mt-16"
          >
            <p className="text-xs lg:text-base text-gray-400 mb-2 lg:mb-4">
              Still have questions? Our team is here to help.
            </p>
            <motion.button
              onClick={openQuery}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-4 py-1.5 lg:px-8 lg:py-3 bg-white/10 text-[#FCA311] rounded-full font-bold text-xs lg:text-sm hover:bg-[#FCA311]/20 transition-all duration-300 border border-[#FCA311]/30 hover:border-[#FCA311]/60"
            >
              Contact Support
            </motion.button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
