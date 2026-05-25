"use client";

import React from "react";
import { ShieldCheck, MessageSquare, Star, BadgeCheck, CheckCircle2, User } from "lucide-react";

export default function BrokersSection({ property }) {
  const { c2c, brokers, ownerName, ownerPhone, whatsapp } = property;

  if (c2c) {
    return (
      <div className="glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        {/* Glow behind */}
        <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-emerald-500/10 blur-[60px]" />
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 relative z-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-base font-bold uppercase tracking-wider font-heading">
              C2C Exclusive Deal
            </div>
            
            <h3 className="text-2xl font-heading font-semibold text-white tracking-tight">
              Owner Direct Listing
            </h3>
            
            <p className="text-base text-gray-300 max-w-xl leading-relaxed">
              This property is listed directly by the owner. Save thousands in commission fees! All documents, land registries, and ownership proofs are verified by our team.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-base text-gray-300 font-medium">0% Commission</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-base text-gray-300 font-medium">Direct Negotiable</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-base text-gray-300 font-medium">Owner Verification</span>
              </div>
            </div>
          </div>

          <div className="w-full sm:w-auto p-6 rounded-2xl bg-white/3 border border-white/5 flex flex-col items-center justify-center text-center shrink-0 min-w-[240px]">
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3">
              <User className="w-7 h-7" />
            </div>
            <span className="block text-base text-gray-400 uppercase tracking-widest font-heading mb-1">Listed By</span>
            <span className="block text-lg font-heading font-bold text-white mb-4">{ownerName}</span>
            
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 rounded-xl text-base font-bold tracking-wider font-heading uppercase text-white bg-emerald-600 hover:bg-emerald-500 active:scale-95 transition-all shadow-[0_4px_20px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2.5"
            >
              <MessageSquare className="w-5 h-5 fill-white" />
              Contact Owner
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <ShieldCheck className="w-6 h-6 text-[#cbb279]" />
        </div>
        <div>
          <h2 className="text-2xl font-heading font-semibold text-white tracking-tight">
            Verified Local Advisors
          </h2>
          <p className="text-base text-gray-300">
            Secure, premium legal handling guaranteed by Chakwal's registered agents.
          </p>
        </div>
      </div>

      {/* Grid of Brokers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {brokers.map((broker) => (
          <div key={broker.id} className="glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between h-full">
            {/* Top Row: Avatar and Basic Details */}
            <div>
              <div className="flex justify-between items-start gap-4 mb-5">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={broker.avatar}
                      alt={broker.name}
                      className="w-16 h-16 rounded-2xl object-cover border border-amber-500/20"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-amber-500 p-0.5 rounded-full text-black">
                      <BadgeCheck className="w-4 h-4 fill-black" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-heading font-bold text-white leading-tight">
                      {broker.name}
                    </h3>
                    <span className="block text-base text-gray-300">{broker.agency}</span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <div className="flex items-center text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                        ))}
                      </div>
                      <span className="text-base text-gray-400 font-semibold">
                        ({broker.reviews} reviews)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Commission rate pill */}
                <div className="px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center shrink-0">
                  <span className="block text-base text-amber-500/80 font-bold uppercase tracking-wider font-heading">
                    Commission
                  </span>
                  <span className="block text-base font-heading font-extrabold text-white -mt-0.5">
                    {broker.commissionRate}
                  </span>
                </div>
              </div>

              {/* Middle Row: Facilities Checklist */}
              <div className="py-4 border-t border-white/5 space-y-3">
                <span className="block text-base text-amber-500/80 font-bold uppercase tracking-wider font-heading ml-1">
                  Guaranteed Services:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {broker.facilities.map((fac, idx) => (
                    <div key={idx} className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-[#cbb279]/10 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-[#cbb279]" />
                      </div>
                      <span className="text-base text-gray-300 truncate font-medium">{fac}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Row: Whatsapp Action CTA */}
            <div className="mt-4 pt-4 border-t border-white/5">
              <a
                href={broker.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-2xl text-base font-bold tracking-wider font-heading uppercase text-black bg-[#cbb279] hover:bg-[#bca167] active:scale-95 transition-all shadow-[0_4px_20px_rgba(203,178,121,0.2)] flex items-center justify-center gap-2.5"
              >
                <MessageSquare className="w-5 h-5 fill-black" />
                Contact on WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
