"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Github, Linkedin, Instagram } from "lucide-react";
import { motion } from "framer-motion";
import { useBooking } from "@/hooks/useBooking";
import { useQuery } from "@/hooks/useQuery";
import { Logo } from "./Logo";

// Custom X Icon component
const XIcon = ({ size = 20, className = "" }: { size?: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default function Footer() {
  const { openQuery } = useQuery();
  const { openBooking } = useBooking();
  const pathname = usePathname();
  const router = useRouter();
  const isHomePage = pathname === "/";

  // Newsletter State
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribeStatus, setSubscribeStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setIsSubscribing(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, isNewsletter: true }),
      });

      if (response.ok) {
        setSubscribeStatus("success");
        setEmail("");
        setTimeout(() => setSubscribeStatus("idle"), 5000);
      } else {
        setSubscribeStatus("error");
      }
    } catch (error) {
      setSubscribeStatus("error");
    } finally {
      setIsSubscribing(false);
    }
  };

  type FooterItem = {
    name: string;
    href?: string;
    action?: () => void;
    section?: string;
  };

  const handleFooterClick = (e: React.MouseEvent<HTMLAnchorElement>, item: FooterItem) => {
    if (item.section) {
      e.preventDefault();

      if (isHomePage) {
        // On homepage: smooth scroll to section
        const element = document.getElementById(item.section);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else if (item.href) {
        // On other pages: navigate to homepage with hash
        window.location.href = item.href;
      }
    }
  };

  const footerData: Record<string, FooterItem[]> = {
    platform: [
      { name: "AI Agents", href: "/#ai-agents", section: "ai-agents" },
      { name: "Solutions", href: "/#features", section: "features" },
      { name: "How It Works", href: "/#how-it-works", section: "how-it-works" },
      { name: "Pricing", href: "/#pricing", section: "pricing" },
    ],
    resources: [
      { name: "ROI Calculator", href: "/#roi-calculator", section: "roi-calculator" },
      { name: "Testimonials", href: "/#testimonials", section: "testimonials" },
      { name: "Blog & Insights", href: "/blog" },
      { name: "FAQ", href: "/#faq", section: "faq" },
    ],
    company: [
      { name: "About Us", href: "/#about", section: "about" },
      { name: "Book a Demo", action: openBooking },
      { name: "Contact Us", action: openQuery },
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms of Service", href: "/terms-of-service" },
    ],
  };

  return (
    <footer id="main-footer" className="bg-[#F6E9C7] text-black relative pt-6 lg:pt-4 border-t border-black/5 flex flex-col">

      {/* 1. Main Content - Cream Background */}
      <div className="container-premium relative z-10 px-6 mx-auto mb-2 lg:mb-1 flex-grow-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">

          {/* Brand Column - Compact & Refined Spacing */}
          <div className="lg:col-span-4 space-y-6 lg:space-y-4 pr-0 lg:pr-8 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="space-y-4 flex flex-col items-center lg:items-start">
              <Link href="/" className="inline-block relative group">
                <Logo variant="dark" size="md" />
              </Link>
              <p className="text-black/70 text-sm md:text-sm lg:text-base max-w-[320px] leading-relaxed font-medium">
                AI-powered automation platform helping dental practices recover <span className="text-black font-bold">$10K-$25K monthly</span> from existing patient files.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-2 flex flex-col items-center lg:items-start">
              <div className="text-sm">
                <a href="mailto:hello@slexium.com" className="text-black/70 hover:text-black transition-colors font-semibold">
                  hello@slexium.com
                </a>
              </div>
              <div className="text-sm">
                <a href="mailto:support@slexium.com" className="text-black/70 hover:text-black transition-colors font-semibold">
                  support@slexium.com
                </a>
              </div>
            </div>

            {/* Newsletter - Tighter Gap */}
            <div className="space-y-3 w-full flex flex-col items-center lg:items-start">
              <h4 className="text-[10px] lg:text-xs font-bold uppercase tracking-[0.2em] text-black/40">
                {subscribeStatus === "success" ? "Thanks for subscribing!" : "Get Growth Insights Weekly"}
              </h4>
              <form onSubmit={handleSubscribe} className="flex gap-2 w-full max-w-[320px]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={subscribeStatus === "success" ? "Check your inbox!" : "Enter your email"}
                  disabled={isSubscribing || subscribeStatus === "success"}
                  className="bg-black/[0.03] backdrop-blur-sm border border-black/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-black/30 transition-all w-full text-black placeholder:text-black/40 disabled:opacity-50"
                  required
                />
                <button
                  type="submit"
                  disabled={isSubscribing || subscribeStatus === "success"}
                  className="bg-black text-white rounded-xl px-4 hover:bg-zinc-800 transition-all shadow-xl hover:shadow-black/20 flex items-center justify-center disabled:opacity-50 active:scale-95"
                >
                  <ArrowRight size={18} className={isSubscribing ? "animate-pulse" : ""} />
                </button>
              </form>
              {subscribeStatus === "error" && (
                <p className="text-xs text-red-500 font-bold">Failed. Try again.</p>
              )}
            </div>
          </div>

          {/* Links Grid - Strict 4-Column Structure */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 items-start py-8 lg:py-0 text-center lg:text-left">

            {/* Column 1: Platform */}
            <div className="space-y-1 lg:space-y-1">
              <h4 className="font-bold text-sm lg:text-base text-black">Platform</h4>
              <ul className="space-y-1.5">
                {footerData.platform.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href!}
                      onClick={(e) => handleFooterClick(e, item)}
                      className="group flex items-center justify-center lg:justify-start gap-2 text-black/70 hover:text-black transition-colors text-xs lg:text-sm font-medium"
                    >
                      <span className="hidden lg:flex w-0 overflow-hidden group-hover:w-3 transition-all duration-300 text-black">
                        <ArrowRight size={10} />
                      </span>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Resources */}
            <div className="space-y-1 lg:space-y-1">
              <h4 className="font-bold text-sm lg:text-base text-black">Resources</h4>
              <ul className="space-y-1.5">
                {footerData.resources.map((item) => (
                  <li key={item.name}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        onClick={(e) => handleFooterClick(e, item)}
                        className="group flex items-center justify-center lg:justify-start gap-2 text-black/70 hover:text-black transition-colors text-xs lg:text-sm font-medium"
                      >
                        <span className="hidden lg:flex w-0 overflow-hidden group-hover:w-3 transition-all duration-300 text-black">
                          <ArrowRight size={10} />
                        </span>
                        {item.name}
                      </Link>
                    ) : (
                      <button onClick={item.action} className="group flex items-center justify-center lg:justify-start gap-2 text-black/70 hover:text-black transition-colors text-xs lg:text-sm font-medium w-full">
                        <span className="hidden lg:flex w-0 overflow-hidden group-hover:w-3 transition-all duration-300 text-black">
                          <ArrowRight size={10} />
                        </span>
                        {item.name}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Company (Top Level) */}
            <div className="space-y-1 lg:space-y-1">
              <h4 className="font-bold text-sm lg:text-base text-black">Company</h4>
              <ul className="space-y-1.5">
                {footerData.company.map((item) => (
                  <li key={item.name}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        onClick={(e) => handleFooterClick(e, item)}
                        className="group flex items-center justify-center lg:justify-start gap-2 text-black/70 hover:text-black transition-colors text-xs lg:text-sm font-medium"
                      >
                        <span className="hidden lg:flex w-0 overflow-hidden group-hover:w-3 transition-all duration-300 text-black">
                          <ArrowRight size={10} />
                        </span>
                        {item.name}
                      </Link>
                    ) : (
                      <button onClick={item.action} className="group flex items-center justify-center lg:justify-start gap-2 text-black/70 hover:text-black transition-colors text-xs lg:text-sm font-medium w-full">
                        <span className="hidden lg:flex w-0 overflow-hidden group-hover:w-3 transition-all duration-300 text-black">
                          <ArrowRight size={10} />
                        </span>
                        {item.name}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Follow Us */}
            <div className="space-y-1 lg:space-y-1">
              <h4 className="font-bold text-sm lg:text-base text-black">Follow Us</h4>
              <div className="flex flex-col gap-1.5 lg:gap-2 items-center lg:items-start">
                <Link href="https://x.com/slexium84357?s=21" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-black/70 hover:text-black transition-all group">
                  <XIcon size={14} className="text-black group-hover:scale-110 transition-transform" />
                  <span className="text-xs lg:text-sm font-medium">X (Twitter)</span>
                </Link>
                <Link href="https://www.instagram.com/slexium?igsh=MWJ5anB2aWNka2hwZw%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-black/70 hover:text-black transition-all group">
                  <Instagram size={14} className="text-black group-hover:scale-110 transition-transform" />
                  <span className="text-xs lg:text-sm font-medium">Instagram</span>
                </Link>
                <Link href="https://www.linkedin.com/company/slexium/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-black/70 hover:text-black transition-all group">
                  <Linkedin size={14} className="text-black group-hover:scale-110 transition-transform" />
                  <span className="text-xs lg:text-sm font-medium">LinkedIn</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 2. Black Bottom Section */}
      <div className="relative w-full bg-black text-[#F6E9C7] pt-4 lg:pt-4 pb-2">

        {/* Copyright Line */}
        <div className="container-premium px-6 mx-auto mb-2 lg:mb-2 text-center">
          <p className="text-[10px] lg:text-xs text-[#F6E9C7]/60 font-medium">
            © {new Date().getFullYear()} Slexium Systems. All rights reserved.
          </p>
        </div>

        {/* Massive Brand Footer - Cream Color on Black */}
        <div className="relative w-full overflow-hidden leading-none select-none">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <h1 className="text-[12vw] sm:text-[12vw] md:text-[16vw] lg:text-[16vw] font-black tracking-tighter text-[#F6E9C7] transition-opacity duration-700 ease-out hover:opacity-90">
              SLEXIUM
            </h1>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
