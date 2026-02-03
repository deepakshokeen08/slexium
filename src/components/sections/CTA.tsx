"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageSquare } from "lucide-react";
import { useBooking } from "@/hooks/useBooking";
import { useQuery } from "@/hooks/useQuery";

export default function CTA() {
  const { openBooking } = useBooking();
  const { openQuery } = useQuery();

  return (
    <section className="py-3 lg:py-10 bg-black w-full box-border">
      <div className="container-premium w-full box-border">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-1.5 lg:mb-2 text-white">Ready to Transform?</h2>
          <p className="text-xs md:text-base lg:text-base text-gray-300 max-w-2xl mx-auto mb-3 lg:mb-4 px-2">
            Join the elite circle of businesses leveraging premium solutions for exponential growth
            and unprecedented success.
          </p>

          <motion.div
            className="flex flex-row gap-1.5 lg:gap-2 justify-center items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.button
              onClick={openBooking}
              className="px-3 py-1.5 md:px-5 md:py-2.5 lg:px-5 lg:py-2.5 bg-gradient-to-r from-[#FCA311] to-[#E5A200] text-black text-xs md:text-sm lg:text-sm font-semibold rounded-lg hover:from-black hover:to-black hover:text-[#FCA311] transition-premium flex items-center gap-1 lg:gap-2 shadow-premium border-2 border-transparent hover:border-[#FCA311]"
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Your Consultation
              <ArrowRight size={14} className="md:w-4 md:h-4 lg:w-4 lg:h-4" />
            </motion.button>

            <motion.button
              onClick={openQuery}
              className="px-3 py-1.5 md:px-5 md:py-2.5 lg:px-5 lg:py-2.5 border-2 border-white text-white text-xs md:text-sm lg:text-sm font-semibold rounded-lg hover:bg-white hover:text-black transition-premium flex items-center gap-1 lg:gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Query Form
              <MessageSquare size={14} className="md:w-4 md:h-4 lg:w-4 lg:h-4" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
