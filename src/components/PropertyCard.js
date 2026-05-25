"use client";

import React from "react";
import Link from "next/link";
import { Bed, Bath, Move, ShieldCheck, UserCheck, ArrowUpRight } from "lucide-react";

export default function PropertyCard({ property }) {
  const { id, title, type, purpose, price, size, location, beds, baths, c2c, verified, images, brokers } = property;

  // Choose primary broker for quick preview if it is a broker listing
  const primaryBroker = !c2c && brokers.length > 0 ? brokers[0] : null;

  return (
    <div className="glass-card rounded-2xl sm:rounded-3xl overflow-hidden group flex flex-col h-full bg-[#0d0d12] border border-white/5 hover:border-white/10 transition-all duration-300">
      {/* Property Image & Badges */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
        {/* Main Background Image with Zoom */}
        <img
          src={images[0]}
          alt={title}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 ease-out brightness-[0.85]"
          loading="lazy"
        />

        {/* Top Badges (Purpose & Type) */}
        <div className="absolute top-2 left-2 right-2 sm:top-4 sm:left-4 sm:right-4 flex justify-between items-center z-10">
          <span className="px-2.5 py-1 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl text-[10px] sm:text-base font-bold uppercase tracking-wider font-heading text-black bg-[#cbb279] shadow-lg shadow-black/40">
            {purpose === "Buy" ? "For Sale" : "For Rent"}
          </span>

          <span className="px-2.5 py-1 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl text-[10px] sm:text-base font-semibold tracking-wider uppercase font-heading bg-black/80 backdrop-blur-md text-gray-200 border border-white/10">
            {type}
          </span>
        </div>

        {/* Bottom Glass Overlay Badge (C2C vs Verified Broker) */}
        <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 z-10">
          {c2c ? (
            <div className="flex items-center gap-1 sm:gap-2 px-2 py-1 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-emerald-500/20 border border-emerald-500/30 backdrop-blur-md text-emerald-400 text-[9px] sm:text-base font-bold shadow-lg">
              <UserCheck className="w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0" />
              <span className="hidden sm:inline">C2C Direct Listing</span>
              <span className="sm:hidden">C2C Direct</span>
            </div>
          ) : (
            <div className="flex items-center gap-1 sm:gap-2 px-2 py-1 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-amber-500/20 border border-amber-500/30 backdrop-blur-md text-[#cbb279] text-[9px] sm:text-base font-bold shadow-lg">
              <ShieldCheck className="w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0" />
              <span className="hidden sm:inline">Verified Broker</span>
              <span className="sm:hidden">Verified</span>
            </div>
          )}
        </div>
      </div>

      {/* Property Content */}
      <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Price & Size */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-0.5 sm:gap-2 mb-2">
            <span className="text-base sm:text-2xl font-heading font-extrabold text-white tracking-tight">
              {price}
            </span>
            <span className="text-[11px] sm:text-base text-amber-500/80 font-bold tracking-wider font-heading uppercase">
              {size}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-sm !hidden md:block  sm:text-xl font-heading font-semibold text-gray-100 mb-1 sm:mb-2 group-hover:text-[#cbb279] transition-colors duration-300 line-clamp-1">
            {title}
          </h3>

          {/* Location details */}
          <p className="text-[11px] sm:text-base text-gray-400 line-clamp-1 mb-2.5 sm:mb-4 flex items-center gap-1 sm:gap-2">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-500/40 shrink-0"></span>
            {location}
          </p>
        </div>

        {/* Specifications Section */}
        <div>
          {type === "Ghar" && (beds || baths) ? (
            <div className="hidden  md:flex items-center gap-2 sm:gap-5 py-2.5 sm:py-4 border-y border-white/5 mb-3 sm:mb-5 text-gray-300 text-[11px] sm:text-base">
              <div className="flex items-center gap-1 sm:gap-2 font-medium">
                <Bed className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#cbb279]/80 shrink-0" />
                <span>{beds}<span className="hidden sm:inline"> Beds</span><span className="sm:hidden">B</span></span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2 font-medium">
                <Bath className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#cbb279]/80 shrink-0" />
                <span>{baths}<span className="hidden sm:inline"> Baths</span><span className="sm:hidden">Ba</span></span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2 font-medium">
                <Move className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#cbb279]/80 shrink-0" />
                <span>{size}</span>
              </div>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2 sm:gap-5 py-2.5 sm:py-4 border-y border-white/5 mb-3 sm:mb-5 text-gray-300 text-[11px] sm:text-base">
              <div className="flex items-center gap-1 sm:gap-2 font-medium">
                <Move className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#cbb279]/80 shrink-0" />
                <span>{size}</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Immediate</span>
              </div>
            </div>
          )}

          {/* Footer Card: Full-width View Details CTA */}
          <div className="pt-2">
            <Link
              href={`/property/${id}`}
              className="w-full py-2.5 sm:py-3.5 rounded-xl text-xs sm:text-base font-bold tracking-wider font-heading uppercase text-white bg-white/5 hover:bg-[#cbb279] hover:text-black border border-white/10 hover:border-transparent transition-all duration-300 flex items-center justify-center gap-2 group/btn"
            >
              View Details
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
