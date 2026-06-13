/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { TEAM_MEMBERS } from "../data/team";
import { ShieldCheck, Heart, Award, CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import ourJourneyImg from "../assets/images/our_journey_1781328295168.jpg";

interface AboutViewProps {
  onTabChange: (tab: string) => void;
  onBookConsultation: () => void;
}

export default function AboutView({ onTabChange, onBookConsultation }: AboutViewProps) {
  const values = [
    {
      title: "Honesty First",
      text: "We believe in absolute transparency. No hidden fees, no high-pressure tactics, and no sugar-coating. Just clear, honest guidance.",
      icon: ShieldCheck,
      color: "bg-emerald-500/10 text-emerald-600",
    },
    {
      title: "Community Focused",
      text: "We live and work in the neighborhoods we serve. Helping families put down roots is our contribution to building cohesive communities.",
      icon: Heart,
      color: "bg-rose-500/10 text-rose-600",
    },
    {
      title: "Expert Guidance",
      text: "With decades of combined experience, our advice is always grounded in rigorous data, verified trends, and historical insights.",
      icon: Award,
      color: "bg-amber-500/10 text-amber-600",
    },
  ];

  return (
    <div className="w-full bg-white select-text">
      {/* Banner Area */}
      <section className="bg-primary text-white pt-28 pb-16 px-4 md:px-8 text-center">
        <h1 className="font-headline-xl text-3xl md:text-5xl font-extrabold mb-3 tracking-tight">
          Dedicated to Finding Your Perfect Home
        </h1>
        <p className="text-white/70 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
          Get to know our philosophy, our history, and the values that drive us to deliver exceptional service every day.
        </p>
      </section>

      {/* Our Journey Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-left space-y-6">
            <span className="text-secondary text-xxs font-bold tracking-widest uppercase">OUR JOURNEY</span>
            <h2 className="font-headline-lg text-3xl font-extrabold tracking-tight text-primary">
              A Legacy Built on Trust and Performance
            </h2>
            <p className="font-body-md text-sm md:text-base text-on-surface-variant leading-relaxed">
              Founded over a decade ago, EliteEstates emerged from a simple observation: the real estate process was overly transactional. We set out to change that by putting the family’s peace of mind first.
            </p>
            <p className="font-body-md text-sm md:text-base text-on-surface-variant leading-relaxed">
              What began as a single-man advisory has developed into a tight-knit collective of market experts, designers, and community advocates. We don't just sell coordinates; we guide you home.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="border-l-4 border-emerald-500 pl-4">
                <p className="font-headline-md text-3xl font-black text-primary">$350M+</p>
                <p className="text-xxs text-on-surface-variant font-bold uppercase tracking-wider mt-1">In Total Transactions</p>
              </div>
              <div className="border-l-4 border-secondary pl-4">
                <p className="font-headline-md text-3xl font-black text-primary">500+</p>
                <p className="text-xxs text-on-surface-variant font-bold uppercase tracking-wider mt-1">Happy Capital Families</p>
              </div>
            </div>
          </div>

          <div className="relative group">
            {/* Elegant double-frame graphic illustration */}
            <div className="absolute inset-0 bg-[#A4F1B2]/20 rounded-2xl scale-95 translate-x-4 translate-y-4 -z-10 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-300"></div>
            <img
              src={ourJourneyImg}
              alt="EliteEstates Modern Office Atmosphere Meetings"
              referrerPolicy="no-referrer"
              className="rounded-2xl shadow-xl w-full aspect-[4/3] object-cover border border-slate-200"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-slate-50 py-16 md:py-24 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <span className="text-secondary text-xxs font-bold tracking-widest uppercase block mb-3">OUR CORE VALUES</span>
          <h2 className="font-headline-lg text-3xl font-extrabold tracking-tight text-primary mb-16">
            The Principles That Define Everything We Do
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-8 border border-outline-variant/35 shadow-sm text-left hover:shadow-md transition-shadow flex flex-col gap-5"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${val.color} shrink-0`}>
                    <Icon className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-headline-md text-lg md:text-xl font-bold text-primary mb-2">{val.title}</h3>
                    <p className="text-on-surface-variant text-xs md:text-sm leading-relaxed">{val.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-secondary text-xxs font-bold tracking-widest uppercase block mb-3">OUR DEDICATED TEAM</span>
          <h2 className="font-headline-lg text-3xl font-extrabold tracking-tight text-primary mb-3">
            Real Experts, Real Hearts
          </h2>
          <p className="text-on-surface-variant max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Collectively, we bring expertise, attention to details, and a personalized approach to your housing search, ensuring you are aligned every step of the way.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((m, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-outline-variant/30 flex flex-col h-full group shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Grayscale turns color on hover */}
              <div className="aspect-[4/5] overflow-hidden bg-slate-100 border-b border-slate-100">
                <img
                  src={m.avatar}
                  alt={m.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105"
                />
              </div>

              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-headline-md text-lg md:text-xl font-bold text-primary mb-1 group-hover:text-secondary transition-colors">
                    {m.name}
                  </h3>
                  <p className="text-[#A4F1B2]/0 pointer-events-none float-right select-none md:text-xs">TOP AGENT</p>
                  <p className="text-xxs font-bold text-secondary uppercase tracking-widest mb-4">
                    {m.role}
                  </p>
                  <p className="text-on-surface-variant text-xs md:text-sm leading-relaxed mb-6">
                    {m.description}
                  </p>
                </div>

                <button
                  onClick={onBookConsultation}
                  className="text-primary hover:text-secondary font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 pt-4 border-t border-slate-100 mt-auto transition-colors align-bottom"
                >
                  <span>Schedule Consultation</span>
                  <CheckCircle className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA section bottom */}
      <section className="bg-emerald-500 py-16 md:py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center space-y-6">
          <h2 className="font-headline-xl text-3xl md:text-4xl font-extrabold tracking-tight">Ready to start your journey?</h2>
          <p className="text-white/80 font-body-lg text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Reach out for a direct consultation or explore our luxury listing catalogs today. Let us help you find where you belong.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4 select-none">
            <button
              onClick={() => {
                onTabChange("listings");
                window.scrollTo({ top: 300, behavior: "smooth" });
              }}
              className="bg-primary hover:bg-slate-900 text-white px-8 py-3.5 rounded-lg text-xs font-bold shadow transition-all active:scale-95"
            >
              Browse Listing Catalogs
            </button>
            <button
              onClick={onBookConsultation}
              className="bg-white hover:bg-slate-100 text-primary px-8 py-3.5 rounded-lg text-xs font-bold shadow transition-all active:scale-95"
            >
              Book Advisor Appointment
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
