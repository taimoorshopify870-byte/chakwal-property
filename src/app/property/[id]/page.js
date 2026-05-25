"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import MediaGallery from "@/components/MediaGallery";
import { PROPERTIES } from "@/data/mockData";
import { 
  ArrowLeft, 
  MapPin, 
  ShieldCheck, 
  ChevronRight, 
  Info,
  CheckCircle,
  FileText,
  Building,
  Phone,
  Flame,
  Zap
} from "lucide-react";

export default function PropertyDetail() {
  const router = useRouter();
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  // Dynamic initialization to combine static properties and user-created localStorage properties
  useEffect(() => {
    if (typeof window !== "undefined") {
      const customProps = JSON.parse(localStorage.getItem("custom_properties") || "[]");
      let allProps = customProps;
      if (customProps.length > 0 && !customProps.some(p => p.id === PROPERTIES[0].id)) {
        allProps = [...PROPERTIES, ...customProps];
      } else if (customProps.length === 0) {
        allProps = PROPERTIES;
      }
      const found = allProps.find((p) => p.id === id);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProperty(found || null);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <main className="flex-grow min-h-screen bg-[#050508] flex items-center justify-center text-center p-6">
        <div className="glass-panel rounded-3xl p-12 max-w-md bg-[#0d0d12] border border-white/5">
          <div className="animate-pulse flex flex-col items-center space-y-4">
            <div className="w-12 h-12 bg-white/5 rounded-full" />
            <div className="w-48 h-6 bg-white/5 rounded-md" />
            <div className="w-64 h-4 bg-white/5 rounded-md" />
          </div>
        </div>
      </main>
    );
  }

  if (!property) {
    return (
      <main className="flex-grow min-h-screen bg-[#050508] flex items-center justify-center text-center p-6">
        <div className="glass-panel rounded-3xl p-12 max-w-md bg-[#0d0d12] border border-white/5">
          <h2 className="text-2xl font-heading font-bold text-white mb-2">Property Not Found</h2>
          <p className="text-base text-gray-300 mb-6 leading-relaxed">
            The property listing you are trying to view does not exist or has been archived.
          </p>
          <Link
            href="/"
            className="px-6 py-3.5 rounded-xl text-base font-bold uppercase tracking-wider font-heading text-black bg-[#cbb279] hover:bg-[#bca167] transition-all"
          >
            Return to Directory
          </Link>
        </div>
      </main>
    );
  }

  const { title, type, purpose, price, size, location, sector, description, images, features, c2c, streetSize, suiGas, electricity, brokers } = property;
  const primaryBroker = brokers && brokers.length > 0 ? brokers[0] : null;

  return (
    <main className="flex-grow pb-24 relative overflow-hidden bg-[#050508]">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[50%] left-1/4 w-[500px] h-[500px] rounded-full bg-[#cbb279]/5 blur-[100px] pointer-events-none" />

      {/* Premium Navbar */}
      <Navbar />

      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-6">
        {/* Breadcrumb & Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-base font-bold tracking-wider font-heading uppercase text-gray-400 hover:text-[#cbb279] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Back to Listings
          </button>
          
          <div className="flex items-center gap-2 text-base text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">Portal</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#cbb279] font-bold">{sector}</span>
          </div>
        </div>

        {/* Title & Price Header Area */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4 pb-6 border-b border-white/5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-4 py-1.5 rounded-xl text-base font-bold uppercase tracking-wider font-heading text-black bg-[#cbb279]">
                {purpose === "Buy" ? "For Sale" : "For Rent"}
              </span>
              <span className="px-4 py-1.5 rounded-xl text-base font-semibold tracking-wider uppercase font-heading bg-white/5 text-gray-300 border border-white/5">
                {type}
              </span>
              {c2c ? (
                <span className="px-4 py-1.5 rounded-xl text-base font-bold uppercase tracking-wider font-heading bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  C2C Exclusive
                </span>
              ) : (
                <span className="px-4 py-1.5 rounded-xl text-base font-bold uppercase tracking-wider font-heading bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  Verified Brokerage
                </span>
              )}
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-heading font-semibold text-white tracking-tight leading-tight max-w-4xl text-gradient-gold">
              {title}
            </h1>

            <p className="text-base text-gray-300 flex items-center gap-2 font-medium">
              <MapPin className="w-5 h-5 text-[#cbb279]" />
              {location}
            </p>
          </div>

          <div className="text-left lg:text-right shrink-0">
            <span className="block text-base tracking-wider text-amber-500/80 uppercase font-bold font-heading mb-1">
              Asking Price
            </span>
            <span className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
              {price}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Gallery, Broker Card, & Infrastructure specs (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Media Gallery */}
          <MediaGallery images={images} title={title} />

          {/* DESIGNATED BROKER & CONTACT details (Directly under images!) */}
          {!c2c && primaryBroker && (
            <div className="glass-panel rounded-3xl p-6 bg-[#0d0d12] border border-amber-500/20 relative overflow-hidden shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/5 via-transparent to-transparent pointer-events-none" />
              
              <span className="block text-xs font-bold text-[#cbb279] tracking-widest uppercase font-heading mb-3">
                Designated Listing Advisor
              </span>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <img
                    src={primaryBroker.avatar}
                    alt={primaryBroker.name}
                    className="w-16 h-16 rounded-full object-cover border border-[#cbb279]/30"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-white font-heading leading-none">
                        {primaryBroker.name}
                      </h3>
                      <span className="text-xs text-[#cbb279] bg-[#cbb279]/15 px-2 py-0.5 rounded font-extrabold border border-amber-500/20">
                        {primaryBroker.commissionRate} Commission Rate
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 font-sans">{primaryBroker.agency}</p>
                    <p className="text-sm text-[#cbb279] font-semibold font-sans mt-1 flex items-center gap-1.5">
                      <Phone className="w-4 h-4" /> {primaryBroker.phone}
                    </p>
                  </div>
                </div>

                <a
                  href={primaryBroker.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-base font-bold tracking-wider font-heading uppercase text-black bg-gradient-to-r from-[#cbb279] to-[#bca167] hover:brightness-110 active:scale-95 transition-all text-center flex items-center justify-center gap-2 shadow-md"
                >
                  Contact on WhatsApp
                </a>
              </div>
            </div>
          )}

          {/* Infrastructure & Utilities Panel (Road and utility specifications) */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4 bg-[#0d0d12] border border-white/5">
            <h2 className="text-xl font-heading font-bold text-white tracking-tight border-b border-white/5 pb-3 flex items-center gap-2">
              <Building className="w-5 h-5 text-[#cbb279]" /> Road & Utility Infrastructure Details
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-base">
              <div className="p-4 rounded-xl bg-white/3 border border-white/5 flex flex-col justify-center">
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Street / Gali Size</span>
                <span className="text-lg font-bold text-white">{streetSize || "20 Feet Wide"}</span>
              </div>
              
              <div className="p-4 rounded-xl bg-white/3 border border-white/5 flex flex-col justify-center">
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-amber-500" /> Sui Gas Supply
                </span>
                <span className={`text-lg font-bold ${suiGas !== false ? "text-emerald-400" : "text-rose-400"}`}>
                  {suiGas !== false ? "Connected" : "Not Available"}
                </span>
              </div>
              
              <div className="p-4 rounded-xl bg-white/3 border border-white/5 flex flex-col justify-center">
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-500" /> Electricity (WAPDA)
                </span>
                <span className={`text-lg font-bold ${electricity !== false ? "text-emerald-400" : "text-rose-400"}`}>
                  {electricity !== false ? "Available" : "Not Available"}
                </span>
              </div>
            </div>
          </div>

          {/* Description Block */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4 bg-[#0d0d12] border border-white/5">
            <h2 className="text-xl font-heading font-bold text-white tracking-tight border-b border-white/5 pb-3">
              Property Description
            </h2>
            <p className="text-base text-gray-300 leading-relaxed font-medium whitespace-pre-line">
              {description}
            </p>
          </div>

          {/* Specifications / Features Grid */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4 bg-[#0d0d12] border border-white/5">
            <h2 className="text-xl font-heading font-bold text-white tracking-tight border-b border-white/5 pb-3">
              Elite Premium Amenities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-3 py-1.5">
                  <div className="w-6 h-6 rounded-full bg-[#cbb279]/10 border border-[#cbb279]/20 flex items-center justify-center shrink-0">
                    <CheckCircle className="w-4 h-4 text-[#cbb279]" />
                  </div>
                  <span className="text-base text-gray-200 font-medium">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Price Indexes & Quick Overview (1/3 width) */}
        <div className="space-y-6">
          
          {/* Executive Overview Panel */}
          <div className="glass-panel rounded-3xl p-6 relative overflow-hidden space-y-6 bg-[#0d0d12] border border-white/5">
            <div className="absolute inset-0 bg-gradient-to-br from-white/2 via-transparent to-transparent pointer-events-none" />

            <div className="pb-4 border-b border-white/5">
              <span className="block text-base text-amber-500/80 font-bold uppercase tracking-wider font-heading mb-1.5">
                Property Scale
              </span>
              <div className="flex justify-between items-baseline">
                <span className="text-2xl font-heading font-bold text-white">{size}</span>
                <span className="text-base text-[#cbb279] font-bold bg-[#cbb279]/10 px-3 py-1 rounded-md">
                  {type}
                </span>
              </div>
            </div>

            {/* Quick specifications breakdown */}
            <div className="space-y-4 text-base">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Sector Division</span>
                <span className="text-white font-semibold">{sector}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Transaction Model</span>
                <span className="text-white font-semibold">{c2c ? "Owner Direct (C2C)" : "Verified Brokerage"}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Verification Status</span>
                <span className="text-emerald-400 font-bold flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 animate-pulse" /> Fully Cleared
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Possession Type</span>
                <span className="text-white font-semibold">Immediate Transfer</span>
              </div>
            </div>

            {/* Premium CTA Box */}
            <div className="pt-2">
              <button className="w-full py-4 rounded-2xl text-base font-bold tracking-wider font-heading uppercase text-black bg-gradient-to-r from-[#cbb279] to-[#bca167] hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(203,178,121,0.25)]">
                Secure Bid Reservation
              </button>
            </div>
          </div>

          {/* Secure TMA Legal Information */}
          <div className="glass-panel rounded-3xl p-6 space-y-5 bg-[#0d0d12] border border-white/5">
            <div className="flex items-center gap-2 text-amber-500/90 border-b border-white/5 pb-2">
              <Info className="w-5 h-5" />
              <span className="text-base font-bold uppercase tracking-wider font-heading">
                Registry Checklist
              </span>
            </div>
            
            <p className="text-base text-gray-300 leading-relaxed">
              Always request the registered TMA (Tehsil Municipal Administration) maps, verified Fard documents, and biometric registration records of the seller. 
            </p>

            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5">
                <FileText className="w-5 h-5 text-[#cbb279] shrink-0" />
                <span className="text-base text-gray-300 font-medium">Biometric Verification mandatory</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5">
                <FileText className="w-5 h-5 text-[#cbb279] shrink-0" />
                <span className="text-base text-gray-300 font-medium">NDC verification pre-cleared</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}
