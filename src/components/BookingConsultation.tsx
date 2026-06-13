/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { BookingDetails } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Clock, User, CheckCircle2, ChevronLeft, ChevronRight, Verified } from "lucide-react";

interface BookingConsultationProps {
  onAddBooking: (booking: BookingDetails) => void;
  onClose?: () => void;
  initialDate?: string;
}

export default function BookingConsultation({ onAddBooking, onClose, initialDate }: BookingConsultationProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedDay, setSelectedDay] = useState<number | null>(24);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const daysInMonth = 31;
  const startDayPadding = 2; // Oct 1, 2024 is Tuesday, so 2 days padding (Sunday, Monday empty)

  const handleDaySelect = (day: number) => {
    if (day >= 15) {
      setSelectedDay(day);
      setStep(2);
    }
  };

  const handleTimeSelect = (slot: string) => {
    setSelectedTimeSlot(slot);
    setStep(3);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDay || !selectedTimeSlot) return;

    const newBooking: BookingDetails = {
      id: "booking-" + Date.now(),
      date: `October ${selectedDay}, 2024`,
      timeSlot: selectedTimeSlot,
      firstName,
      lastName,
      email,
      message,
    };

    onAddBooking(newBooking);
    setStep(4);
  };

  const resetStepper = () => {
    setStep(1);
    setSelectedDay(24);
    setSelectedTimeSlot(null);
    setFirstName("");
    setLastName("");
    setEmail("");
    setMessage("");
    if (onClose) onClose();
  };

  const timeSlots = ["09:00 AM", "10:30 AM", "11:00 AM", "01:30 PM", "03:00 PM", "04:30 PM"];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-12" id="booking-section">
      <div className="text-center mb-12">
        <h1 className="font-headline-xl text-4xl md:text-5xl text-primary font-bold mb-4 tracking-tight">Let's chat</h1>
        <p className="font-body-lg text-lg text-on-surface-variant max-w-2xl mx-auto">
          Pick a time that works best for you. No pressure, just a friendly conversation about your real estate goals with one of our expert advisors.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Side: Steps & Advisor Info */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-outline-variant/30 sticky top-28">
            <div className="flex flex-col gap-8">
              {/* Step 1 Indicator */}
              <div className="flex items-start gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${
                    step === 1
                      ? "bg-primary text-white"
                      : step > 1
                      ? "bg-secondary text-white"
                      : "bg-surface-container-highest text-on-surface-variant"
                  }`}
                >
                  {step > 1 ? "✓" : "1"}
                </div>
                <div>
                  <h3 className={`font-headline-md text-base leading-tight font-bold ${step === 1 ? "text-primary" : "text-on-surface-variant/70"}`}>
                    Pick a date
                  </h3>
                  <p className="text-caption text-xs text-on-surface-variant">Select your preferred day</p>
                </div>
              </div>

              {/* Step 2 Indicator */}
              <div className="flex items-start gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${
                    step === 2
                      ? "bg-primary text-white"
                      : step > 2
                      ? "bg-secondary text-white"
                      : "bg-surface-container-highest text-on-surface-variant"
                  }`}
                >
                  {step > 2 ? "✓" : "2"}
                </div>
                <div>
                  <h3 className={`font-headline-md text-base leading-tight font-bold ${step === 2 ? "text-primary" : "text-on-surface-variant/70"}`}>
                    Choose a time
                  </h3>
                  <p className="text-caption text-xs text-on-surface-variant">Available slots for your day</p>
                </div>
              </div>

              {/* Step 3 Indicator */}
              <div className="flex items-start gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${
                    step === 3
                      ? "bg-primary text-white"
                      : step > 3
                      ? "bg-secondary text-white"
                      : "bg-surface-container-highest text-on-surface-variant"
                  }`}
                >
                  {step > 3 ? "✓" : "3"}
                </div>
                <div>
                  <h3 className={`font-headline-md text-base leading-tight font-bold ${step === 3 ? "text-primary" : "text-on-surface-variant/70"}`}>
                    Share details
                  </h3>
                  <p className="text-caption text-xs text-on-surface-variant">A few quick bits of info</p>
                </div>
              </div>
            </div>

            {/* Advisor Box */}
            <div className="mt-8 pt-8 border-t border-outline-variant flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border border-outline-variant/50">
                <img
                  alt="Julian Thorne"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAy7iXs8VffDt2V1M9l4FwvmmtWQ4mRXvCWfLFiL2YRlQXKt5RwfdwVXRmFqPkqpo6yjXXy3PLmAcnbFkDcE5tdXCwQnvoLtKesXJVne6pb2R2pyXj6c30Zwj0jp_JF2Jn-kWbAHxjaccmhmxKl2_PVSstkYb7xgq_1H6VMv4G8chq96AHi8M5GtarFucamvnMsdx8QMJtkaycNgW6Us9YOYdZvD4gRLIwZDiFVtyjzj7elbf16M7UN"
                />
              </div>
              <div>
                <p className="font-bold text-primary text-sm md:text-base">Julian Thorne</p>
                <p className="text-caption text-xs text-on-surface-variant">Senior Property Consultant</p>
                <div className="flex items-center gap-1 mt-1 font-semibold text-secondary text-xs uppercase tracking-wider">
                  <Verified className="w-3.5 h-3.5" />
                  <span>Top Advisor</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Step Contents */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-outline-variant/30 min-h-[460px]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="font-headline-lg text-xl md:text-2xl text-primary font-bold">October 2024</h2>
                    <div className="flex gap-1">
                      <button className="p-2 hover:bg-surface-container rounded-full text-outline-variant hover:text-primary transition-colors cursor-not-allowed">
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button className="p-2 hover:bg-surface-container rounded-full text-outline-variant hover:text-primary transition-colors cursor-not-allowed">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Calendar Grid Header */}
                  <div className="grid grid-cols-7 text-center font-bold text-xs text-on-surface-variant border-b border-outline-variant/20 pb-3 mb-2">
                    {["S", "M", "T", "W", "T", "F", "S"].map((d, idx) => (
                      <div key={idx} className="py-1">{d}</div>
                    ))}
                  </div>

                  {/* Days */}
                  <div className="grid grid-cols-7 gap-1 md:gap-2">
                    {/* Padding Day placeholders */}
                    {Array.from({ length: startDayPadding }).map((_, idx) => (
                      <div key={`pad-${idx}`} className="h-10 md:h-14"></div>
                    ))}

                    {/* Active Days */}
                    {Array.from({ length: daysInMonth }).map((_, idx) => {
                      const dayNumber = idx + 1;
                      const isUnavailable = dayNumber < 15;
                      const isSelected = selectedDay === dayNumber;

                      return (
                        <button
                          key={`day-${dayNumber}`}
                          onClick={() => handleDaySelect(dayNumber)}
                          disabled={isUnavailable}
                          className={`h-10 md:h-14 flex flex-col items-center justify-center rounded-lg border text-sm font-medium transition-all duration-200 relative ${
                            isUnavailable
                              ? "border-transparent text-on-surface-variant/30 cursor-not-allowed"
                              : isSelected
                              ? "bg-primary border-primary text-white font-bold scale-[1.03] shadow-md z-10"
                              : "border-transparent bg-surface-container-low/50 hover:border-primary text-primary"
                          }`}
                        >
                          <span>{dayNumber}</span>
                          {!isUnavailable && !isSelected && (
                            <span className="w-1.5 h-1.5 rounded-full bg-secondary/80 mt-1"></span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <button
                      onClick={() => setStep(1)}
                      className="p-1.5 hover:bg-surface-container rounded-full text-on-surface hover:text-primary transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <h2 className="font-headline-lg text-xl md:text-2xl text-primary font-bold">
                      Available times for Oct {selectedDay}
                    </h2>
                  </div>

                  <p className="text-on-surface-variant text-sm mb-6">
                    Julian is available during these hours. Please choose a slot that fits your schedule:
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => handleTimeSelect(slot)}
                        className={`p-4 border rounded-xl text-sm font-medium transition-all duration-200 flex flex-col items-center gap-2 ${
                          selectedTimeSlot === slot
                            ? "bg-primary border-primary text-white font-bold scale-[1.02] shadow-sm"
                            : "border-outline-variant bg-white hover:border-primary text-primary"
                        }`}
                      >
                        <Clock className="w-4 h-4 opacity-75" />
                        <span>{slot}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <button
                      onClick={() => setStep(2)}
                      className="p-1.5 hover:bg-surface-container rounded-full text-on-surface hover:text-primary transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <h2 className="font-headline-lg text-xl md:text-2xl text-primary font-bold">Almost there</h2>
                  </div>

                  <div className="bg-surface-container-low/50 rounded-xl p-4 mb-6 border border-outline-variant/20 flex flex-wrap gap-4 justify-between items-center text-sm text-primary">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-secondary" />
                      <span className="font-semibold">October {selectedDay}, 2024</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-secondary" />
                      <span className="font-semibold">{selectedTimeSlot}</span>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <div className="flex flex-col gap-1.5">
                        <label className="font-label-md text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                          First Name
                        </label>
                        <input
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="Jane"
                          className="w-full bg-slate-50 border-none focus:ring-1 focus:ring-primary rounded-lg p-3 outline-none text-sm font-medium transition-all shadow-sm"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="font-label-md text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                          Last Name
                        </label>
                        <input
                          type="text"
                          required
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Doe"
                          className="w-full bg-slate-50 border-none focus:ring-1 focus:ring-primary rounded-lg p-3 outline-none text-sm font-medium transition-all shadow-sm"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="font-label-md text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@example.com"
                        className="w-full bg-slate-50 border-none focus:ring-1 focus:ring-primary rounded-lg p-3 outline-none text-sm font-medium transition-all shadow-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="font-label-md text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                        What's on your mind?
                      </label>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Briefly describe your interests (buying, selling, or just exploring)."
                        className="w-full bg-slate-50 border-none focus:ring-1 focus:ring-primary rounded-lg p-3 outline-none resize-none text-sm font-medium transition-all shadow-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-primary text-white font-semibold py-4 rounded-xl hover:opacity-95 active:scale-[0.99] transition-all shadow-md text-sm md:text-base flex items-center justify-center gap-2"
                    >
                      <User className="w-5 h-5" />
                      <span>Confirm my chat</span>
                    </button>
                    <p className="text-caption text-xxs md:text-xs text-on-surface-variant text-center">
                      By clicking confirm, you'll receive a calendar invite and a confirmation email.
                    </p>
                  </form>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center justify-center text-center py-10"
                >
                  <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mb-6 scale-110 shadow-sm animate-pulse">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h2 className="font-headline-xl text-2xl md:text-3xl text-primary font-bold mb-3 tracking-tight">
                    You're all set!
                  </h2>
                  <p className="font-body-lg text-sm md:text-base text-on-surface-variant max-w-lg mb-8 leading-relaxed">
                    Julian is looking forward to chatting with you on{" "}
                    <span className="font-semibold text-primary">October {selectedDay}, 2024 at {selectedTimeSlot}</span>.
                    Check your inbox at <span className="font-semibold text-primary">{email}</span> for the calendar invite
                    and helpful resources to get you started.
                  </p>

                  <div className="flex flex-wrap justify-center gap-4">
                    <button
                      onClick={resetStepper}
                      className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 active:scale-[0.98] transition-all shadow-sm text-sm"
                    >
                      Return to Home
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
