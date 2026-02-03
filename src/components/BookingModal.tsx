"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Calendar, ChevronRight, Phone, User, Building2, Mail } from "lucide-react";
import { useState } from "react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [duration, setDuration] = useState("30");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [practice, setPractice] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const goals = [
    { id: "revenue", label: "Recover more patient revenue", icon: "💰" },
    { id: "noshows", label: "Fix my no-show problem", icon: "📅" },
    { id: "bookings", label: "Get more online bookings", icon: "📱" },
    { id: "staff", label: "Reduce staff workload", icon: "👥" },
  ];

  // Generate next 7 days
  const getNextDays = () => {
    const days = [];
    for (let i = 1; i <= 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push({
        value: date.toISOString().split('T')[0],
        label: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
      });
    }
    return days;
  };

  const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM"];
  const slotsRemaining = 3; // Out of 10 per month

  const handleSubmit = async () => {
    if (step === 1 && goal) setStep(2);
    else if (step === 2 && selectedDate && selectedTime) setStep(3);
    else if (step === 3 && name && phone) {
      setIsLoading(true);
      try {
        // Send booking details via email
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
            message: `New Booking Request\n\nGoal: ${goals.find(g => g.id === goal)?.label}\nDate: ${selectedDate}\nTime: ${selectedTime}\nDuration: ${duration} minutes`,
            isBooking: true,
          }),
        });

        if (response.ok) {
          setIsConfirmed(true);
          setTimeout(() => {
            setTimeout(() => {
              onClose();
              // Reset form
              setStep(1);
              setGoal("");
              setSelectedDate("");
              setSelectedTime("");
              setName("");
              setPhone("");
              setPractice("");
            }, 3000);
          }, 2000);
        }
      } catch (error) {
        console.error("Error:", error);
        alert("Failed to book appointment. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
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
            className="relative w-full max-w-md bg-gradient-to-br from-[#0a0a0a] to-[#111] border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-10 p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={20} className="text-gray-400" />
            </button>

            {/* Confirmation Screen */}
            {isConfirmed ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="px-8 py-12 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="inline-block"
                >
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-[#FCA311] to-[#E5A200] rounded-full flex items-center justify-center">
                    <Check size={32} className="text-black" />
                  </div>
                </motion.div>

                <h2 className="text-2xl font-black text-white mb-2">
                  You're Booked!
                </h2>
                <p className="text-gray-400 mb-6">
                  We'll send you confirmation details via SMS and email
                </p>

                <div className="bg-black/40 rounded-2xl p-4 mb-6 text-left border border-[#FCA311]/30">
                  <p className="text-sm text-gray-400 mb-3">
                    <span className="font-semibold text-white block">
                      {name}
                    </span>
                    {selectedDate && selectedTime && (
                      <>
                        <span className="text-white font-semibold">{selectedDate} • {selectedTime}</span><br />
                        <span className="text-xs text-gray-500">{duration} minutes</span>
                      </>
                    )}
                  </p>
                  <p className="text-xs text-[#FCA311] font-semibold">
                    Goal: {goals.find((g) => g.id === goal)?.label}
                  </p>
                </div>

                <p className="text-xs text-gray-500">
                  Redirecting you back...
                </p>
              </motion.div>
            ) : (
              <>
                {/* Progress Bar */}
                <div className="h-1 bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(step / 3) * 100}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-gradient-to-r from-[#FCA311] to-[#E5A200]"
                  />
                </div>

                <div className="px-8 py-8">
                  {/* Step 1: Goal Selection */}
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <h2 className="text-2xl font-black text-white mb-2">
                          What's Your Goal?
                        </h2>
                        <p className="text-sm text-gray-400 mb-6">
                          Help us understand your biggest challenge
                        </p>

                        <div className="space-y-3 mb-6">
                          {goals.map((g) => (
                            <motion.button
                              key={g.id}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setGoal(g.id)}
                              className={`w-full p-4 rounded-xl text-left transition-all duration-200 border-2 flex items-center gap-3 ${goal === g.id
                                ? "bg-[#FCA311]/20 border-[#FCA311] text-white"
                                : "bg-black/40 border-white/10 text-gray-300 hover:border-[#FCA311]/50"
                                }`}
                            >
                              <span className="text-xl">{g.icon}</span>
                              <span className="font-semibold text-sm">
                                {g.label}
                              </span>
                              {goal === g.id && (
                                <Check
                                  size={18}
                                  className="ml-auto text-[#FCA311]"
                                />
                              )}
                            </motion.button>
                          ))}
                        </div>

                        {/* Urgency Banner */}
                        <div className="bg-gradient-to-r from-[#FCA311]/20 to-transparent border border-[#FCA311]/40 rounded-xl p-4 mb-6">
                          <p className="text-xs font-bold text-[#FCA311] mb-1">
                            🔥 LIMITED AVAILABILITY
                          </p>
                          <p className="text-sm text-white font-semibold">
                            {slotsRemaining} of 10 slots left this month
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            We limit to 10 clients/month for better productivity
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 2: Date & Time */}
                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <h2 className="text-2xl font-black text-white mb-2">
                          Pick Your Time
                        </h2>
                        <p className="text-sm text-gray-400 mb-6">
                          Select date and time
                        </p>

                        {/* Duration Selection */}
                        <div className="mb-6">
                          <p className="text-sm font-bold text-white mb-3">
                            Session Duration
                          </p>
                          <div className="flex gap-3">
                            {["15", "30", "60"].map((d) => (
                              <motion.button
                                key={d}
                                whileHover={{ scale: 1.05 }}
                                onClick={() => setDuration(d)}
                                className={`flex-1 py-3 rounded-lg font-bold text-sm transition-all duration-200 border-2 ${duration === d
                                  ? "bg-[#FCA311] border-[#FCA311] text-black"
                                  : "bg-black/40 border-white/10 text-white hover:border-[#FCA311]/50"
                                  }`}
                              >
                                {d} min
                              </motion.button>
                            ))}
                          </div>
                        </div>

                        {/* Date Selection */}
                        <p className="text-sm font-bold text-white mb-3">
                          Available Dates
                        </p>
                        <div className="grid grid-cols-2 gap-3 mb-6 max-h-48 overflow-y-auto">
                          {getNextDays().map((day) => (
                            <motion.button
                              key={day.value}
                              whileHover={{ scale: 1.02 }}
                              onClick={() => setSelectedDate(day.value)}
                              className={`p-3 rounded-lg font-semibold text-sm transition-all duration-200 border-2 ${selectedDate === day.value
                                ? "bg-[#FCA311] border-[#FCA311] text-black"
                                : "bg-black/40 border-white/10 text-white hover:border-[#FCA311]/50"
                                }`}
                            >
                              <Calendar size={16} className="inline mr-2" />
                              {day.label}
                            </motion.button>
                          ))}
                        </div>

                        {/* Time Selection */}
                        {selectedDate && (
                          <>
                            <p className="text-sm font-bold text-white mb-3">
                              Available Times
                            </p>
                            <div className="grid grid-cols-2 gap-3 mb-6">
                              {timeSlots.map((slot) => (
                                <motion.button
                                  key={slot}
                                  whileHover={{ scale: 1.02 }}
                                  onClick={() => setSelectedTime(slot)}
                                  className={`p-3 rounded-lg font-semibold text-sm transition-all duration-200 border-2 ${selectedTime === slot
                                    ? "bg-[#FCA311] border-[#FCA311] text-black"
                                    : "bg-black/40 border-white/10 text-white hover:border-[#FCA311]/50"
                                    }`}
                                >
                                  {slot}
                                </motion.button>
                              ))}
                            </div>
                          </>
                        )}

                        <p className="text-xs text-gray-500 text-center">
                          All times are in your local timezone
                        </p>
                      </motion.div>
                    )}

                    {/* Step 3: Contact Info */}
                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <h2 className="text-2xl font-black text-white mb-2">
                          Almost Done!
                        </h2>
                        <p className="text-sm text-gray-400 mb-6">
                          Just a few details
                        </p>

                        {/* Name Input */}
                        <div className="mb-4">
                          <label className="text-sm font-bold text-white flex items-center gap-2 mb-2">
                            <User size={16} className="text-[#FCA311]" />
                            Full Name
                          </label>
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Dr. Sarah Johnson"
                            className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#FCA311]/50 transition-colors"
                          />
                        </div>

                        {/* Email Input */}
                        <div className="mb-4">
                          <label className="text-sm font-bold text-white flex items-center gap-2 mb-2">
                            <Mail size={16} className="text-[#FCA311]" />
                            Email Address
                          </label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="sarah@practice.com"
                            className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#FCA311]/50 transition-colors"
                          />
                        </div>

                        {/* Phone Input */}
                        <div className="mb-4">
                          <label className="text-sm font-bold text-white flex items-center gap-2 mb-2">
                            <Phone size={16} className="text-[#FCA311]" />
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="(555) 123-4567"
                            className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#FCA311]/50 transition-colors"
                          />
                        </div>

                        {/* Practice Input (Optional) */}
                        <div className="mb-6">
                          <label className="text-sm font-bold text-white flex items-center gap-2 mb-2">
                            <Building2 size={16} className="text-[#FCA311]" />
                            Practice Name (Optional)
                          </label>
                          <input
                            type="text"
                            value={practice}
                            onChange={(e) => setPractice(e.target.value)}
                            placeholder="Smile Dental Studio"
                            className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#FCA311]/50 transition-colors"
                          />
                        </div>

                        <p className="text-xs text-gray-500 text-center">
                          We'll send confirmation to your phone number
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Navigation Buttons */}
                  <div className="flex gap-3 mt-8">
                    {step > 1 && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleBack}
                        className="flex-1 py-3 px-4 rounded-full font-bold text-sm text-white bg-white/10 hover:bg-white/20 transition-colors border border-white/20"
                      >
                        Back
                      </motion.button>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleSubmit}
                      disabled={
                        isLoading ||
                        (step === 1 && !goal) ||
                        (step === 2 && (!selectedDate || !selectedTime)) ||
                        (step === 3 && (!name || !email || !phone))
                      }
                      className={`flex-1 py-3 px-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all ${(step === 1 && !goal) ||
                        (step === 2 && (!selectedDate || !selectedTime)) ||
                        (step === 3 && (!name || !email || !phone)) ||
                        isLoading
                        ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-[#FCA311] to-[#E5A200] text-black hover:shadow-lg hover:shadow-[#FCA311]/40"
                        }`}
                    >
                      {isLoading ? "Booking..." : step === 3 ? "Confirm Booking" : "Continue"}
                      <ChevronRight size={16} />
                    </motion.button>
                  </div>

                  {/* Trust Badge */}
                  <p className="text-xs text-gray-500 text-center mt-4">
                    ✓ HIPAA Compliant • No spam • Instant confirmation
                  </p>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
