"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Menu, X, ShieldCheck, MessageSquarePlus, MapPin, Lock } from "lucide-react";
import { SECTORS } from "@/data/mockData";
import AddPropertyModal from "@/components/AddPropertyModal";

export default function Navbar() {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState("");
  const [currentQuery, setCurrentQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  // Sectors dropdown menu toggles
  const [sectorsOpen, setSectorsOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setActiveHash(window.location.hash);
      setCurrentQuery(window.location.search);

      const handleHashChange = () => {
        setActiveHash(window.location.hash);
      };
      const handlePopState = () => {
        setActiveHash(window.location.hash);
        setCurrentQuery(window.location.search);
      };

      window.addEventListener("hashchange", handleHashChange);
      window.addEventListener("popstate", handlePopState);
      return () => {
        window.removeEventListener("hashchange", handleHashChange);
        window.removeEventListener("popstate", handlePopState);
      };
    }
  }, []);

  // Prevent background scroll when mobile menu is active
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? "py-4 bg-[#050508] border-b border-[#cbb279]/30 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
        : "py-5 bg-[#050508]/90 backdrop-blur-xl border-b border-white/5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative p-2 rounded-xl bg-gradient-to-tr from-amber-500/20 to-transparent border border-amber-500/30 group-hover:border-amber-500/50 transition-all duration-300">
              <Building2 className="h-6 w-6 text-[#cbb279] group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-0 blur-md bg-amber-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div>
              <span className="font-heading font-semibold text-lg tracking-wider text-white uppercase group-hover:text-[#cbb279] transition-colors duration-300">
                Chakwal
              </span>
              <span className="block text-base tracking-[0.1em] text-amber-500/80 font-medium uppercase font-heading">
                Estates
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">

             {/* Premium scrollable Sectors / Mohallas Dropdown Menu */}
            <div 
              className="relative"
              onMouseEnter={() => setSectorsOpen(true)}
              onMouseLeave={() => setSectorsOpen(false)}
            >
              <button
                onClick={() => setSectorsOpen(!sectorsOpen)}
                className={`text-base font-semibold transition-colors duration-300 flex items-center gap-1 ${
                  pathname === "/" && currentQuery.includes("sector=")
                    ? "text-[#cbb279] border-b-2 border-[#cbb279]/50 pb-1"
                    : "text-gray-300 hover:text-[#cbb279]"
                }`}
              >
                📍 Mohallas <span className="text-[10px] text-gray-400">{sectorsOpen ? "▲" : "▼"}</span>
              </button>

              {sectorsOpen && (
                <div className="absolute top-full left-0 pt-3 z-[9999]">
                  <div className="w-[360px] bg-[#0d0d12]/98 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] p-4 animate-fadeIn">
                    <span className="block text-[11px] font-bold text-amber-500/80 uppercase tracking-widest mb-3 border-b border-white/5 pb-1">
                      Chakwal Sectors & Mohallas ({SECTORS.length})
                    </span>

                    {/* Grid index of 37 sectors */}
                    <div className="grid grid-cols-2 gap-1 max-h-[300px] overflow-y-auto pr-1">
                      {SECTORS.map((s) => (
                        <Link
                          key={s}
                          href={`/?sector=${encodeURIComponent(s)}`}
                          onClick={() => {
                            setSectorsOpen(false);
                            setActiveHash("");
                            setCurrentQuery(`?sector=${encodeURIComponent(s)}`);
                          }}
                          className="text-xs font-semibold text-gray-300 hover:text-black hover:bg-[#cbb279] px-2.5 py-1.5 rounded-lg transition-all truncate"
                        >
                          {s}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>


            <Link
              href="/#verified-brokers"
              onClick={() => {
                setActiveHash("#verified-brokers");
                setCurrentQuery("");
              }}
              className={`text-[14px] font-semibold transition-colors duration-300 flex items-center gap-2 ${
                pathname === "/" && activeHash === "#verified-brokers"
                  ? "text-[#cbb279] border-b-2 border-[#cbb279]/50 pb-1"
                  : "text-gray-300 hover:text-[#cbb279]"
              }`}
            >
              <ShieldCheck className="w-5 h-5 text-amber-500/70" /> Verified Brokers
            </Link>

            <Link
              href="/broker-dashboard"
              onClick={() => {
                setActiveHash("");
                setCurrentQuery("");
              }}
              className={`text-base font-bold transition-colors duration-300 flex items-center gap-1.5 ${
                pathname === "/broker-dashboard"
                  ? "text-[#cbb279] border-b-2 border-[#cbb279]/50 pb-1"
                  : "text-amber-500 hover:text-[#cbb279]"
              }`}
            >
              <Lock className="w-4.5 h-4.5" /> Login
            </Link>
          </div>

          {/* Action CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => setModalOpen(true)}
              className="px-6 py-3 rounded-xl text-base font-semibold tracking-wider font-heading uppercase text-black bg-gradient-to-r from-[#cbb279] to-[#bca167] hover:brightness-110 active:scale-95 transition-all shadow-[0_4px_20px_rgba(203,178,121,0.25)] flex items-center gap-2"
            >
              <MessageSquarePlus className="w-5 h-5" /> Add Property
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-[#cbb279] hover:border-amber-500/30 transition-all duration-300"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Panel */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 mt-2 mx-4 overflow-hidden transition-all duration-500 ease-in-out origin-top z-50 ${mobileMenuOpen
          ? "max-h-[550px] opacity-100 scale-100"
          : "max-h-0 opacity-0 scale-95 pointer-events-none"
          }`}
      >
        <div className="bg-[#0b0b10] border border-white/10 rounded-2xl p-6 space-y-4 shadow-[0_20px_50px_rgba(0,0,0,0.9)] max-h-[80vh] overflow-y-auto">

          {/* Mobile Collapsible Sectors Selection Menu */}
          <div className="space-y-1.5 py-1 border-t border-b border-white/5">
            <button
              onClick={() => setSectorsOpen(!sectorsOpen)}
              className={`w-full flex items-center justify-between text-base font-semibold py-2 ${
                pathname === "/" && currentQuery.includes("sector=")
                  ? "text-[#cbb279]"
                  : "text-gray-200 hover:text-[#cbb279]"
              }`}
            >
              <span>📍 Chakwal Mohallas ({SECTORS.length})</span>
              <span className="text-xs text-gray-400">{sectorsOpen ? "▲" : "▼"}</span>
            </button>

            {sectorsOpen && (
              <div className="grid grid-cols-2 gap-1 p-2 bg-black/40 rounded-xl border border-white/5 max-h-[220px] overflow-y-auto pr-1">
                {SECTORS.map((s) => (
                  <Link
                    key={s}
                    href={`/?sector=${encodeURIComponent(s)}`}
                    onClick={() => {
                      setSectorsOpen(false);
                      setMobileMenuOpen(false);
                      setActiveHash("");
                      setCurrentQuery(`?sector=${encodeURIComponent(s)}`);
                    }}
                    className="text-xs text-gray-300 hover:text-[#cbb279] py-1.5 px-2 rounded-md hover:bg-white/5 truncate"
                  >
                    {s}
                  </Link>
                ))}
              </div>
            )}
          </div>


          <Link
            href="/#verified-brokers"
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveHash("#verified-brokers");
              setCurrentQuery("");
            }}
            className={`flex items-center gap-3 text-base font-semibold py-2 transition-colors duration-200 ${
              pathname === "/" && activeHash === "#verified-brokers"
                ? "text-[#cbb279]"
                : "text-gray-200 hover:text-[#cbb279]"
            }`}
          >
            <ShieldCheck className="w-5 h-5 text-[#cbb279]" /> Verified Brokers
          </Link>

          <Link
            href="/broker-dashboard"
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveHash("");
              setCurrentQuery("");
            }}
            className={`flex items-center gap-3 text-base font-bold py-2 transition-colors duration-200 ${
              pathname === "/broker-dashboard"
                ? "text-[#cbb279]"
                : "text-amber-500 hover:text-[#cbb279]"
            }`}
          >
            <Lock className="w-5 h-5" /> 🔐 Login
          </Link>

          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setModalOpen(true);
              }}
              className="w-full py-4 rounded-xl text-base font-bold tracking-wider font-heading uppercase text-black bg-[#cbb279] hover:bg-[#bca167] active:scale-95 transition-all text-center flex items-center justify-center gap-2"
            >
              <MessageSquarePlus className="w-5 h-5" /> Add Property
            </button>
          </div>
        </div>
      </div>

      {/* Global Add Property Form Overlay Modal */}
      <AddPropertyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </nav>
  );
}
