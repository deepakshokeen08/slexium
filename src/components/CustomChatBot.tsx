"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Minimize2, Maximize2 } from "lucide-react";
import { searchKnowledge } from "@/lib/chatbot-knowledge";

interface Message {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
}

export default function CustomChatBot() {
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content: "Hey! 👋 I'm the Slexium assistant. Ask me anything about our services, pricing, features, or how we can help your dental practice!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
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

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate slight delay for better UX
    setTimeout(() => {
      // Search knowledge base
      const knowledge = searchKnowledge(input);

      let botResponse = "";
      if (knowledge) {
        botResponse = knowledge.answer;
      } else {
        // Fallback responses
        const fallbacks = [
          "I can help with Slexium’s services, pricing, onboarding, integrations, and ROI. Could you rephrase or ask a more specific question?",
          "For a precise answer, please contact our team at support@slexium.com or book a demo. I can also help with pricing tiers, integrations, and setup timelines.",
          "I may not have that detail yet. Ask about integrations, scheduling, patient reactivation, or ROI, and I’ll provide a clear answer.",
        ];
        botResponse = fallbacks[Math.floor(Math.random() * fallbacks.length)];
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: botResponse,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsLoading(false);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="fixed bottom-4 right-3 md:right-6 z-50 w-64 md:w-72 max-w-[calc(100%-24px)] rounded-2xl bg-black border border-white/10 shadow-2xl overflow-hidden flex flex-col"
          style={{
            height: isMinimized ? "auto" : "280px",
            maxHeight: isMinimized ? "auto" : "50vh",
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-white/10">
            <div>
              <h3 className="text-white font-black uppercase tracking-widest text-[10px]">Slexium Assistant</h3>
              <p className="text-white/40 text-[9px] font-bold uppercase tracking-tighter">AI Powered Support</p>
            </div>
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/50 hover:text-white"
            >
              {isMinimized ? (
                <Maximize2 size={14} />
              ) : (
                <Minimize2 size={14} />
              )}
            </button>
          </div>

          {/* Messages Area */}
          {!isMinimized && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-black/50 scrollbar-hide">
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex ${message.type === "user" ? "justify-end" : "justify-start"
                      }`}
                  >
                    <div
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-xl text-xs leading-relaxed font-medium ${message.type === "user"
                        ? "bg-[#FCA311] text-black rounded-br-none shadow-lg"
                        : "bg-white/5 text-gray-300 rounded-bl-none border border-white/10 backdrop-blur-sm"
                        }`}
                    >
                      {message.content}
                    </div>
                  </motion.div>
                ))}
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="bg-white/5 px-3 py-2 rounded-xl rounded-bl-none border border-white/10 backdrop-blur-sm">
                      <div className="flex gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FCA311] animate-bounce" />
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FCA311] animate-bounce [animation-delay:0.2s]" />
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FCA311] animate-bounce [animation-delay:0.4s]" />
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="border-t border-white/10 p-3 bg-black/80 backdrop-blur-sm">
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask me anything..."
                    className="flex-1 bg-white/[0.03] border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[#FCA311]/50 focus:bg-white/5 transition-all"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={isLoading || !input.trim()}
                    className="p-2 bg-[#FCA311] hover:bg-white text-black disabled:bg-gray-800 rounded-lg transition-all disabled:cursor-not-allowed shadow-lg active:scale-95"
                  >
                    <Send size={14} />
                  </button>
                </div>
                <p className="text-[9px] text-gray-600 text-center font-bold uppercase tracking-tight">
                  Slexium AI Infrastructure
                </p>
              </div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
