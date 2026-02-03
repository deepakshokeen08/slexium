"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { name: "How It Works", href: "#how-it-works" },
        { name: "AI Agents", href: "#ai-agents" },
        { name: "Pricing", href: "#pricing" },
        { name: "Coverage", href: "#coverage" },
        { name: "Blog", href: "/blog" },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-screen ${isScrolled
                ? "bg-black/95 backdrop-blur-sm border-b border-white/10"
                : "bg-transparent"
                }`}
            style={{ maxWidth: "100vw", overflow: "hidden" }}
        >
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8 w-full box-border">
                <div className="flex items-center justify-between h-16 lg:h-24">
                    {/* Logo & Descriptor */}
                    <div className="flex items-center gap-4">
                        <Link href="/" className="flex items-center gap-2 relative z-50">
                            <Logo variant="light" size="sm" />
                        </Link>
                        <span className="hidden lg:block text-[10px] font-medium tracking-wide border-l border-white/20 pl-4 uppercase text-white/60">
                            AI-Powered Growth Platform for Dental Practices
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-4 lg:gap-10">
                        <div className="flex items-center gap-0.5 lg:gap-1">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="px-2 lg:px-5 py-2 text-gray-300 hover:text-[#FCA311] transition-all text-[10px] lg:text-sm font-bold uppercase tracking-wider whitespace-nowrap"
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <div className="flex-shrink-0">
                            <a
                                href="#pricing"
                                className="inline-flex items-center justify-center bg-[#FCA311] text-black px-4 lg:px-8 py-2 lg:py-3.5 rounded-full font-black uppercase tracking-widest text-[10px] lg:text-xs hover:bg-white transition-all hover:scale-105 shadow-xl shadow-[#FCA311]/20 whitespace-nowrap"
                            >
                                Get Started Free
                            </a>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden text-white p-2 hover:bg-white/5 rounded-lg transition-colors"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-black/95 border-t border-white/10">
                        <div className="px-4 py-6 space-y-4">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="block text-gray-300 hover:text-[#FCA311] transition-colors text-lg"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </a>
                            ))}
                            <a
                                href="#pricing"
                                className="block w-full bg-[#FCA311] text-black px-6 py-3 rounded-lg font-semibold text-center hover:bg-[#FCA311]/90 transition-all"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Get Started Free
                            </a>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
