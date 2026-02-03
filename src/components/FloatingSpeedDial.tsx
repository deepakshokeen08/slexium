"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MessageSquare, X } from "lucide-react";
import { useBooking } from "@/hooks/useBooking";
import { useQuery } from "@/hooks/useQuery";

const actions = [
    {
        icon: Phone,
        label: "Book Call",
        id: "booking",
        hoverColor: "hover:text-emerald-400 hover:border-emerald-500/50",
        hoverBg: "hover:shadow-[0_0_20px_rgba(52,211,153,0.3)]",
    },
    {
        icon: MessageSquare,
        label: "Send Message",
        id: "message",
        hoverColor: "hover:text-cyan-400 hover:border-cyan-500/50",
        hoverBg: "hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]",
    },
    {
        icon: Mail,
        label: "Email Us",
        id: "email",
        hoverColor: "hover:text-blue-400 hover:border-blue-500/50",
        hoverBg: "hover:shadow-[0_0_20px_rgba(96,165,250,0.3)]",
    },
];

export default function FloatingSpeedDial() {
    const { openBooking } = useBooking();
    const { openQuery } = useQuery();
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(!entry.isIntersecting);
            },
            { threshold: 0.1 }
        );

        const footer = document.getElementById("main-footer");
        if (footer) {
            observer.observe(footer);
        }

        return () => {
            if (footer) observer.unobserve(footer);
        };
    }, []);

    const handleAction = (id: string) => {
        switch (id) {
            case "booking":
                // Redirect to Cal.com booking page
                window.open(process.env.NEXT_PUBLIC_CAL_LINK || "https://cal.com/deepak-shokeen-xzb4f7/30min", "_blank");
                break;
            case "message":
                openQuery();
                break;
            case "email":
                window.location.href = "mailto:hello@slexium.com";
                break;
        }
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed bottom-24 right-3 md:top-1/2 md:bottom-auto md:right-4 z-50 md:-translate-y-1/2 md:flex md:flex-col md:items-center md:gap-3"
                >
                    {/* Mobile: Horizontal compact row */}
                    <div className="flex md:hidden flex-row gap-1 bg-black/80 backdrop-blur-sm border border-white/10 rounded-full p-1">
                        {actions.map((action) => (
                            <button
                                key={action.id}
                                onClick={() => handleAction(action.id)}
                                className="w-9 h-9 rounded-full flex items-center justify-center bg-gradient-to-br from-[#FCA311] to-[#E5A200] text-black shadow-lg transition-all duration-300 active:scale-95"
                            >
                                <action.icon size={14} strokeWidth={2.5} />
                            </button>
                        ))}
                    </div>

                    {/* Desktop: Vertical with labels */}
                    <div className="hidden md:flex flex-col items-center gap-3">
                        {actions.map((action, index) => (
                            <motion.div
                                key={action.id}
                                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                                className="flex flex-col items-center gap-2 group"
                            >
                                <button
                                    onClick={() => handleAction(action.id)}
                                    className="w-11 h-11 rounded-full flex items-center justify-center bg-gradient-to-br from-[#FCA311] to-[#E5A200] border border-white/20 text-black shadow-lg transition-all duration-300 active:scale-95 group-hover:scale-110 hover:shadow-[0_0_20px_rgba(252,163,17,0.4)]"
                                >
                                    <action.icon size={18} strokeWidth={2.5} />
                                </button>
                                <span className="bg-black/90 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md border border-white/10 shadow-2xl backdrop-blur-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                                    {action.label}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
