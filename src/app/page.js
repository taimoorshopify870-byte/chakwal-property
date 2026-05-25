"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Filters from "@/components/Filters";
import PropertyCard from "@/components/PropertyCard";
import { PROPERTIES, SECTORS, BROKERS } from "@/data/mockData";
import {
  ShieldCheck,
  HelpCircle,
  MapPin,
  Phone,
  Star,
  X,
  ExternalLink,
  ChevronRight,
  Building2,
  TrendingUp,
  Award,
  BookOpen,
  MessageSquare,
  Sparkles,
  Zap
} from "lucide-react";

function HomeContent() {
  const searchParams = useSearchParams();
  const sectorParam = searchParams.get("sector");

  const [filters, setFilters] = useState({
    purpose: "All",
    type: "All",
    sectors: [],
    isC2C: false,
    isBroker: false,
    searchQuery: "",
    size: "All",
  });

  const [brokersList, setBrokersList] = useState([]);
  const [propertiesList, setPropertiesList] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [isMounted, setIsMounted] = useState(false);

  // Homepage Selected Broker Modal state
  const [selectedBroker, setSelectedBroker] = useState(null);

  // Load standard and custom mock listings & brokers
  const loadData = () => {
    if (typeof window !== "undefined") {
      // Custom properties
      const customProps = JSON.parse(localStorage.getItem("custom_properties") || "[]");
      let mergedProps = customProps;
      if (customProps.length > 0 && !customProps.some(p => p.id === PROPERTIES[0].id)) {
        mergedProps = [...PROPERTIES, ...customProps];
        localStorage.setItem("custom_properties", JSON.stringify(mergedProps));
      } else if (customProps.length === 0) {
        mergedProps = PROPERTIES;
      }
      setPropertiesList(mergedProps);

      // Custom brokers
      const storedBrokers = localStorage.getItem("custom_brokers");
      if (storedBrokers) {
        setBrokersList(JSON.parse(storedBrokers));
      } else {
        localStorage.setItem("custom_brokers", JSON.stringify(BROKERS));
        setBrokersList(BROKERS);
      }
    } else {
      setPropertiesList(PROPERTIES);
      setBrokersList(BROKERS);
    }
  };

  useEffect(() => {
    setIsMounted(true);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadData();

    // Listen to updates from AddPropertyModal or Dashboard actions
    window.addEventListener("properties-updated", loadData);
    return () => window.removeEventListener("properties-updated", loadData);
  }, []);

  // Listen to dynamic sector selection from Navbar dropdown menu queries
  useEffect(() => {
    if (sectorParam) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFilters((prev) => ({
        ...prev,
        sectors: [sectorParam],
        purpose: "All",
        type: "All",
        isC2C: false,
        isBroker: false,
        searchQuery: "",
        size: "All",
      }));

      // Delay slightly for render flow, then smooth scroll to matching listings
      setTimeout(() => {
        const element = document.getElementById("listings");
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 150);
    }
  }, [sectorParam]);

  // Run filter dynamically whenever filters or propertiesList change
  useEffect(() => {
    let result = propertiesList;

    // Filter by Purpose
    if (filters.purpose !== "All") {
      result = result.filter((p) => p.purpose === filters.purpose);
    }

    // Filter by Type
    if (filters.type !== "All") {
      result = result.filter((p) => p.type === filters.type);
    }

    // Filter by Sectors
    if (filters.sectors.length > 0) {
      result = result.filter((p) => filters.sectors.includes(p.sector));
    }

    // Filter by C2C Direct
    if (filters.isC2C) {
      result = result.filter((p) => p.c2c === true);
    }

    // Filter by Broker handled
    if (filters.isBroker) {
      result = result.filter((p) => p.c2c === false);
    }

    // Filter by Size (Marla/Kanal)
    if (filters.size && filters.size !== "All") {
      const selectedSize = filters.size.toLowerCase();
      result = result.filter((p) => p.size && p.size.toLowerCase().includes(selectedSize));
    }

    // Filter by Search Query
    if (filters.searchQuery && filters.searchQuery.trim() !== "") {
      const q = filters.searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          (p.title && p.title.toLowerCase().includes(q)) ||
          (p.description && p.description.toLowerCase().includes(q)) ||
          (p.location && p.location.toLowerCase().includes(q)) ||
          (p.sector && p.sector.toLowerCase().includes(q)) ||
          (p.type && p.type.toLowerCase().includes(q)) ||
          (p.size && p.size.toLowerCase().includes(q)) ||
          (p.price && p.price.toLowerCase().includes(q))
      );
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilteredProperties(result);
  }, [propertiesList, filters]);

  // Interactive Sector/Mohalla click handler
  const handleSectorClick = (sectorName) => {
    setFilters({
      purpose: "All",
      type: "All",
      sectors: [sectorName],
      isC2C: false,
      isBroker: false,
      searchQuery: "",
      size: "All",
    });

    // Smooth scroll to listings grid
    const element = document.getElementById("listings");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Find all active properties assigned to currently clicked broker
  const brokerActiveProperties = selectedBroker
    ? propertiesList.filter(p => p.brokers && p.brokers.some(b => b.id === selectedBroker.id))
    : [];

  // Filter 3 hot deals representing House, Plot, and Shop respectively for Spotlight display
  const spotlightDeals = propertiesList.filter(p =>
    p.id === "prop-1" || p.id === "prop-3" || p.id === "prop-10"
  );

  return (
    <main className="flex-grow pb-24 relative overflow-hidden bg-[#050508]">
      {/* Background Ambience Glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] right-1/4 w-[450px] h-[450px] rounded-full bg-[#cbb279]/5 blur-[100px] pointer-events-none" />

      {/* Premium Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex flex-col justify-center items-center pt-24 pb-32 px-4 bg-cover bg-center overflow-hidden">
        {/* Cinematic Backdrop Image with Slow Zoom */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 15, ease: "easeOut" }}
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat filter brightness-[0.35]"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&fit=crop&q=80')" }}
        >
          {/* Solid gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-[#050508]/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050508]/90 via-transparent to-[#050508]/90" />
        </motion.div>

        {/* Floating Particles/Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {isMounted && [...Array(6)].map((_, i) => (
            // eslint-disable-next-line react/no-array-index-key
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-amber-500/40"
              // eslint-disable-next-line no-restricted-properties
              initial={{ x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800) }}
              animate={{
                y: [null, Math.random() * -300 - 100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 5 + 7,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="max-w-5xl mx-auto text-center relative z-10 pt-16 flex flex-col items-center">
          {/* Trust Banner Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full glass-panel border border-amber-500/30 text-[13px] font-extrabold text-[#cbb279] shadow-[0_0_30px_rgba(203,178,121,0.15)] tracking-widest uppercase font-heading mb-8 backdrop-blur-md"
          >
            <ShieldCheck className="w-5 h-5 text-amber-500" /> 100% Verified C2C & Broker Portal
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl sm:text-7xl font-heading font-bold tracking-tight text-white leading-[1.1] mb-6"
          >
            Find Your Legacy In <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#cbb279] via-amber-200 to-[#cbb279] drop-shadow-lg">
              Chakwal, Pakistan
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto font-medium leading-relaxed mb-10"
          >
            Discover ultra-premium homes, commercial shops, and residential plots. Connecting you directly with owners and verified local advisors under secure, transparent terms.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => {
                const el = document.getElementById("listings");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-4 rounded-full text-sm font-extrabold tracking-widest font-heading uppercase text-black bg-gradient-to-r from-[#cbb279] to-[#bca167] hover:brightness-110 active:scale-95 transition-all shadow-[0_0_30px_rgba(203,178,121,0.3)] flex items-center justify-center gap-2"
            >
              Explore Listings <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("about-chakwal");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-4 rounded-full text-sm font-extrabold tracking-widest font-heading uppercase text-white bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95 transition-all backdrop-blur-md flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4 text-amber-500" /> View Sectors
            </button>
          </motion.div>
        </div>
      </section>

      {/* Interactive Filters Panel */}
      <Filters filters={filters} setFilters={setFilters} />

      {true && (
        <React.Fragment>
          {/* 📊 Chakwal Property Stats & Investment Tracker Section */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16 relative z-20">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
            >

              <motion.div whileHover={{ y: -5 }} className="glass-panel p-6 bg-[#0d0d12]/80 backdrop-blur-xl border border-white/10 rounded-3xl flex flex-col justify-between shadow-2xl hover:border-amber-500/30 transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest group-hover:text-white transition-colors">Market Growth</span>
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                  </div>
                </div>
                <div>
                  <span className="text-3xl sm:text-4xl font-extrabold text-white block font-heading">+18.4%</span>
                  <span className="text-xs text-gray-400 mt-2 block leading-relaxed">Annual Capital Growth in Chakwal City</span>
                </div>
              </motion.div>

              <motion.div whileHover={{ y: -5 }} className="glass-panel p-6 bg-[#0d0d12]/80 backdrop-blur-xl border border-white/10 rounded-3xl flex flex-col justify-between shadow-2xl hover:border-amber-500/30 transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest group-hover:text-white transition-colors">C2C Deals</span>
                  <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-amber-500" />
                  </div>
                </div>
                <div>
                  <span className="text-3xl sm:text-4xl font-extrabold text-white block font-heading">420+</span>
                  <span className="text-xs text-gray-400 mt-2 block leading-relaxed">Verified Direct-to-Owner Listings</span>
                </div>
              </motion.div>

              <motion.div whileHover={{ y: -5 }} className="glass-panel p-6 bg-[#0d0d12]/80 backdrop-blur-xl border border-white/10 rounded-3xl flex flex-col justify-between shadow-2xl hover:border-amber-500/30 transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest group-hover:text-white transition-colors">Legal Status</span>
                  <div className="w-10 h-10 rounded-full bg-[#cbb279]/10 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-[#cbb279]" />
                  </div>
                </div>
                <div>
                  <span className="text-3xl sm:text-4xl font-extrabold text-white block font-heading">100%</span>
                  <span className="text-xs text-gray-400 mt-2 block leading-relaxed">TMA approved land registry checks</span>
                </div>
              </motion.div>

              <motion.div whileHover={{ y: -5 }} className="glass-panel p-6 bg-[#0d0d12]/80 backdrop-blur-xl border border-white/10 rounded-3xl flex flex-col justify-between shadow-2xl hover:border-amber-500/30 transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest group-hover:text-white transition-colors">Client Satisfaction</span>
                  <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center">
                    <Award className="w-5 h-5 text-purple-400" />
                  </div>
                </div>
                <div>
                  <span className="text-3xl sm:text-4xl font-extrabold text-white block font-heading">4.9 / 5.0</span>
                  <span className="text-xs text-gray-400 mt-2 block leading-relaxed">Trust rating from overseas Pakistanis</span>
                </div>
              </motion.div>

            </motion.div>
          </section>

          {/* 🔥 Hot Deals & Premium Spotlight Section */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24">
            <div className="text-center sm:text-left mb-8 pb-4 border-b border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3">
              <div>
                <span className="text-base tracking-[0.2em] font-heading font-bold text-amber-500/80 uppercase block mb-1 flex items-center gap-1.5 justify-center sm:justify-start">
                  <Sparkles className="w-5 h-5 text-amber-500 fill-current" /> Hot Deals Spotlight
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-white tracking-tight">
                  Chakwal&apos;s Highest Valued Listings
                </h2>
                <p className="text-sm text-gray-400 mt-1">
                  Top handpicked real estate opportunities recommended by premium verified agencies.
                </p>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-500 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20 shrink-0">
                Featured Projects
              </span>
            </div>

            {/* 3 Hot Spotlight cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {spotlightDeals.map((deal, index) => {
                const hasVideo = deal.video !== null;
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    key={deal.id}
                    className="group relative rounded-3xl overflow-hidden border border-amber-500/30 bg-[#0d0d12] shadow-xl hover:shadow-[0_15px_40px_rgba(203,178,121,0.15)] hover:border-amber-500/60 transition-all duration-500 flex flex-col justify-between"
                  >
                    {/* Visual Label indicators */}
                    <div className="absolute top-4 left-4 z-10 flex gap-1.5">
                      <span className="text-[10px] font-extrabold uppercase bg-amber-500 text-black px-2.5 py-1 rounded-md shadow-md">
                        ★ Premium Deal
                      </span>
                      <span className="text-[10px] font-extrabold uppercase bg-[#0b0b10]/80 backdrop-blur-md text-white px-2.5 py-1 rounded-md border border-white/10">
                        {deal.type}
                      </span>
                    </div>

                    {/* Media Image container */}
                    <div className="relative aspect-[16/10] overflow-hidden shrink-0">
                      <img
                        src={deal.images[0]}
                        alt={deal.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                    </div>

                    {/* Content Panel */}
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-gray-400 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-amber-500" /> {deal.location}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-white font-heading group-hover:text-[#cbb279] transition-colors leading-tight">
                          {deal.title}
                        </h3>
                        <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">
                          {deal.description}
                        </p>
                      </div>

                      <div className="pt-4 mt-4 border-t border-white/5 flex justify-between items-center w-full">
                        <div>
                          <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">Spotlight Price</span>
                          <span className="text-lg font-extrabold text-[#cbb279]">{deal.price}</span>
                        </div>

                        <Link
                          href={`/property/${deal.id}`}
                          className="px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider font-heading text-black bg-gradient-to-r from-[#cbb279] to-[#bca167] group-hover:brightness-110 active:scale-95 transition-all flex items-center gap-1 shadow-md"
                        >
                          View Project <ChevronRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>

                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* Verified Brokers Directory Section */}
          <section id="verified-brokers" className="scroll-mt-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 sm:mt-28">
            <div className="text-center sm:text-left mb-8 pb-4 border-b border-white/5">
              <span className="text-base tracking-[0.2em] font-heading font-bold text-amber-500/80 uppercase block mb-1">
                Verified Advisors
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-white tracking-tight">
                Chakwal ke Verified Brokers
              </h2>
              <p className="text-sm text-gray-400 mt-1">
                Broker card par click karke dekhein unke paas kaunse active plots aur houses available hain.
              </p>
            </div>

            {/* Dynamic Brokers Deck */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {brokersList.map((broker, index) => {
                const propCount = propertiesList.filter(
                  (p) => p.brokers && p.brokers.some((b) => b.id === broker.id)
                ).length;

                return (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    key={broker.id}
                    onClick={() => setSelectedBroker(broker)}
                    className="group p-5 rounded-2xl border border-white/5 bg-[#0d0d12]/50 hover:bg-[#0d0d12] hover:border-amber-500/20 transition-all duration-300 text-left flex flex-col justify-between shadow-lg hover:shadow-[0_10px_30px_rgba(203,178,121,0.1)]"
                  >
                    <div className="flex items-center gap-4.5 mb-4">
                      <img
                        src={broker.avatar}
                        alt={broker.name}
                        className="w-14 h-14 rounded-full object-cover border border-[#cbb279]/30 group-hover:scale-105 transition-transform"
                      />
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#cbb279] transition-colors font-heading leading-tight">
                          {broker.name}
                        </h3>
                        <span className="text-xs text-gray-400 block mt-0.5">{broker.agency}</span>

                        <div className="flex items-center gap-1.5 mt-1 text-xs text-amber-500">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span className="font-bold">{broker.rating} ({broker.reviews} reviews)</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/5 flex justify-between items-center w-full">
                      <span className="text-xs text-[#cbb279] font-bold bg-[#cbb279]/15 px-2 py-1 rounded">
                        {broker.commissionRate} Commission Rate
                      </span>
                      <span className="text-xs text-gray-400 font-medium">
                        {propCount} Active {propCount === 1 ? "Listing" : "Listings"}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </section>
        </React.Fragment>
      )}

      {/* Listings Section */}
      <section id="listings" className="max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16 scroll-mt-28">
        {/* Listings Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10 pb-6 border-b border-white/5">
          <div>
            <span className="text-base tracking-[0.2em] font-heading font-bold text-amber-500/80 uppercase block mb-1">
              Premium Portal
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-white tracking-tight">
              Exclusive Listings
            </h2>
          </div>

          <span className="text-base font-bold font-heading text-gray-300 bg-white/5 border border-white/5 px-5 py-2.5 rounded-xl">
            Showing {filteredProperties.length} Properties in Chakwal
          </span>
        </div>

        {/* Listings Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="glass-panel rounded-3xl p-16 text-center max-w-2xl mx-auto bg-[#0d0d12]">
            <div className="w-14 h-14 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-[#cbb279] mx-auto mb-4">
              <HelpCircle className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-heading font-bold text-white mb-2">No Properties Found</h3>
            <p className="text-base text-gray-300 mb-6 leading-relaxed">
              We couldn't find any listings matching your search requirements in Chakwal. Try resetting your search filters.
            </p>
            <button
              onClick={() =>
                setFilters({
                  purpose: "All",
                  type: "All",
                  sectors: [],
                  isC2C: false,
                  isBroker: false,
                  searchQuery: "",
                  size: "All",
                })
              }
              className="px-6 py-3.5 rounded-xl text-base font-bold tracking-wider font-heading uppercase text-black bg-[#cbb279] hover:bg-[#bca167] transition-all"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </section>

      {true && (
        <React.Fragment>
          {/* 🗺️ Chakwal Area Guide & Investment Score Advisor Section */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 sm:mt-32">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-base tracking-[0.25em] font-heading font-bold text-[#cbb279] uppercase block flex items-center gap-1.5 justify-center">
                <BookOpen className="w-5 h-5 text-amber-500" /> Area Advisor Guide
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-white tracking-tight">
                Chakwal Elite Area Investment Guide
              </h2>
              <p className="text-base text-gray-300">
                Real-world investment ratings and features analyzed by our professional advisors.
              </p>
            </div>

            {/* 4 Premium Guides */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

              <div className="glass-panel p-6 bg-[#0d0d12]/50 border border-white/5 rounded-2xl space-y-4">
                <h3 className="text-lg font-bold text-white font-heading">Model Town</h3>
                <div className="space-y-2 text-xs sm:text-sm text-gray-300">
                  <div className="flex justify-between border-b border-white/5 pb-1.5">
                    <span className="text-gray-400">Luxury Rating</span>
                    <span className="font-bold text-amber-400">9.8 / 10</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1.5">
                    <span className="text-gray-400">Sui Gas Status</span>
                    <span className="font-semibold text-emerald-400">100% Installed</span>
                  </div>
                  <div className="flex justify-between pb-1">
                    <span className="text-gray-400">Average Gali Size</span>
                    <span className="font-semibold">30 Feet Wide</span>
                  </div>
                </div>
                <p className="text-xs text-gray-400 leading-normal">
                  Most elite and highly preferred residential neighborhood with brand-new double story villas.
                </p>
              </div>

              <div className="glass-panel p-6 bg-[#0d0d12]/50 border border-white/5 rounded-2xl space-y-4">
                <h3 className="text-lg font-bold text-white font-heading">Executive Town</h3>
                <div className="space-y-2 text-xs sm:text-sm text-gray-300">
                  <div className="flex justify-between border-b border-white/5 pb-1.5">
                    <span className="text-gray-400">Growth Score</span>
                    <span className="font-bold text-amber-400">9.5 / 10</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1.5">
                    <span className="text-gray-400">electricity status</span>
                    <span className="font-semibold text-emerald-400">Fully Cleared</span>
                  </div>
                  <div className="flex justify-between pb-1">
                    <span className="text-gray-400">Average Gali Size</span>
                    <span className="font-semibold">40-60 Feet Wide</span>
                  </div>
                </div>
                <p className="text-xs text-gray-400 leading-normal">
                  Modern state-of-the-art society with wide carpeted roads and active plot inventory options.
                </p>
              </div>

              <div className="glass-panel p-6 bg-[#0d0d12]/50 border border-white/5 rounded-2xl space-y-4">
                <h3 className="text-lg font-bold text-white font-heading">Askari Town</h3>
                <div className="space-y-2 text-xs sm:text-sm text-gray-300">
                  <div className="flex justify-between border-b border-white/5 pb-1.5">
                    <span className="text-gray-400">Security Score</span>
                    <span className="font-bold text-amber-400">10 / 10</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1.5">
                    <span className="text-gray-400">Water Supply</span>
                    <span className="font-semibold text-emerald-400">Pre-installed</span>
                  </div>
                  <div className="flex justify-between pb-1">
                    <span className="text-gray-400">Family Preference</span>
                    <span className="font-semibold text-purple-400">Highly Rated</span>
                  </div>
                </div>
                <p className="text-xs text-gray-400 leading-normal">
                  Gated community sector with maximum security parameters and TMA verified plot maps.
                </p>
              </div>

              <div className="glass-panel p-6 bg-[#0d0d12]/50 border border-white/5 rounded-2xl space-y-4">
                <h3 className="text-lg font-bold text-white font-heading">New Chakwal City</h3>
                <div className="space-y-2 text-xs sm:text-sm text-gray-300">
                  <div className="flex justify-between border-b border-white/5 pb-1.5">
                    <span className="text-gray-400">Investment Rating</span>
                    <span className="font-bold text-amber-400">9.9 / 10</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1.5">
                    <span className="text-gray-400">Registry Transfer</span>
                    <span className="font-semibold text-emerald-400">Biometric Ready</span>
                  </div>
                  <div className="flex justify-between pb-1">
                    <span className="text-gray-400">Registry Fard</span>
                    <span className="font-semibold">Immediate possess</span>
                  </div>
                </div>
                <p className="text-xs text-gray-400 leading-normal">
                  Maximum commercial value scaling potential with prime location and low density shop plots.
                </p>
              </div>

            </div>
          </section>

          {/* Chakwal Sectors Spotlight */}
          <section id="about-chakwal" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 sm:mt-32">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-base tracking-[0.25em] font-heading font-bold text-[#cbb279] uppercase block">
                Territory Insights
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-white tracking-tight">
                Chakwal Sectors & Mohallas
              </h2>
              <p className="text-base text-gray-300">
                Click on any community sector below to instantly navigate and view active houses, plots, and commercial shops.
              </p>
            </div>

            {/* Dynamic Interactive Sector Map/Board */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
              {SECTORS.map((sector, index) => {
                // Dynamically calculate matching properties for this sector
                const matchingCount = propertiesList.filter((p) => p.sector === sector).length;

                return (
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10px" }}
                    transition={{ duration: 0.4, delay: (index % 8) * 0.05 }}
                    key={sector}
                    onClick={() => handleSectorClick(sector)}
                    className="group flex flex-col justify-between p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/5 bg-[#0d0d12]/50 hover:bg-[#0d0d12] hover:border-amber-500/20 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-300 text-left relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-amber-500/2 blur-[40px] pointer-events-none group-hover:bg-amber-500/5 transition-all duration-300" />

                    <div className="flex justify-between items-start gap-2 mb-4 relative z-10">
                      <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-[#cbb279] shrink-0 group-hover:scale-105 transition-transform">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-amber-500 bg-[#cbb279]/10 px-2 py-0.5 rounded-md border border-amber-500/20 shrink-0">
                        {matchingCount} {matchingCount === 1 ? "listing" : "listings"}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <h3 className="text-base sm:text-lg font-heading font-bold text-white group-hover:text-[#cbb279] transition-colors leading-tight mb-1">
                        {sector}
                      </h3>
                      <p className="text-xs text-gray-400 font-light truncate">
                        Explore listings in {sector}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </section>

          {/* 💬 Premium Buyers Testimonials Section */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 sm:mt-32">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-base tracking-[0.25em] font-heading font-bold text-[#cbb279] uppercase block flex items-center gap-1.5 justify-center">
                <MessageSquare className="w-5 h-5 text-amber-500" /> Client Success
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-white tracking-tight">
                Chakwal Property Verified Success
              </h2>
              <p className="text-base text-gray-300">
                Real stories from buyers and diaspora investors who successfully shifted registries through our platform.
              </p>
            </div>

            {/* 3 Testimonials */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              <div className="glass-panel p-6 bg-[#0d0d12]/50 border border-white/5 rounded-2xl space-y-4">
                <div className="flex text-amber-500 gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed italic">
                  "Being an overseas Pakistani living in the UK, I was extremely worried about buying land in Jahangir Town. Chakwal Estates paired me with Malik Naveed, who pre-cleared the biometrics. Secure and effortless!"
                </p>
                <div>
                  <h4 className="text-sm font-bold text-white font-heading">Chaudhry Taimoor</h4>
                  <span className="text-[10px] text-gray-400">Sellers Registry transferred, Manchester UK</span>
                </div>
              </div>

              <div className="glass-panel p-6 bg-[#0d0d12]/50 border border-white/5 rounded-2xl space-y-4">
                <div className="flex text-amber-500 gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed italic">
                  "Maine direct Owner C2C deal ke zariye 5 Marla house rent par diya. Pure system m zero hassle tha. No hidden charges, simple Urdu-English terms, fully documented, and immediate possess. Best property portal in Dhan valley."
                </p>
                <div>
                  <h4 className="text-sm font-bold text-white font-heading">Malik Khurram</h4>
                  <span className="text-[10px] text-gray-400">Property Owner, Model Town Chakwal</span>
                </div>
              </div>

              <div className="glass-panel p-6 bg-[#0d0d12]/50 border border-white/5 rounded-2xl space-y-4">
                <div className="flex text-amber-500 gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed italic">
                  "Highly recommended for verified commercial shops. Built-in road guides and Sui Gas parameters helped us narrow down Executive Town and Odherwal corner plots in minutes. Amazing interface, premium support!"
                </p>
                <div>
                  <h4 className="text-sm font-bold text-white font-heading">Raja Aurangzaib Sr.</h4>
                  <span className="text-[10px] text-gray-400">Builder & Developer, Dhan Valley</span>
                </div>
              </div>

            </div>
          </section>
        </React.Fragment>
      )}

      {/* ================= BROKER ACTIVE PORTFOLIO MODAL ================= */}
      {selectedBroker && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-[#0b0b10] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto my-8">

            {/* Close Button */}
            <button
              onClick={() => setSelectedBroker(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Profile Info Card */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 border-b border-white/5 pb-6 mb-6">
              <img
                src={selectedBroker.avatar}
                alt={selectedBroker.name}
                className="w-20 h-20 rounded-full object-cover border border-[#cbb279]/30"
              />
              <div className="text-center sm:text-left space-y-1.5 w-full">
                <div className="flex flex-col sm:flex-row items-center gap-2">
                  <h3 className="text-2xl font-bold text-white font-heading">{selectedBroker.name}</h3>
                  <span className="text-xs text-black font-extrabold bg-[#cbb279] px-2.5 py-0.5 rounded-lg border border-[#cbb279]">
                    {selectedBroker.commissionRate} Commission Rate
                  </span>
                </div>
                <p className="text-sm text-gray-300 font-medium">{selectedBroker.agency}</p>

                <p className="text-sm text-[#cbb279] font-bold flex items-center justify-center sm:justify-start gap-1">
                  <Phone className="w-4 h-4" /> {selectedBroker.phone}
                </p>
              </div>
            </div>

            {/* List of active projects under this broker */}
            <div className="space-y-4">
              <h4 className="text-base font-bold text-white font-heading uppercase tracking-wider block border-b border-white/5 pb-2">
                Active Plots, Houses & Shops Handled ({brokerActiveProperties.length})
              </h4>

              {brokerActiveProperties.length > 0 ? (
                <div className="space-y-3 max-h-[45vh] overflow-y-auto pr-1">
                  {brokerActiveProperties.map((p) => (
                    <div
                      key={p.id}
                      className="p-3 bg-[#0d0d12] border border-white/5 hover:border-amber-500/20 rounded-xl flex items-center justify-between gap-4 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images && p.images.length > 0 ? p.images[0] : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=150"}
                          alt="thumbnail"
                          className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg object-cover border border-white/10 shrink-0"
                        />
                        <div>
                          <h5 className="text-sm sm:text-base font-bold text-white font-heading line-clamp-1">
                            {p.title}
                          </h5>
                          <span className="text-xs text-gray-400 flex items-center gap-1.5 mt-0.5">
                            <MapPin className="w-3.5 h-3.5 text-[#cbb279]" /> {p.sector} • {p.size}
                          </span>
                        </div>
                      </div>

                      <div className="text-right flex flex-col items-end shrink-0 gap-1.5">
                        <span className="text-sm sm:text-base font-extrabold text-[#cbb279]">
                          {p.price}
                        </span>

                        <Link
                          href={`/property/${p.id}`}
                          onClick={() => setSelectedBroker(null)}
                          className="text-xs text-black font-extrabold bg-[#cbb279] hover:bg-[#bca167] px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all"
                        >
                          Details <ExternalLink className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center p-12 bg-white/3 border border-white/5 rounded-2xl">
                  <p className="text-sm text-gray-400 font-medium">
                    Is advisor ke paas filhal koi andr-e-meyad listings nahi hain.
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Biometrics registry aur TMA map verification under-process hain.
                  </p>
                </div>
              )}
            </div>

            {/* Direct WhatsApp Call to Action */}
            <div className="pt-6 border-t border-white/5 mt-6">
              <a
                href={selectedBroker.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-xl text-base font-bold tracking-wider font-heading uppercase text-black bg-gradient-to-r from-[#cbb279] to-[#bca167] hover:brightness-110 active:scale-95 transition-all text-center flex items-center justify-center gap-2 shadow-lg"
              >
                Contact Broker on WhatsApp
              </a>
            </div>

          </div>
        </div>
      )}
    </main>
  );
}

// Default export wrapper using React Suspense to safely load useSearchParams during dynamic build phases
export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#050508] flex items-center justify-center text-white font-sans">
        <div className="text-center space-y-4">
          <Building2 className="w-12 h-12 text-[#cbb279] animate-pulse mx-auto" />
          <h2 className="text-lg font-bold tracking-wider font-heading text-[#cbb279]">Chakwal Estates</h2>
          <p className="text-xs text-gray-400">Loading listings database...</p>
        </div>
      </div>
    }>
      <HomeContent />
    </Suspense>
  );
}
