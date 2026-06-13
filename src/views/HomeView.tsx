/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Search, MapPin, Home, Bed, Bath, Square, Sparkles, User, Star, Phone, ArrowUpRight } from "lucide-react";
import { PROPERTIES } from "../data/properties";
import { TESTIMONIALS } from "../data/team";
import { motion } from "motion/react";

interface HomeViewProps {
  onTabChange: (tab: string) => void;
  onSearchApply: (location: string, propertyType: string) => void;
  onBookConsultation: () => void;
  isFavorited: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
}

export default function HomeView({
  onTabChange,
  onSearchApply,
  onBookConsultation,
}: HomeViewProps) {
  const [selectedLocation, setSelectedLocation] = useState("All Neighborhoods");
  const [selectedType, setSelectedType] = useState("Modern Villa");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Filter properties that have isFeatured: true
  const featuredProperties = PROPERTIES.filter((p) => p.isFeatured);

  // Identify Obsidian Villa (col-span-8 large card)
  const obsidianVilla = featuredProperties.find((p) => p.id === "prop-obsidian");
  // The rest are smaller col-span-4 / col-span-8 cards
  const otherFeatured = featuredProperties.filter((p) => p.id !== "prop-obsidian");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchApply(selectedLocation, selectedType);
    onTabChange("listings");
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSuccess(true);
    setTimeout(() => {
      setNewsletterSuccess(false);
      setNewsletterEmail("");
    }, 3000);
  };

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center pt-24 pb-12 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDw9TXZK9bpWzM1NnP1LFUwzhFUlt5hSCDfxCU0fdHA3VZMsRemRy5XGRZnN_xI0jRdz6HmDvq1FVu8QqWzzw2QEBI_tNlc9o8_sNVeKYZ6A2gBtE-R3TN54li0yS6Ujt1OYamWpYKussJQvNMbV7rxlUrNjFBvhW0vLRP1PXUHx2NEaA6sUVdn9sbb84h8W0TxAcjqnY4CcogHAd3HCLMFKqxoEM3yhELciVrDpM-UdraqPYNnXiSWyOJgqUwe1sm146y9C8tXw2IvQ"
            alt="Elite Estates Luxury Architecture Sunset background"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover select-none"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
        </div>

        {/* Content Box */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 text-center flex flex-col items-center select-text">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-headline-xl text-4xl md:text-6xl text-white mb-6 drop-shadow-lg tracking-tight font-extrabold max-w-4xl"
          >
            Find Your Dream Home
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-body-lg text-sm md:text-lg text-white mb-12 leading-relaxed max-w-2xl drop-shadow-md opacity-95"
          >
            Discover a curated collection of exceptional properties tailored to your lifestyle. We provide expert guidance and a personalized approach to help you navigate the journey of home ownership with absolute confidence.
          </motion.p>

          {/* Floating Search Glass Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="w-full max-w-4xl bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-2xl border border-white/20"
          >
            <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row items-center gap-4">
              {/* Location Select */}
              <div className="flex-1 w-full text-left px-3">
                <span className="text-xxs font-bold text-on-surface-variant uppercase tracking-widest block mb-1">
                  LOCATION
                </span>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary shrink-0" />
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="bg-transparent border-none focus:ring-0 p-0 w-full text-sm font-semibold text-primary cursor-pointer appearance-none outline-none"
                  >
                    <option value="All Neighborhoods">All Neighborhoods</option>
                    <option value="Downtown Core">Downtown Core</option>
                    <option value="Westwood Heights">Westwood Heights</option>
                    <option value="Oakwood Park">Oakwood Park</option>
                    <option value="Bayside Harbor">Bayside Harbor</option>
                  </select>
                </div>
              </div>

              {/* Middle Divider */}
              <div className="w-full md:w-px h-px md:h-12 bg-slate-200/80"></div>

              {/* Property Type Select */}
              <div className="flex-1 w-full text-left px-3">
                <span className="text-xxs font-bold text-on-surface-variant uppercase tracking-widest block mb-1">
                  PROPERTY TYPE
                </span>
                <div className="flex items-center gap-2">
                  <Home className="w-5 h-5 text-primary shrink-0" />
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="bg-transparent border-none focus:ring-0 p-0 w-full text-sm font-semibold text-primary cursor-pointer appearance-none outline-none"
                  >
                    <option value="Modern Villa">Modern Villa</option>
                    <option value="Luxury Apartment">Luxury Apartment</option>
                    <option value="Estate Home">Estate Home</option>
                    <option value="Beachfront Property">Beachfront Property</option>
                  </select>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full md:w-auto bg-primary text-white px-8 py-4.5 rounded-xl font-bold hover:opacity-95 transition-all text-xs flex items-center justify-center gap-2 font-label-md shrink-0 shadow-lg active:scale-95"
              >
                <Search className="w-4 h-4" />
                <span>Search Homes</span>
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Bento Grid: Featured Listings (Recent Homes) */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
          <div>
            <h2 className="font-headline-lg text-3xl font-bold tracking-tight text-primary mb-2">Recent Homes</h2>
            <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
              Hand-selected listings that define modern elegance.
            </p>
          </div>
          <button
            onClick={() => {
              onSearchApply("All Neighborhoods", "All Types");
              onTabChange("listings");
              window.scrollTo({ top: 300, behavior: "smooth" });
            }}
            className="text-primary font-bold text-xs pb-1 border-b-2 border-primary hover:pb-1.5 transition-all flex items-center gap-1 shrink-0"
          >
            <span>View All Properties</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[380px] lg:auto-rows-[420px]">
          {/* Large Obsidian Villa Card (cols 8) */}
          {obsidianVilla && (
            <div
              onClick={() => {
                onTabChange("listings");
                window.scrollTo({ top: 300, behavior: "smooth" });
              }}
              className="md:col-span-8 group relative overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 border border-outline-variant/10 cursor-pointer"
            >
              <img
                src={obsidianVilla.image}
                alt={obsidianVilla.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-secondary text-white px-3.5 py-1 rounded text-caption text-xxs font-bold uppercase tracking-wider shadow-sm">
                  NEW LISTING
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white select-text">
                <p className="font-headline-md text-2xl md:text-3xl font-extrabold mb-1">
                  {formatPrice(obsidianVilla.price)}
                </p>
                <p className="font-body-md text-sm md:text-base opacity-90 mb-4 font-semibold">
                  {obsidianVilla.title} • {obsidianVilla.location}
                </p>
                <div className="flex flex-wrap gap-5 border-t border-white/20 pt-4 text-xs font-medium">
                  <span className="flex items-center gap-2">
                    <Bed className="w-4 h-4 opacity-85" /> {obsidianVilla.beds} Beds
                  </span>
                  <span className="flex items-center gap-2">
                    <Bath className="w-4 h-4 opacity-85" /> {obsidianVilla.baths} Baths
                  </span>
                  <span className="flex items-center gap-2">
                    <Square className="w-4 h-4 opacity-85" /> {obsidianVilla.sqft.toLocaleString()} sqft
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Secondary Cards */}
          {otherFeatured.map((prop, index) => {
            const isLarge = index === 2; // Make the last card col-span-8 and the first two col-span-4 to match mockup layout!
            return (
              <div
                key={prop.id}
                onClick={() => {
                  onTabChange("listings");
                  window.scrollTo({ top: 300, behavior: "smooth" });
                }}
                className={`group relative overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 border border-outline-variant/10 cursor-pointer ${
                  isLarge ? "md:col-span-8" : "md:col-span-4"
                }`}
              >
                <img
                  src={prop.image}
                  alt={prop.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white select-text">
                  <p className="font-headline-md text-xl md:text-2xl font-bold mb-1">
                    {formatPrice(prop.price)}
                  </p>
                  <p className="text-xs md:text-sm font-medium opacity-90">{prop.title} • {prop.location}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trusted Advisor Intro Section */}
      <section className="bg-[#ECEEF0] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Professional Portrait Graphic */}
          <div className="relative group">
            <div className="absolute -top-4 -left-4 w-28 h-28 bg-[#A4F1B2]/50 rounded-full -z-10 blur-xl"></div>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDm5Qr5OOqL1nfzValn-OsuDU12yo5N7hLGDn3ouN8ft0oVmsmp8N6BBcppZoMfiRIQ8TjjeDIntaaV5u9PSOuH-SNgSiN6GDIeEXxHv--RV1yVC1fiooM6U3upWKIBSQf7swtM63sygF94saUou6Ae6R68r_8m5GRcALCqCpx-A2dEesmeBqfZsOESwqY5GoBQOTSBntJxqua4_e2jzoJiW0pZ4GUkEmBAnfWBYjpm4Qc2aEgtJ86A"
              alt="Jonathan Vance Real Estate Advisor Professional Portrait"
              referrerPolicy="no-referrer"
              className="rounded-2xl shadow-2xl grayscale-[20%] w-full aspect-[4/5] object-cover border border-slate-300"
            />
            {/* Absolute badge */}
            <div className="absolute -bottom-6 -right-3 md:-right-6 bg-white/95 backdrop-blur-sm p-5 rounded-2xl shadow-xl max-w-[240px] border border-outline-variant/30 text-left select-none">
              <p className="font-headline-md text-2xl font-black text-primary leading-none mb-1">15+ Years</p>
              <p className="text-xxs font-bold text-on-surface-variant uppercase tracking-widest">
                OF UNPARALLELED EXPERTISE
              </p>
            </div>
          </div>

          {/* Right: Intro narratives */}
          <div className="text-left">
            <span className="text-secondary text-xxs font-bold tracking-widest mb-3 block uppercase">
              YOUR TRUSTED ADVISOR
            </span>
            <h2 className="font-headline-xl text-3xl md:text-5xl font-black tracking-tight text-primary mb-6 leading-tight">
              Simplifying Your Path to the Perfect Home
            </h2>
            <p className="font-body-lg text-sm md:text-base text-on-surface-variant mb-6 leading-relaxed">
              Hello, I'm Jonathan Vance. I believe that real estate is more than just transactions; it's about building futures. My mission is to provide a seamless, stress-free experience where your vision is the priority.
            </p>
            <p className="font-body-md text-xs md:text-sm text-on-surface-variant mb-10 leading-relaxed">
              With a deep understanding of market nuances and a commitment to transparent communication, I guide my clients through every step—from the first showing to the final signature. Let's find a place that truly feels like home.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <button
                onClick={() => {
                  onTabChange("about");
                  window.scrollTo({ top: 500, behavior: "smooth" });
                }}
                className="bg-primary text-white hover:bg-slate-900 px-8 py-4 rounded-xl font-bold transition-all text-xs shadow-md active:scale-95"
              >
                My Full Story
              </button>

              <div className="flex items-center gap-3">
                <button
                  onClick={onBookConsultation}
                  className="w-12 h-12 rounded-full border border-slate-300 hover:border-primary hover:bg-primary hover:text-white flex items-center justify-center text-primary transition-all shadow-sm shrink-0"
                  aria-label="Call Jonathan Vance"
                >
                  <Phone className="w-4 h-4" />
                </button>
                <div className="text-left font-sans">
                  <p className="text-xxs text-on-surface-variant font-bold uppercase tracking-widest leading-none mb-1">
                    LET'S CHAT
                  </p>
                  <p className="text-sm font-bold text-primary">+1 (555) 012-3456</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials (Client Stories) */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16 select-text">
          <h2 className="font-headline-lg text-3xl font-bold tracking-tight text-primary mb-3">
            Happy Client Stories
          </h2>
          <p className="text-on-surface-variant text-sm md:text-base max-w-xl mx-auto">
            Don't just take my word for it. Hear from the families and individuals who found their perfect space through EliteEstates.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-white p-6 md:p-8 rounded-2xl border border-outline-variant/30 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div>
                {/* Stars */}
                <div className="flex text-amber-500 mb-6 gap-0.5">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="font-body-md text-xs md:text-sm text-primary italic mb-6 leading-relaxed">
                  {t.text}
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-outline-variant/50 shrink-0">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left font-sans">
                  <p className="font-bold text-primary text-sm leading-tight">{t.name}</p>
                  <p className="text-xxs text-on-surface-variant font-medium mt-0.5">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Subscribe CTA Banner */}
      <section className="mb-16 md:mb-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto bg-primary rounded-3xl p-8 md:p-16 text-center relative overflow-hidden shadow-2xl">
          {/* Ambient blur circle element */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-600 opacity-25 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

          <div className="relative z-10 select-text">
            <h2 className="font-headline-xl text-3xl md:text-5xl text-white font-extrabold mb-4 tracking-tight">
              Ready to find your place?
            </h2>
            <p className="text-white/80 font-body-lg text-sm md:text-base max-w-xl mx-auto mb-10 leading-relaxed">
              Sign up for our exclusive market updates and get early access to new property listings before they hit the market.
            </p>

            {newsletterSuccess ? (
              <div className="bg-white/15 max-w-lg mx-auto py-5 px-6 rounded-xl border border-white/20 text-white flex items-center justify-center gap-3 animate-fade-in shadow-inner">
                <Sparkles className="w-5 h-5 text-[#A4F1B2] animate-spin" />
                <span className="text-xs font-semibold">Thank you! You have been subscribed successfully.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-grow bg-white/10 border border-white/20 text-white placeholder:text-white/50 px-5 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/40 text-sm font-medium"
                />
                <button
                  type="submit"
                  className="bg-white text-primary font-bold text-xs px-8 py-4 rounded-xl hover:bg-slate-100 transition-all shadow-md active:scale-95 whitespace-nowrap shrink-0"
                >
                  Get Updates
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
