/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomeView from "./views/HomeView";
import ListingsView from "./views/ListingsView";
import AboutView from "./views/AboutView";
import ContactView from "./views/ContactView";
import BookingConsultation from "./components/BookingConsultation";
import { BookingDetails } from "./types";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("home");

  // High level states shared across different screens
  const [locationFilter, setLocationFilter] = useState<string>("All Neighborhoods");
  const [typeFilter, setTypeFilter] = useState<string>("All Types");
  const [favoritedIds, setFavoritedIds] = useState<string[]>([]);
  const [bookings, setBookings] = useState<BookingDetails[]>([]);

  // Load favorites from localStorage if they exist
  useEffect(() => {
    try {
      const stored = localStorage.getItem("elite_estates_favorites");
      if (stored) {
        setFavoritedIds(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Could not read favorites from client storage:", e);
    }
  }, []);

  const handleToggleFavorite = (id: string) => {
    setFavoritedIds((prev) => {
      const updated = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem("elite_estates_favorites", JSON.stringify(updated));
      } catch (e) {
        console.warn("Could not persist favorites to client storage:", e);
      }
      return updated;
    });
  };

  const handleSearchApplyFromHero = (location: string, propertyType: string) => {
    setLocationFilter(location);
    setTypeFilter(propertyType);
  };

  const handleAddBooking = (booking: BookingDetails) => {
    setBookings((prev) => [...prev, booking]);
  };

  const handleBookConsultationTrigger = () => {
    setCurrentTab("consultation");
    window.scrollTo({ top: 100, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6] text-primary antialiased font-sans" id="main-root">
      {/* Dynamic Top Navigation Bar */}
      <Navbar
        currentTab={currentTab}
        onTabChange={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onBookConsultationClick={handleBookConsultationTrigger}
      />

      {/* Main content body with smooth animated section entries */}
      <div className="flex-grow min-h-[75vh]" id="content-container">
        <AnimatePresence mode="wait">
          {currentTab === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
            >
              <HomeView
                onTabChange={setCurrentTab}
                onSearchApply={handleSearchApplyFromHero}
                onBookConsultation={handleBookConsultationTrigger}
                isFavorited={(id) => favoritedIds.includes(id)}
                onToggleFavorite={handleToggleFavorite}
              />
            </motion.div>
          )}

          {currentTab === "listings" && (
            <motion.div
              key="listings"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
            >
              <ListingsView
                locationFilter={locationFilter}
                typeFilter={typeFilter}
                onBookConsultation={handleBookConsultationTrigger}
                favoritedIds={favoritedIds}
                onToggleFavorite={handleToggleFavorite}
              />
            </motion.div>
          )}

          {currentTab === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
            >
              <AboutView onTabChange={setCurrentTab} onBookConsultation={handleBookConsultationTrigger} />
            </motion.div>
          )}

          {currentTab === "contact" && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
            >
              <ContactView />
            </motion.div>
          )}

          {currentTab === "consultation" && (
            <motion.div
              key="consultation"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="pt-20 pb-12"
            >
              <BookingConsultation
                onAddBooking={handleAddBooking}
                onClose={() => setCurrentTab("home")}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Global Footer Block */}
      <Footer onTabChange={setCurrentTab} />
    </div>
  );
}
