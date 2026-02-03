"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Send, User, Mail, Phone, Building2, MessageSquare } from "lucide-react";
import { useState } from "react";

interface QueryModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function QueryModal({ isOpen, onClose }: QueryModalProps) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [practice, setPractice] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (name && email && phone) {
            setIsLoading(true);
            try {
                // Send email via Resend API
                const response = await fetch("/api/contact", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        phone,
                        practice,
                        message,
                    }),
                });

                if (response.ok) {
                    setIsSubmitted(true);
                    setTimeout(() => {
                        setTimeout(() => {
                            setIsSubmitted(false);
                            setName("");
                            setEmail("");
                            setPhone("");
                            setPractice("");
                            setMessage("");
                            onClose();
                        }, 3000);
                    }, 2000);
                } else {
                    alert("Failed to send message. Please try again.");
                }
            } catch (error) {
                console.error("Error:", error);
                alert("Error sending message. Please try again.");
            } finally {
                setIsLoading(false);
            }
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.3 }}
                        className="relative w-full max-w-lg bg-gradient-to-br from-[#0a0a0a] to-[#111] border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 z-10 p-2 hover:bg-white/10 rounded-full transition-colors"
                        >
                            <X size={20} className="text-gray-400" />
                        </button>

                        {/* Confirmation Screen */}
                        {isSubmitted ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="px-8 py-16 text-center"
                            >
                                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#FCA311] to-[#E5A200] rounded-full flex items-center justify-center shadow-lg shadow-[#FCA311]/20">
                                    <Check size={40} className="text-black" />
                                </div>

                                <h2 className="text-3xl font-black text-white mb-3">
                                    Message Sent!
                                </h2>
                                <p className="text-gray-400 mb-6 max-w-xs mx-auto">
                                    Thank you for contacting <span className="text-[#FCA311] font-semibold">Slexium</span>. We'll get back to you shortly.
                                </p>

                                <p className="text-xs text-gray-500">
                                    Closing window...
                                </p>
                            </motion.div>
                        ) : (
                            <div className="px-8 py-10">
                                <div className="text-center mb-8">
                                    <h2 className="text-3xl font-black text-white mb-2">
                                        Send a Query
                                    </h2>
                                    <p className="text-gray-400">
                                        Questions about our AI system? Ask away.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-4">

                                    {/* Name Input */}
                                    <div>
                                        <div className="relative">
                                            <div className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-500">
                                                <User size={18} />
                                            </div>
                                            <input
                                                type="text"
                                                required
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder="Full Name"
                                                className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-[#FCA311]/50 focus:bg-white/5 transition-all"
                                            />
                                        </div>
                                    </div>

                                    {/* Email & Phone Row */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="relative">
                                            <div className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-500">
                                                <Mail size={18} />
                                            </div>
                                            <input
                                                type="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="Email"
                                                className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-[#FCA311]/50 focus:bg-white/5 transition-all"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-500">
                                                <Phone size={18} />
                                            </div>
                                            <input
                                                type="tel"
                                                required
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                placeholder="Phone"
                                                className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-[#FCA311]/50 focus:bg-white/5 transition-all"
                                            />
                                        </div>
                                    </div>

                                    {/* Practice Input */}
                                    <div className="relative">
                                        <div className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-500">
                                            <Building2 size={18} />
                                        </div>
                                        <input
                                            type="text"
                                            value={practice}
                                            onChange={(e) => setPractice(e.target.value)}
                                            placeholder="Practice Name (Optional)"
                                            className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-[#FCA311]/50 focus:bg-white/5 transition-all"
                                        />
                                    </div>

                                    {/* Message Input */}
                                    <div className="relative">
                                        <div className="absolute top-4 left-4 text-gray-500">
                                            <MessageSquare size={18} />
                                        </div>
                                        <textarea
                                            rows={4}
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            placeholder="How can we help you?"
                                            className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-[#FCA311]/50 focus:bg-white/5 transition-all resize-none"
                                        />
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full py-4 rounded-xl font-black text-black bg-gradient-to-r from-[#FCA311] to-[#E5A200] hover:shadow-lg hover:shadow-[#FCA311]/20 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isLoading ? "Sending..." : "Send Query"}
                                        <Send size={18} />
                                    </motion.button>

                                </form>

                                {/* Trust Badge */}
                                <p className="text-xs text-center text-gray-600 mt-6">
                                    Protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
                                </p>
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
