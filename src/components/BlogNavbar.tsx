"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@/hooks/useQuery";
import { Logo } from "./Logo";

export default function BlogNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { openQuery } = useQuery();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "AI Agents", href: "/#ai-agents" },
    { name: "Pricing", href: "/#pricing" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <motion.nav
      className="fixed w-full top-0 z-50 bg-[#F6E9C7] shadow-md border-b border-black/10 py-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container-premium flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <Link href="/" className="relative z-50 group">
            <Logo variant="dark" size="sm" />
          </Link>
          <span className="hidden lg:block text-[10px] font-medium tracking-wide border-l pl-4 uppercase text-black/60 border-black/20">
            AI-Powered Growth Platform for Dental Practices
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-1">
          <div className="flex rounded-full p-1 border backdrop-blur-sm mr-4 bg-black/5 border-black/5">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative px-5 py-2 text-sm font-medium transition-colors text-black/70 hover:text-black"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <motion.button
            className="group relative px-6 py-2.5 text-sm font-bold rounded-full overflow-hidden bg-black text-white"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openQuery}
          >
            <span className="relative z-10 flex items-center gap-1">
              Get Free Analysis
              <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-zinc-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden relative z-50 p-2 text-black"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-[#F6E9C7] z-40 flex items-center justify-center md:hidden"
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((item, i) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-black text-black hover:text-[#FCA311] transition-all"
                >
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                  >
                    {item.name}
                  </motion.span>
                </Link>
              ))}
              <motion.button
                className="bg-black text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-zinc-800 transition"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                onClick={() => {
                  openQuery();
                  setIsOpen(false);
                }}
              >
                Get Free Analysis
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
