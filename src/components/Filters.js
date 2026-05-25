"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, MapPin, Building, ChevronDown, Check, RefreshCw, X } from "lucide-react";
import { SECTORS } from "@/data/mockData";

export default function Filters({ filters, setFilters }) {
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [showSizeDropdown, setShowSizeDropdown] = useState(false);
  const [sectorSearch, setSectorSearch] = useState("");
  
  const dropdownRef = useRef(null);
  const typeRef = useRef(null);
  const sizeRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowLocationDropdown(false);
      }
      if (typeRef.current && !typeRef.current.contains(event.target)) {
        setShowTypeDropdown(false);
      }
      if (sizeRef.current && !sizeRef.current.contains(event.target)) {
        setShowSizeDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Clear sector search when location dropdown closes
  useEffect(() => {
    if (!showLocationDropdown) {
      setSectorSearch("");
    }
  }, [showLocationDropdown]);

  const handlePurposeChange = (purpose) => {
    setFilters({ ...filters, purpose });
  };

  const handleTypeChange = (type) => {
    setFilters({ ...filters, type });
    setShowTypeDropdown(false);
  };

  const handleLocationSelect = (sector) => {
    const updatedSectors = filters.sectors.includes(sector)
      ? filters.sectors.filter((s) => s !== sector)
      : [...filters.sectors, sector];
    setFilters({ ...filters, sectors: updatedSectors });
  };

  const handleListingTypeToggle = (type) => {
    if (type === 'c2c') {
      setFilters({ ...filters, isC2C: !filters.isC2C });
    } else {
      setFilters({ ...filters, isBroker: !filters.isBroker });
    }
  };

  const clearFilters = () => {
    setFilters({
      purpose: "All",
      type: "All",
      sectors: [],
      isC2C: false,
      isBroker: false,
      searchQuery: "",
      size: "All",
    });
    setSectorSearch("");
  };

  // Filter sectors in dropdown by typed query
  const filteredSectors = SECTORS.filter((sector) =>
    sector.toLowerCase().includes(sectorSearch.toLowerCase())
  );

  return (
    <div className="w-full max-w-4xl mx-auto -mt-16 sm:-mt-24 relative z-40 px-4">
      {/* Search & Filter main deck */}
      <div className="bg-[#0b0b10] border border-white/10 rounded-3xl p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative">
        {/* Glow ambient accent */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#cbb279]/3 via-transparent to-white/3 rounded-3xl pointer-events-none" />

        {/* 1. Main Unified Search Bar (Top Layer) - Visible on ALL devices */}
        <div className="relative mb-5 z-20">
          {/* Live indicator badge */}
          <div className="absolute -top-3 right-3 flex items-center gap-1.5 bg-[#0b0b10] border border-emerald-500/30 px-2.5 py-0.5 rounded-full z-10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-bold text-emerald-400 tracking-wider uppercase">Live Results</span>
          </div>

          <div className="relative flex items-center bg-[#07070a] border border-white/10 rounded-2xl overflow-hidden focus-within:border-[#cbb279]/50 transition-all duration-300 shadow-lg">
            <div className="pl-4 pr-2 shrink-0">
              <Search className="w-5 h-5 text-[#cbb279]" />
            </div>

            <input
              type="text"
              placeholder="Search by keyword, ghar, plot, sector (e.g. Model Town)..."
              value={filters.searchQuery}
              onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
              className="w-full py-4 text-sm sm:text-base bg-transparent border-none text-white focus:outline-none focus:ring-0 placeholder-gray-500 font-sans"
            />

            {filters.searchQuery && (
              <button
                type="button"
                onClick={() => setFilters({ ...filters, searchQuery: "" })}
                className="p-2 hover:bg-white/5 rounded-lg mr-2 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* 2. Secondary Dropdowns & Quick Pills (Middle Layer) - Beautiful 4-column layout on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5 z-10 relative">

          {/* A. Location Sector Selector */}
          <div className="space-y-1.5 relative" ref={dropdownRef}>
            <span className="block text-xs font-bold text-amber-500/80 tracking-widest uppercase font-heading ml-1">
              Select Location
            </span>
            <button
              type="button"
              onClick={() => {
                setShowLocationDropdown(!showLocationDropdown);
                setShowTypeDropdown(false);
                setShowSizeDropdown(false);
              }}
              className="w-full bg-[#07070a] border border-white/10 hover:border-white/20 px-4 py-3.5 rounded-xl text-base text-left flex justify-between items-center text-gray-300 transition-colors"
            >
              <span className="flex items-center gap-2 truncate">
                <MapPin className="w-5 h-5 text-[#cbb279] shrink-0" />
                {filters.sectors.length === 0
                  ? "All Sectors"
                  : filters.sectors.length === 1
                    ? filters.sectors[0]
                    : `${filters.sectors.length} Sectors`}
              </span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>

            {showLocationDropdown && (
              <div className="absolute left-0 right-0 mt-2 max-h-80 overflow-y-auto p-1.5 rounded-2xl border border-white/15 bg-[#0b0b10] shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-50">
                {/* Embedded Search input inside dropdown list */}
                <div className="p-2 sticky top-0 bg-[#0b0b10] border-b border-white/5 mb-2 z-10">
                  <div className="relative flex items-center bg-[#07070a] border border-white/10 rounded-xl overflow-hidden focus-within:border-[#cbb279]/50 transition-all duration-300">
                    <div className="pl-3 pr-1 shrink-0">
                      <Search className="w-4 h-4 text-[#cbb279]/80" />
                    </div>
                    <input
                      type="text"
                      placeholder="Search Mohalla..."
                      value={sectorSearch}
                      onChange={(e) => setSectorSearch(e.target.value)}
                      className="w-full py-2 text-sm bg-transparent border-none text-white focus:outline-none focus:ring-0 placeholder-gray-500 font-sans"
                    />
                    {sectorSearch && (
                      <button
                        type="button"
                        onClick={() => setSectorSearch("")}
                        className="p-1.5 hover:bg-white/5 rounded-lg mr-1 text-gray-400 hover:text-white"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {filteredSectors.map((sector) => (
                  <button
                    key={sector}
                    type="button"
                    onClick={() => handleLocationSelect(sector)}
                    className={`w-full px-3 py-2.5 rounded-xl text-sm text-left transition-all flex items-center justify-between ${filters.sectors.includes(sector)
                        ? "bg-[#cbb279]/15 text-[#cbb279] font-bold"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                      }`}
                  >
                    <div className="flex flex-col">
                      <span className="text-base font-semibold">{sector}</span>
                    </div>
                    {filters.sectors.includes(sector) && (
                      <Check className="w-4 h-4 text-[#cbb279]" />
                    )}
                  </button>
                ))}

                {filteredSectors.length === 0 && (
                  <div className="p-4 text-center text-sm text-gray-400 font-light font-sans">
                    No Mohallas found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* B. Property Type Selector */}
          <div className="space-y-1.5 relative" ref={typeRef}>
            <span className="block text-xs font-bold text-amber-500/80 tracking-widest uppercase font-heading ml-1">
              Property Type
            </span>
            <button
              type="button"
              onClick={() => {
                setShowTypeDropdown(!showTypeDropdown);
                setShowLocationDropdown(false);
                setShowSizeDropdown(false);
              }}
              className="w-full bg-[#07070a] border border-white/10 hover:border-white/20 px-4 py-3.5 rounded-xl text-base text-left flex justify-between items-center text-gray-300 transition-colors"
            >
              <span className="flex items-center gap-2">
                <Building className="w-5 h-5 text-[#cbb279] shrink-0" />
                {filters.type === "All" ? "All Types" : filters.type}
              </span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>

            {showTypeDropdown && (
              <div className="absolute left-0 right-0 mt-2 p-1.5 rounded-2xl border border-white/15 bg-[#0b0b10] shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-50">
                {["All", "Ghar", "Plot", "Shop"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => handleTypeChange(t)}
                    className="w-full px-3 py-2.5 rounded-xl text-base text-left text-gray-300 hover:text-white hover:bg-white/5 transition-all flex items-center justify-between"
                  >
                    <span>{t === "All" ? "All Types" : t}</span>
                    {filters.type === t && <Check className="w-4 h-4 text-[#cbb279]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* C. Property Size Selector (Web & Mobile Integrated!) */}
          <div className="space-y-1.5 relative" ref={sizeRef}>
            <span className="block text-xs font-bold text-amber-500/80 tracking-widest uppercase font-heading ml-1">
              Property Size
            </span>
            <button
              type="button"
              onClick={() => {
                setShowSizeDropdown(!showSizeDropdown);
                setShowLocationDropdown(false);
                setShowTypeDropdown(false);
              }}
              className="w-full bg-[#07070a] border border-white/10 hover:border-white/20 px-4 py-3.5 rounded-xl text-base text-left flex justify-between items-center text-gray-300 transition-colors"
            >
              <span className="flex items-center gap-2">
                <Building className="w-5 h-5 text-[#cbb279] shrink-0" />
                {filters.size === "All" ? "All Sizes" : filters.size}
              </span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>

            {showSizeDropdown && (
              <div className="absolute left-0 right-0 mt-2 p-1.5 rounded-2xl border border-white/15 bg-[#0b0b10] shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-50">
                {["All", "1 Marla", "3 Marla", "5 Marla", "10 Marla", "1 Kanal", "5 Kanal"].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => {
                      setFilters({ ...filters, size: sz });
                      setShowSizeDropdown(false);
                    }}
                    className="w-full px-3 py-2.5 rounded-xl text-base text-left text-gray-300 hover:text-white hover:bg-white/5 transition-all flex items-center justify-between"
                  >
                    <span>{sz === "All" ? "All Sizes" : sz}</span>
                    {filters.size === sz && <Check className="w-4 h-4 text-[#cbb279]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* D. Purpose Segments */}
          <div className="space-y-1.5">
            <span className="block text-xs font-bold text-amber-500/80 tracking-widest uppercase font-heading ml-1">
              Purpose
            </span>
            <div className="flex bg-[#07070a] border border-white/10 rounded-xl p-1 h-[53px]">
              {["All", "Buy", "Rent"].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => handlePurposeChange(p)}
                  className={`flex-1 rounded-lg text-sm font-bold transition-all duration-300 ${filters.purpose === p
                      ? "bg-[#cbb279] text-black shadow-sm"
                      : "text-gray-400 hover:text-white"
                    }`}
                >
                  {p === "All" ? "Any" : p === "Buy" ? "Buy" : "Rent"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Bottom Row: Listing Model Selector (C2C vs Broker) & Reset Action Bar (Bottom Layer) */}
        <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 pt-4 border-t border-white/10">
          <div className="hidden md:flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => handleListingTypeToggle("c2c")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 ${filters.isC2C
                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                  : "bg-white/3 border-white/5 text-gray-400 hover:border-white/10 hover:text-white"
                }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Direct Owner (0% Comm)
            </button>

            <button
              type="button"
              onClick={() => handleListingTypeToggle("broker")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 ${filters.isBroker
                  ? "bg-amber-500/10 text-[#cbb279] border-amber-500/30"
                  : "bg-white/3 border-white/5 text-gray-400 hover:border-white/10 hover:text-white"
                }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              Verified Brokers
            </button>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Clear Filters button - only shows when any filter is active */}
            {(filters.isC2C || filters.isBroker || filters.purpose !== "All" || filters.type !== "All" || filters.sectors.length > 0 || filters.searchQuery || (filters.size && filters.size !== "All")) && (
              <button
                type="button"
                onClick={clearFilters}
                className="px-4 py-2.5 text-sm font-bold text-amber-500/80 hover:text-[#cbb279] transition-colors flex items-center gap-1.5"
              >
                <RefreshCw className="w-4 h-4" />
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
