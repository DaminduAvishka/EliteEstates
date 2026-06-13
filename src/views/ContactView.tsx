/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Phone, Mail, Clock, MapPin, Send, CheckCircle2, Navigation, Compass, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ContactView() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("Buying");
  const [msg, setMsg] = useState("");

  const [loading, setLoading] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate 1.5s sending time
    setTimeout(() => {
      setLoading(false);
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFirstName("");
        setLastName("");
        setEmail("");
        setInterest("Buying");
        setMsg("");
      }, 3500);
    }, 1500);
  };

  const scheduleHours = [
    { day: "Monday - Friday", hours: "09:00 AM - 06:00 PM" },
    { day: "Saturday", hours: "10:00 AM - 04:00 PM" },
    { day: "Sunday", hours: "By Appointment Only" },
  ];

  return (
    <div className="w-full bg-[#FAF9F6] select-text">
      {/* Banner Area */}
      <section className="bg-primary text-white pt-28 pb-16 px-4 md:px-8 text-center">
        <h1 className="font-headline-xl text-3xl md:text-5xl font-extrabold mb-3 tracking-tight">
          Let's Start Your Journey Together
        </h1>
        <p className="text-white/70 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
          Have questions about a listing, home evaluations, or neighborhood stats? Get in touch and let's turn your plans into reality.
        </p>
      </section>

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Form Panel */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 md:p-8 border border-outline-variant/30 shadow-sm relative overflow-hidden">
          <AnimatePresence mode="wait">
            {formSubmitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-16 text-center flex flex-col items-center justify-center h-full min-h-[400px]"
              >
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-md scale-110 animate-bounce">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-headline-lg text-2xl md:text-3xl font-extrabold text-primary mb-3 tracking-tight">
                  Message Sent Successfully!
                </h3>
                <p className="text-on-surface-variant text-sm md:text-base max-w-md leading-relaxed">
                  Thank you for reaching out, <span className="font-semibold text-primary">{firstName}</span>. Your inquiry regarding <span className="font-semibold text-primary">{interest}</span> has been dispatched. Jonathan Vance will review it and reply within 1-2 hours.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <h2 className="font-headline-lg text-xl md:text-2xl font-bold text-primary mb-2">Send Us a Note</h2>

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
                      className="w-full bg-slate-50 border-none outline-none focus:ring-1 focus:ring-primary rounded-lg p-3 text-sm font-medium transition-all shadow-sm"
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
                      className="w-full bg-slate-50 border-none outline-none focus:ring-1 focus:ring-primary rounded-lg p-3 text-sm font-medium transition-all shadow-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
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
                      className="w-full bg-slate-50 border-none outline-none focus:ring-1 focus:ring-primary rounded-lg p-3 text-sm font-medium transition-all shadow-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-md text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                      I'm Interested In
                    </label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full bg-slate-50 border-none outline-none focus:ring-1 focus:ring-primary rounded-lg p-3 text-sm font-semibold transition-all shadow-sm appearance-none cursor-pointer"
                    >
                      <option value="Buying">Buying a home</option>
                      <option value="Selling">Selling properties</option>
                      <option value="Evaluation">Home Valuation</option>
                      <option value="Consulting">General Advisory</option>
                      <option value="Other">Just Curious</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-label-md text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                    Your Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    placeholder="Tell us a little bit about what you are looking for..."
                    className="w-full bg-slate-50 border-none outline-none resize-none focus:ring-1 focus:ring-primary rounded-lg p-3 text-sm font-medium transition-all shadow-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full bg-primary text-white font-semibold py-4 rounded-xl hover:opacity-[0.98] active:scale-[0.99] transition-all shadow-md text-sm md:text-base flex items-center justify-center gap-2 ${
                    loading ? "cursor-wait opacity-80" : ""
                  }`}
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Sending inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Right Info Sidebar Panel */}
        <div className="lg:col-span-5 space-y-8">
          {/* Quick Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="bg-white rounded-xl p-6 border border-outline-variant/30 shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 bg-secondary/10 text-secondary rounded-full flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-left font-sans">
                <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Call Us Directly</h4>
                <p className="font-bold text-primary text-base md:text-lg mt-1">+1 (555) 012-3456</p>
                <p className="text-xxs text-on-surface-variant font-medium mt-0.5">Mon-Sat Office hours</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-outline-variant/30 shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 bg-secondary/10 text-secondary rounded-full flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-left font-sans">
                <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Email Us</h4>
                <p className="font-bold text-primary text-base md:text-lg mt-1">hello@eliteestates.com</p>
                <p className="text-xxs text-on-surface-variant font-medium mt-0.5">Response within 2 hours</p>
              </div>
            </div>
          </div>

          {/* Interactive Silver styled Vector Map layout */}
          <div className="bg-white rounded-xl overflow-hidden border border-outline-variant/30 shadow-sm">
            <div className="relative h-64 bg-slate-100 flex items-center justify-center overflow-hidden">
              {/* Elegant silver vector graphic simulation of a real Mayfair map */}
              <div className="absolute inset-0 bg-[#E2E8F0]/40 opacity-95">
                {/* Simulated Street grid vectors using simple gridlines and overlays */}
                <div className="absolute top-0 bottom-0 left-[25%] w-4 bg-slate-300/40 rotate-12"></div>
                <div className="absolute top-0 bottom-0 left-[68%] w-5 bg-slate-300/40 rotate-12"></div>
                <div className="absolute left-0 right-0 top-[40%] h-4 bg-slate-300/50 -rotate-3"></div>
                <div className="absolute left-0 right-0 top-[78%] h-5 bg-slate-300/50 -rotate-3"></div>

                {/* Park green zone representation */}
                <div className="absolute bottom-4 left-6 w-32 h-20 bg-emerald-100/60 rounded-xl border border-emerald-200 flex items-center justify-center text-[10px] font-bold text-emerald-800/60 rotate-6">
                  Berkeley Square
                </div>

                {/* Mayfair Label */}
                <div className="absolute top-8 right-12 font-extrabold text-slate-400/40 text-lg uppercase tracking-widest select-none font-sans">
                  Mayfair
                </div>

                {/* Animated active loc pins */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-10">
                  {/* Pulse circle */}
                  <span className="absolute -inset-2 rounded-full bg-secondary/20 scale-150 animate-ping"></span>
                  <div className="relative bg-primary border-2 border-white rounded-full p-2 text-white shadow-xl hover:scale-110 active:scale-95 transition-all duration-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Floating Overlay Info box on map */}
              <div className="absolute bottom-3 right-3 left-3 bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-outline-variant/30 flex justify-between items-center z-10 shadow-lg">
                <div className="text-left font-sans">
                  <p className="font-extrabold text-primary text-xs leading-tight">EliteEstates Office</p>
                  <p className="text-[10px] text-on-surface-variant mt-0.5 leading-none">Berkeley Square, Mayfair, London, W1J 6BD</p>
                </div>
                <button
                  onClick={() => window.open && window.open("https://maps.google.com", "_blank")}
                  className="bg-primary hover:bg-slate-900 text-white rounded-lg p-2 transition-all shadow shrink-0"
                  aria-label="Direct Directions navigation"
                  title="Navigate"
                >
                  <Navigation className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Time schedule schedule timelines */}
          <div className="bg-white rounded-xl p-6 border border-outline-variant/30 shadow-sm text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant flex items-center gap-1.5 mb-4 border-b border-slate-100 pb-3">
              <Clock className="w-4 h-4 text-secondary" />
              <span>Office Working Hours</span>
            </h4>
            <div className="space-y-3.5 font-sans">
              {scheduleHours.map((sh, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs md:text-sm">
                  <span className="text-on-surface-variant font-medium">{sh.day}</span>
                  <span className="font-bold text-primary">{sh.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
