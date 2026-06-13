/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { PROPERTIES } from "../data/properties";
import PropertyCard from "../components/PropertyCard";
import { Search, MapPin, DollarSign, Home, SlidersHorizontal, RotateCcw, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ListingsViewProps {
  locationFilter: string;
  typeFilter: string;
  onBookConsultation: () => void;
  favoritedIds: string[];
  onToggleFavorite: (id: string) => void;
}

export default function ListingsView({
  locationFilter,
  typeFilter,
  onBookConsultation,
  favoritedIds,
  onToggleFavorite,
}: ListingsViewProps) {
  // Local states for filters
  const [selectedLoc, setSelectedLoc] = useState(locationFilter);
  const [selectedType, setSelectedType] = useState(typeFilter);
  const [maxPrice, setMaxPrice] = useState<number | "no-limit">("no-limit");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const [notifySuccess, setNotifySuccess] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState("");

  // Sync state with parent filters when changed outside (e.g. from Hero Search)
  useEffect(() => {
    setSelectedLoc(locationFilter);
  }, [locationFilter]);

  useEffect(() => {
    setSelectedType(typeFilter);
  }, [typeFilter]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedLoc, selectedType, maxPrice]);

  // Pricing Option helper converters
  const handlePriceChange = (val: string) => {
    if (val === "no-limit") {
      setMaxPrice("no-limit");
    } else {
      setMaxPrice(Number(val));
    }
  };

  const handleResetFilters = () => {
    setSelectedLoc("All Neighborhoods");
    setSelectedType("All Types");
    setMaxPrice("no-limit");
    setCurrentPage(1);
  };

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyEmail) return;
    setNotifySuccess(true);
    setTimeout(() => {
      setNotifySuccess(false);
      setNotifyEmail("");
    }, 2500);
  };

  // Filter properties logic
  const filteredProperties = PROPERTIES.filter((p) => {
    // Location Filter
    const matchesLoc = selectedLoc === "All Neighborhoods" || p.neighborhood === selectedLoc;
    // Type Filter
    const matchesType =
      selectedType === "All Types" || p.type.toLowerCase().includes(selectedType.toLowerCase()) || p.title.toLowerCase().includes(selectedType.toLowerCase());
    // Price Filter
    const matchesPrice = maxPrice === "no-limit" || p.price <= maxPrice;

    return matchesLoc && matchesType && matchesPrice;
  });

  // Pagination calculation
  const totalItems = filteredProperties.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProperties.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="w-full bg-[#FAF9F6]">
      {/* Title & Banner area */}
      <section className="bg-primary text-white pt-28 pb-16 px-4 md:px-8 text-center select-text">
        <h1 className="font-headline-xl text-3xl md:text-5xl font-extrabold mb-3 tracking-tight">Available Listings</h1>
        <p className="text-white/70 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
          Embark on a customized search through our hand-picked high-end modern houses, luxury apartments, and estates.
        </p>
      </section>

      {/* Floating Sticky Filter Bar */}
      <div className="sticky top-[73px] z-30 w-full px-4 md:px-8 max-w-7xl mx-auto -mt-6">
        <div className="bg-[#F1F5F9] border border-slate-200 shadow-lg rounded-2xl p-4 flex flex-col lg:flex-row items-center gap-4">
          <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider shrink-0 mr-2">
            <SlidersHorizontal className="w-4 h-4 text-secondary" />
            <span>Refine Search</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
            {/* Location Select */}
            <div className="bg-white border border-slate-200/50 rounded-xl p-2.5 flex items-center gap-2 shadow-sm.5">
              <MapPin className="w-4 h-4 text-secondary shrink-0" />
              <select
                value={selectedLoc}
                onChange={(e) => setSelectedLoc(e.target.value)}
                className="bg-transparent border-none focus:ring-0 p-0 w-full text-xs font-semibold text-primary cursor-pointer appearance-none outline-none"
              >
                <option value="All Neighborhoods">All Neighborhoods</option>
                <option value="Downtown Core">Downtown Core</option>
                <option value="Westwood Heights">Westwood Heights</option>
                <option value="Oakwood Park">Oakwood Park</option>
                <option value="Bayside Harbor">Bayside Harbor</option>
              </select>
            </div>

            {/* Price Max Select */}
            <div className="bg-white border border-slate-200/50 rounded-xl p-2.5 flex items-center gap-2 shadow-sm.5">
              <DollarSign className="w-4 h-4 text-secondary shrink-0" />
              <select
                value={maxPrice === "no-limit" ? "no-limit" : String(maxPrice)}
                onChange={(e) => handlePriceChange(e.target.value)}
                className="bg-transparent border-none focus:ring-0 p-0 w-full text-xs font-semibold text-primary cursor-pointer appearance-none outline-none"
              >
                <option value="no-limit">Max Price: No Limit</option>
                <option value="1500000">Under $1,500,000</option>
                <option value="2500000">Under $2,500,000</option>
                <option value="3500000">Under $3,500,000</option>
                <option value="4500000">Under $4,500,000</option>
              </select>
            </div>

            {/* Home Types Select */}
            <div className="bg-white border border-slate-200/50 rounded-xl p-2.5 flex items-center gap-2 shadow-sm.5">
              <Home className="w-4 h-4 text-secondary shrink-0" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="bg-transparent border-none focus:ring-0 p-0 w-full text-xs font-semibold text-primary cursor-pointer appearance-none outline-none"
              >
                <option value="All Types">All Property Types</option>
                <option value="Modern Villa">Modern Villa</option>
                <option value="Luxury Apartment">Luxury Apartment</option>
                <option value="Estate Home">Estate Home</option>
                <option value="Beachfront Property">Beachfront Property</option>
              </select>
            </div>
          </div>

          {/* Reset Filters Icon */}
          <button
            onClick={handleResetFilters}
            className="p-3 bg-white hover:bg-slate-50 text-slate-500 hover:text-primary rounded-xl border border-slate-200 shadow-sm transition-colors cursor-pointer shrink-0"
            title="Reset All Filters"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Grid View */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="flex justify-between items-center mb-8 pb-3 border-b border-slate-200/60 select-text">
          <p className="text-on-surface-variant font-medium text-xs md:text-sm">
            Showing <strong className="text-primary">{totalItems}</strong> matching listings
          </p>
        </div>

        <AnimatePresence mode="wait">
          {totalItems === 0 ? (
            <motion.div
              key="empty-state"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="py-20 text-center flex flex-col items-center justify-center bg-white rounded-2xl border border-outline-variant/20 p-8 shadow-sm"
            >
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-on-surface-variant">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-headline-lg text-lg md:text-xl font-bold text-primary mb-2">No Properties Meet Your Filters</h3>
              <p className="text-on-surface-variant text-sm max-w-sm mb-6 leading-relaxed">
                That's okay! Try loosening your price threshold or altering neighborhood locations to discover wider options.
              </p>
              <button
                onClick={handleResetFilters}
                className="bg-primary text-white font-bold text-xs px-6 py-3 rounded-lg hover:opacity-90 active:scale-95 transition-all shadow-sm"
              >
                Reset Search Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="listings-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6"
            >
              {currentItems.map((prop) => (
                <PropertyCard
                  key={prop.id}
                  property={prop}
                  isFavorited={favoritedIds.includes(prop.id)}
                  onToggleFavorite={onToggleFavorite}
                  onBookConsultationClick={onBookConsultation}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pagination navigation controls */}
        {totalPages > 1 && (
          <div className="mt-12 flex justify-center gap-2 select-none">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              const isActive = currentPage === pageNum;

              return (
                <button
                  key={pageNum}
                  onClick={() => {
                    setCurrentPage(pageNum);
                    window.scrollTo({ top: 300, behavior: "smooth" });
                  }}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold transition-all ${
                    isActive
                      ? "bg-primary text-white shadow-sm scale-105"
                      : "bg-white border border-slate-200 hover:border-primary text-primary"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>
        )}
      </main>

      {/* Subscription banner component */}
      <section className="bg-slate-900 text-white py-16 md:py-20 select-text overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
          <div className="lg:col-span-7">
            <span className="text-[#A4F1B2] text-xxs font-bold tracking-widest mb-3 block uppercase">
              STAY INFORMED
            </span>
            <h2 className="font-headline-xl text-3xl md:text-4xl font-extrabold mb-4 tracking-tight leading-tight">
              Never Miss a New Listing
            </h2>
            <p className="text-slate-400 font-body-lg text-sm md:text-base leading-relaxed max-w-xl">
              Real estate moves fast. Be the first to know about newly available luxury residences, pricing reductions, and off-market opportunities by matching your custom listing alerts.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm shadow-xl">
            {notifySuccess ? (
              <div className="bg-emerald-950/40 border border-emerald-500/30 text-[#A4F1B2] p-5 rounded-xl flex items-center gap-3 animate-fade-in shadow-inner">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                <div className="text-xs">
                  <p className="font-bold mb-0.5">Success!</p>
                  <p className="opacity-90">Your listing notifier is now live for {notifyEmail}.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleNotifySubmit} className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <input
                    type="email"
                    required
                    value={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-white/10 text-white placeholder:text-slate-400 border border-slate-700 focus:border-white focus:outline-none focus:ring-0 p-3 text-xs md:text-sm rounded-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-white text-primary font-bold text-xs py-3 rounded-lg hover:bg-slate-100 transition-all shadow-md active:scale-95"
                >
                  Create Custom Alerts
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
