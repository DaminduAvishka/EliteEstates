/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Share2, Globe } from "lucide-react";

interface FooterProps {
  onTabChange?: (tab: string) => void;
}

export default function Footer({ onTabChange }: FooterProps) {
  const handleNav = (tabId: string) => {
    if (onTabChange) {
      onTabChange(tabId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-100 border-t border-slate-200">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 py-12 w-full max-w-7xl mx-auto gap-8 text-center md:text-left">
        <div>
          <a
            onClick={() => handleNav("home")}
            className="font-headline-md text-xl font-black text-primary cursor-pointer hover:opacity-85 select-none"
          >
            EliteEstates
          </a>
          <p className="font-caption text-xs text-on-surface-variant mt-2 max-w-xs leading-relaxed">
            © 2026 EliteEstates. Your Trusted Advisor in Real Estate. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-on-surface-variant">
          <a className="hover:underline hover:text-primary transition-colors cursor-pointer">Privacy Policy</a>
          <a className="hover:underline hover:text-primary transition-colors cursor-pointer">Terms of Service</a>
          <a className="hover:underline hover:text-primary transition-colors cursor-pointer">Fair Housing</a>
          <a className="hover:underline hover:text-primary transition-colors cursor-pointer">Sitemap</a>
        </div>

        <div className="flex gap-4">
          <a
            className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm"
            title="Share"
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            <Share2 className="w-4 h-4" />
          </a>
          <a
            className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm"
            title="Language"
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            <Globe className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
