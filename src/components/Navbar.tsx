"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@/hooks/useQuery";
import { Logo } from "./Logo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { openQuery } = useQuery();
  const pathname = usePathname();
  const router = useRouter();
  const isHomePage = pathname === "/";

  // Scroll handler for dynamic styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "How It Works", href: "/#how-it-works", section: "how-it-works" },
    { name: "AI Agents", href: "/#ai-agents", section: "ai-agents" },
    { name: "Pricing", href: "/#pricing", section: "pricing" },
    { name: "Blog", href: "/blog", section: null },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: typeof navLinks[0]) => {
    if (link.section) {
      e.preventDefault();

      if (isHomePage) {
        // On homepage: smooth scroll to section
        const element = document.getElementById(link.section);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        // On other pages: navigate to homepage with hash
        window.location.href = link.href;
      }
    }
  };

  return (
    <motion.nav
      className={`fixed w-screen left-0 right-0 top-0 z-50 transition-all duration-500 border-b ${scrolled
        ? "bg-[#F6E9C7] shadow-lg border-black/10 py-4"
        : "bg-transparent border-transparent py-6"
        }`}
      style={{ maxWidth: "100vw", overflow: "hidden" }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container-premium flex justify-between items-center w-full box-border">
        {/* Logo & Descriptor */}
        <div className="flex items-center gap-4">
          <Link href="/" className="relative z-50 group">
            <Logo variant={scrolled ? "dark" : "light"} size="sm" />
          </Link>
          <span className={`hidden md:block text-[10px] font-medium tracking-wide border-l pl-4 uppercase ${scrolled ? "text-black/60 border-black/20" : "text-white/60 border-white/20"
            }`}>
            AI-Powered Growth Platform for Dental Practices
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-4 lg:gap-8">
          <div className={`flex rounded-full p-1 border backdrop-blur-sm transition-colors ${scrolled ? "bg-black/5 border-black/5" : "bg-white/5 border-white/5"
            }`}>
            {navLinks.map((item, i) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`relative px-4 lg:px-6 py-2 text-sm font-medium transition-colors whitespace-nowrap ${scrolled ? "text-black/70 hover:text-black" : "text-gray-300 hover:text-white"
                  }`}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {hoveredIndex === i && (
                  <motion.div
                    layoutId="navbar-hover"
                    className={`absolute inset-0 rounded-full ${scrolled ? "bg-black/10" : "bg-white/10"
                      }`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </Link>
            ))}
          </div>

          <motion.button
            className={`group relative px-6 lg:px-8 py-2.5 text-sm font-bold rounded-full overflow-hidden transition-colors flex-shrink-0 whitespace-nowrap ${scrolled ? "bg-black text-white" : "bg-white text-black"
              }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openQuery}
          >
            <span className="relative z-10 flex items-center gap-2">
              Get Free Analysis
              <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </span>
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${scrolled ? "bg-zinc-800" : "bg-gradient-to-r from-[#FCA311] to-[#E5A200]"
              }`} />
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`md:hidden relative z-50 p-2 transition-colors ${scrolled ? "text-black" : "text-white"
            }`}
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
                  onClick={(e) => {
                    handleNavClick(e, item);
                    setIsOpen(false);
                  }}
                  className="text-4xl font-black text-black hover:text-white transition-all"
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
                className="mt-8 px-8 py-4 bg-black text-white font-bold text-xl rounded-full"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                onClick={() => {
                  setIsOpen(false);
                  openQuery();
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
