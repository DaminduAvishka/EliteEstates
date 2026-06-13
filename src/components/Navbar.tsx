/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Menu, X, Calendar, Compass, Info, Mail, Home } from "lucide-react";

interface NavbarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  onBookConsultationClick: () => void;
}

export default function Navbar({ currentTab, onTabChange, onBookConsultationClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "listings", label: "Listings", icon: Compass },
    { id: "about", label: "About", icon: Info },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  const handleNavClick = (tabId: string) => {
    onTabChange(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 transition-shadow">
        <div className="flex justify-between items-center px-4 md:px-8 py-4 w-full max-w-7xl mx-auto">
          {/* Logo */}
          <a
            className="font-headline-md text-xl md:text-2xl font-black text-primary tracking-tight select-none cursor-pointer"
            onClick={() => handleNavClick("home")}
          >
            EliteEstates
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex gap-8 items-center">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <a
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`cursor-pointer transition-all duration-200 text-sm font-semibold pb-1 border-b-2 ${
                    isActive
                      ? "text-primary border-primary font-bold"
                      : "text-on-surface-variant/80 border-transparent hover:text-primary hover:border-primary/40"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* CTAs */}
          <div className="flex items-center gap-3">
            <button
              onClick={onBookConsultationClick}
              className="bg-primary text-white hover:bg-slate-900 px-5 py-2.5 rounded-lg transition-all text-xs font-semibold select-none shadow active:scale-95"
            >
              Book Consultation
            </button>

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-primary hover:bg-slate-100 rounded-lg transition-colors border border-outline-variant/10"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 animate-spin" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setMobileMenuOpen(false)}>
          <div
            className="absolute top-16 right-0 left-0 bg-white p-6 border-b border-outline-variant/20 shadow-2xl space-y-4 animate-fade-in flex flex-col z-50"
            onClick={(e) => e.stopPropagation()}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-4 py-3 px-4 rounded-xl text-sm font-bold text-left transition-all ${
                    isActive
                      ? "bg-slate-100 text-primary border-l-4 border-primary"
                      : "text-on-surface-variant hover:bg-slate-50"
                  }`}
                >
                  <Icon className="w-4 h-4 text-on-surface-variant" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="pt-2 border-t border-outline-variant/10">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookConsultationClick();
                }}
                className="w-full bg-primary text-white py-3 rounded-lg text-sm font-bold shadow-md flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Private Consultation </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
