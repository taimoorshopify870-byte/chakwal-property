"use client";

import React from "react";
import Link from "next/link";
import { Building2, MessageSquare, ShieldCheck, Mail, Phone, MapPin, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative mt-24 bg-[#07070b] border-t border-white/5 pt-20 pb-10 overflow-hidden">
      {/* Visual Ambient Glow inside Footer */}
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] rounded-full bg-amber-500/5 blur-[80px] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-[#cbb279]/3 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand Pitch & Contact — All fonts set to 16px (text-base) */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="relative p-2 rounded-xl bg-gradient-to-tr from-amber-500/20 to-transparent border border-amber-500/30">
                <Building2 className="h-6 w-6 text-[#cbb279]" />
              </div>
              <div>
                <span className="font-heading font-semibold text-lg tracking-wider text-white uppercase">
                  Chakwal
                </span>
                <span className="block text-base tracking-[0.1em] text-amber-500/80 font-medium uppercase font-heading">
                  Estates
                </span>
              </div>
            </Link>

            <p className="text-base text-gray-300 leading-relaxed font-light">
              The gold standard of secure C2C & verified broker real estate in Chakwal, Pakistan. We facilitate direct owner negotiations and elite local brokerage with unmatched legal transparency.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2.5 text-base text-gray-300">
                <MapPin className="w-5 h-5 text-[#cbb279]/80 shrink-0" />
                <span>Talagang Road, Chakwal, Punjab</span>
              </div>
              <div className="flex items-center gap-2.5 text-base text-gray-300">
                <Phone className="w-5 h-5 text-[#cbb279]/80 shrink-0" />
                <span>+92 543 123456</span>
              </div>
              <div className="flex items-center gap-2.5 text-base text-gray-300">
                <Mail className="w-5 h-5 text-[#cbb279]/80 shrink-0" />
                <span>concierge@chakwalimperial.com</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links — All upgraded to 18px headings and 16px links */}
          <div className="space-y-6">
            <h3 className="text-lg font-heading font-bold uppercase tracking-[0.15em] text-white">
              Explore Portal
            </h3>
            <ul className="space-y-4 text-base text-gray-300">
              <li>
                <Link href="/" className="hover:text-[#cbb279] transition-colors duration-200 flex items-center gap-2">
                  <ChevronRight /> Browse All Properties
                </Link>
              </li>
              <li>
                <Link href="/#listings" className="hover:text-[#cbb279] transition-colors duration-200 flex items-center gap-2">
                  <ChevronRight /> Direct Owner (C2C) Deals
                </Link>
              </li>
              <li>
                <Link href="/#listings" className="hover:text-[#cbb279] transition-colors duration-200 flex items-center gap-2">
                  <ChevronRight /> Verified Local Advisors
                </Link>
              </li>
              <li>
                <Link href="/#about-chakwal" className="hover:text-[#cbb279] transition-colors duration-200 flex items-center gap-2">
                  <ChevronRight /> Prime Sector Demarcations
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Prime Territories Directory — Headings set to 18px, content to 16px */}
          <div className="space-y-6">
            <h3 className="text-lg font-heading font-bold uppercase tracking-[0.15em] text-white">
              Chakwal Sectors
            </h3>
            <ul className="space-y-4 text-base text-gray-300">
              <li className="flex justify-between items-center hover:text-white transition-colors cursor-pointer group">
                <span>Model Town (Bilalabad)</span>
                <span className="text-base text-amber-500/80 font-bold group-hover:underline">Elite</span>
              </li>
              <li className="flex justify-between items-center hover:text-white transition-colors cursor-pointer group">
                <span>Civil Lines (Line Park)</span>
                <span className="text-base text-amber-500/80 font-bold group-hover:underline">VIP Zone</span>
              </li>
              <li className="flex justify-between items-center hover:text-white transition-colors cursor-pointer group">
                <span>Sargodha Road Chowk</span>
                <span className="text-base text-amber-500/80 font-bold group-hover:underline">Growth</span>
              </li>
              <li className="flex justify-between items-center hover:text-white transition-colors cursor-pointer group">
                <span>Talagang Road </span>
                <span className="text-base text-amber-500/80 font-bold group-hover:underline">Commercial</span>
              </li>
              <li className="flex justify-between items-center hover:text-white transition-colors cursor-pointer group">
                <span>Chappar Bazar Hub</span>
                <span className="text-base text-amber-500/80 font-bold group-hover:underline">Traditional</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Trust Seal */}
          <div className="space-y-6">
            <h3 className="text-lg font-heading font-bold uppercase tracking-[0.15em] text-white">
              Secured Alerts
            </h3>
            <p className="text-base text-gray-300 leading-relaxed font-light">
              Receive notifications for pre-market C2C listings directly in your inbox.
            </p>
            <div className="relative">
              <input
                type="email"
                placeholder="Secure email..."
                className="w-full glass-input pl-4 pr-12 py-3.5 rounded-xl text-base"
              />
              <button className="absolute right-1.5 top-1.5 p-2 bg-[#cbb279] hover:bg-[#bca167] text-black rounded-lg transition-colors">
                <Send className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-2.5 p-4 rounded-xl bg-white/2 border border-white/5">
              <ShieldCheck className="w-5 h-5 text-[#cbb279] shrink-0" />
              <span className="text-base text-gray-300 tracking-wider uppercase font-semibold">
                TMA & LDA Compliance Ensured
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Terms — Upgraded to 16px (text-base) */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <p className="text-base text-gray-400 font-light">
            © {new Date().getFullYear()} Chakwal Estates. All Rights Reserved. Designed as a luxury digital product.
          </p>
          <div className="flex items-center gap-6 text-base text-gray-400">
            <a href="#" className="hover:text-[#cbb279] transition-colors">Registry Guideline</a>
            <span>•</span>
            <a href="#" className="hover:text-[#cbb279] transition-colors">TMA Validation Rules</a>
            <span>•</span>
            <a href="#" className="hover:text-[#cbb279] transition-colors">Terms of Verification</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Inline helper for arrows in footer lists — Set to 16px
function ChevronRight() {
  return (
    <span className="text-amber-500/80 font-bold tracking-normal text-base leading-none shrink-0">
      »
    </span>
  );
}
