/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Property } from "../types";
import { Bed, Bath, Square, Heart, X, MessageSquare, Send, CheckCircle2, DollarSign, Calculator } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PropertyCardProps {
  property: Property;
  isFavorited: boolean;
  onToggleFavorite: (id: string) => void;
  onBookConsultationClick?: () => void;
}

export default function PropertyCard({
  property,
  isFavorited,
  onToggleFavorite,
  onBookConsultationClick,
}: PropertyCardProps) {
  const [showModal, setShowModal] = useState(false);
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryMsg, setInquiryMsg] = useState("");
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  // Mortgage calculator simple state
  const [homePrice, setHomePrice] = useState(property.price);
  const [downPayment, setDownPayment] = useState(Math.round(property.price * 0.2));
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

  // Computed Mortgage Payment
  const loanAmount = Math.max(0, homePrice - downPayment);
  const monthlyRate = interestRate / 100 / 12;
  const totalMonths = loanTerm * 12;
  const monthlyPayment =
    monthlyRate === 0
      ? loanAmount / totalMonths
      : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(num);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      setInquiryName("");
      setInquiryEmail("");
      setInquiryMsg("");
      setShowModal(false);
    }, 2500);
  };

  return (
    <>
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 border border-outline-variant/20 transition-all duration-300 flex flex-col h-full group">
        {/* Top Image Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden cursor-pointer" onClick={() => setShowModal(true)}>
          <img
            src={property.image}
            alt={property.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none">
            {property.badge === "NEW LISTING" || property.badge === "New" ? (
              <>
                <span className="bg-primary text-white px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider shadow-sm">
                  For Sale
                </span>
                <span className="bg-secondary text-white px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider shadow-sm">
                  New
                </span>
              </>
            ) : property.badge === "FEATURED" || property.badge === "Featured" ? (
              <>
                <span className="bg-primary text-white px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider shadow-sm">
                  For Sale
                </span>
                <span className="bg-amber-500 text-white px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider shadow-sm">
                  Featured
                </span>
              </>
            ) : property.badge === "Reduced" ? (
              <>
                <span className="bg-primary text-white px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider shadow-sm">
                  For Sale
                </span>
                <span className="bg-emerald-600 text-white px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider shadow-sm">
                  Reduced
                </span>
              </>
            ) : (
              <span className="bg-primary text-white px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider shadow-sm animate-pulse">
                For Sale
              </span>
            )}
          </div>
        </div>

        {/* Details Area */}
        <div className="p-5 flex-grow flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-headline-md text-xl font-bold text-primary tracking-tight">
                {formatPrice(property.price)}
              </h3>
              <button
                onClick={() => onToggleFavorite(property.id)}
                className={`p-2 rounded-full hover:bg-slate-100 transition-colors ${
                  isFavorited ? "text-rose-500" : "text-on-surface-variant hover:text-rose-500"
                }`}
                title="Add to Favorites"
              >
                <Heart className={`w-5 h-5 transition-all ${isFavorited ? "fill-rose-500" : ""}`} />
              </button>
            </div>

            <h4
              onClick={() => setShowModal(true)}
              className="text-primary font-semibold hover:underline cursor-pointer mb-1 text-sm md:text-base line-clamp-1"
            >
              {property.title}
            </h4>
            <p className="text-on-surface-variant text-xs md:text-sm mb-4">
              {property.location}
            </p>
          </div>

          <div>
            {/* Specs Row */}
            <div className="grid grid-cols-3 gap-2 py-3 border-t border-outline-variant/20 text-center">
              <div className="flex flex-col items-center justify-center text-on-surface-variant">
                <Bed className="w-4 h-4 mb-1 text-outline" />
                <span className="text-xs font-medium text-primary">{property.beds} Beds</span>
              </div>
              <div className="flex flex-col items-center justify-center text-on-surface-variant">
                <Bath className="w-4 h-4 mb-1 text-outline" />
                <span className="text-xs font-medium text-primary">{property.baths} Baths</span>
              </div>
              <div className="flex flex-col items-center justify-center text-on-surface-variant">
                <Square className="w-4 h-4 mb-1 text-outline" />
                <span className="text-xs font-medium text-primary">
                  {property.sqft.toLocaleString()} sqft
                </span>
              </div>
            </div>

            {/* View Details Button */}
            <button
              onClick={() => setShowModal(true)}
              className="w-full mt-3 border border-outline hover:border-primary text-primary hover:bg-slate-50 py-3 rounded-lg font-bold text-xs md:text-sm transition-all focus:outline-none"
            >
              View Details
            </button>
          </div>
        </div>
      </div>

      {/* Property Details Overlay Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            ></motion.div>

            {/* Content box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative z-10 border border-outline-variant/30 flex flex-col"
            >
              {/* Sticky Close Button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 bg-white/80 hover:bg-white backdrop-blur-sm p-2 rounded-full border border-outline-variant/30 text-primary hover:scale-105 active:scale-95 transition-all shadow-md z-20"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Main Content Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden">
                {/* Image Section */}
                <div className="relative h-64 lg:h-full lg:min-h-[500px]">
                  <img
                    src={property.image}
                    alt={property.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent lg:hidden"></div>
                  <div className="absolute bottom-6 left-6 text-white lg:hidden">
                    <span className="bg-secondary/90 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-2 inline-block">
                      {property.type}
                    </span>
                    <h2 className="text-3xl font-bold font-headline-xl">{formatPrice(property.price)}</h2>
                    <p className="text-sm opacity-90">{property.title}</p>
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
                  {/* Title & Price (Large screens) */}
                  <div className="hidden lg:block border-b border-outline-variant/10 pb-4">
                    <span className="bg-secondary/10 text-secondary px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-2 inline-block">
                      {property.type}
                    </span>
                    <h2 className="text-4xl font-extrabold text-primary mb-1 tracking-tight font-headline-xl">
                      {formatPrice(property.price)}
                    </h2>
                    <h3 className="text-lg font-bold text-primary">{property.title}</h3>
                    <p className="text-on-surface-variant text-sm mt-1">{property.location}</p>
                  </div>

                  {/* Specifications */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-3">
                      Property Specifications
                    </h4>
                    <div className="grid grid-cols-3 gap-4 text-center bg-slate-50 p-4 rounded-xl border border-outline-variant/10">
                      <div className="flex flex-col items-center">
                        <Bed className="w-5 h-5 mb-1.5 text-secondary" />
                        <span className="text-sm font-bold text-primary">{property.beds}</span>
                        <span className="text-caption text-xs text-on-surface-variant">Bedrooms</span>
                      </div>
                      <div className="flex flex-col items-center border-x border-outline-variant/20">
                        <Bath className="w-5 h-5 mb-1.5 text-secondary" />
                        <span className="text-sm font-bold text-primary">{property.baths}</span>
                        <span className="text-caption text-xs text-on-surface-variant">Bathrooms</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <Square className="w-5 h-5 mb-1.5 text-secondary" />
                        <span className="text-sm font-bold text-primary">
                          {property.sqft.toLocaleString()}
                        </span>
                        <span className="text-caption text-xs text-on-surface-variant">Square Feet</span>
                      </div>
                    </div>
                  </div>

                  {/* Tabs: Interactive Mortgage calculator & Direct Inquiry */}
                  <div className="space-y-4">
                    <div className="border-t border-outline-variant/20 pt-4">
                      <h4 className="text-sm font-bold text-primary flex items-center gap-1.5 mb-3">
                        <Calculator className="w-4 h-4 text-secondary" />
                        <span>Mortgage Estimator (6.5% APR)</span>
                      </h4>
                      <div className="space-y-3 bg-slate-50/50 p-4 rounded-xl border border-outline-variant/10 text-xs">
                        <div className="flex justify-between items-center">
                          <span className="text-on-surface-variant">Home Price:</span>
                          <span className="font-bold text-primary">{formatPrice(property.price)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-on-surface-variant">20% Down Payment:</span>
                          <span className="font-bold text-primary">{formatPrice(downPayment)}</span>
                        </div>
                        <div className="flex justify-between items-center border-t border-outline-variant/10 pt-2 text-sm">
                          <span className="font-semibold text-primary">Estimated Monthly Principal & Interest:</span>
                          <span className="font-extrabold text-secondary">{formatPrice(monthlyPayment)}/mo</span>
                        </div>
                      </div>
                    </div>

                    {/* Inquiry Form */}
                    <div className="border-t border-outline-variant/20 pt-4">
                      {inquirySubmitted ? (
                        <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl border border-emerald-200 flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 animate-bounce" />
                          <div className="text-xs">
                            <p className="font-bold">Inquiry Sent Successfully!</p>
                            <p>An EliteEstates consultant will call you shortly.</p>
                          </div>
                        </div>
                      ) : (
                        <form onSubmit={handleInquirySubmit} className="space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                            Request Private Showing
                          </h4>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              required
                              value={inquiryName}
                              onChange={(e) => setInquiryName(e.target.value)}
                              placeholder="Name"
                              className="bg-slate-50 border-none rounded-lg p-2.5 text-xs outline-none focus:ring-1 focus:ring-primary h-9 shadow-sm"
                            />
                            <input
                              type="email"
                              required
                              value={inquiryEmail}
                              onChange={(e) => setInquiryEmail(e.target.value)}
                              placeholder="Email"
                              className="bg-slate-50 border-none rounded-lg p-2.5 text-xs outline-none focus:ring-1 focus:ring-primary h-9 shadow-sm"
                            />
                          </div>
                          <div className="relative">
                            <input
                              type="text"
                              required
                              value={inquiryMsg}
                              onChange={(e) => setInquiryMsg(e.target.value)}
                              placeholder={`I'm interested in viewing ${property.title}...`}
                              className="bg-slate-50 border-none rounded-lg p-2.5 pr-10 text-xs outline-none focus:ring-1 focus:ring-primary w-full h-9 shadow-sm"
                            />
                            <button
                              type="submit"
                              className="absolute right-1 top-1 text-white bg-primary p-1 rounded hover:opacity-90 active:scale-95 transition-all shadow"
                              title="Submit Private Inquiry"
                            >
                              <Send className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </form>
                      )}
                    </div>

                    {/* Booking shortcut CTA */}
                    {onBookConsultationClick && (
                      <div className="pt-2">
                        <button
                          onClick={() => {
                            setShowModal(false);
                            onBookConsultationClick();
                          }}
                          className="w-full bg-primary hover:opacity-95 text-white py-3.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 shadow"
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>Book Direct Consultation For This Listing</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
