"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { BROKERS, PROPERTIES, SECTORS } from "@/data/mockData";
import { 
  ShieldAlert, 
  UserCheck, 
  Trash2, 
  PlusCircle, 
  Building, 
  DollarSign, 
  Users, 
  FileText, 
  Phone, 
  Check, 
  Eye, 
  ArrowLeft,
  Briefcase,
  Lock
} from "lucide-react";

export default function Dashboard() {
  const router = useRouter();
  
  // Authentication State for Admin Portal
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const auth = sessionStorage.getItem("admin_logged_in");
      if (auth === "true") {
        setIsLoggedIn(true);
      }
    }
  }, []);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const user = usernameInput.trim().toLowerCase();
    const pass = passwordInput.trim();
    if ((user === "taimor" || user === "taimoor") && (pass === "taimoor123" || pass === "taimor123")) {
      setIsLoggedIn(true);
      sessionStorage.setItem("admin_logged_in", "true");
      setLoginError("");
    } else {
      setLoginError("Ghalt Username ya Password! Please double check.");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem("admin_logged_in");
  };

  // Dashboard view modes: 'admin' or 'broker'
  const [activeTab, setActiveTab] = useState("admin");

  // Local storage state managers
  const [brokersList, setBrokersList] = useState([]);
  const [propertiesList, setPropertiesList] = useState([]);

  // Active Broker workspace selection
  const [activeBrokerId, setActiveBrokerId] = useState("");

  // Add Broker Form states
  const [brokerName, setBrokerName] = useState("");
  const [brokerAgency, setBrokerAgency] = useState("");
  const [brokerPhone, setBrokerPhone] = useState("");
  const [brokerCommission, setBrokerCommission] = useState("2%");
  const [brokerRating, setBrokerRating] = useState("4.8");
  const [brokerAvatar, setBrokerAvatar] = useState("");

  // Add Project/Property Form states (Broker workspace)
  const [projTitle, setProjTitle] = useState("");
  const [projType, setProjType] = useState("Ghar");
  const [projPurpose, setProjPurpose] = useState("Buy");
  const [projPrice, setProjPrice] = useState("");
  const [projSize, setProjSize] = useState("5 Marla");
  const [projSector, setProjSector] = useState(SECTORS[0]);
  const [projLocation, setProjLocation] = useState("");
  const [projStreetSize, setProjStreetSize] = useState("20 Feet Wide");
  const [projSuiGas, setProjSuiGas] = useState(true);
  const [projElectricity, setProjElectricity] = useState(true);
  const [projDescription, setProjDescription] = useState("");
  const [projContactNumber, setProjContactNumber] = useState("");

  // Load resources from localStorage or defaults
  const loadData = useCallback(() => {
    if (typeof window !== "undefined") {
      // Brokers List
      const storedBrokers = localStorage.getItem("custom_brokers");
      let currentBrokers = [];
      if (storedBrokers) {
        currentBrokers = JSON.parse(storedBrokers);
      } else {
        localStorage.setItem("custom_brokers", JSON.stringify(BROKERS));
        currentBrokers = BROKERS;
      }
      setBrokersList(currentBrokers);

      // Set default active broker for broker tab workspace
      if (currentBrokers.length > 0 && !activeBrokerId) {
        setActiveBrokerId(currentBrokers[0].id);
      }

      // Properties List
      const storedProperties = localStorage.getItem("custom_properties");
      if (storedProperties) {
        let parsed = JSON.parse(storedProperties);
        if (parsed.length > 0 && !parsed.some(p => p.id === PROPERTIES[0].id)) {
          parsed = [...PROPERTIES, ...parsed];
          localStorage.setItem("custom_properties", JSON.stringify(parsed));
        }
        setPropertiesList(parsed);
      } else {
        setPropertiesList(PROPERTIES);
      }
    }
  }, [activeBrokerId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadData();
    window.addEventListener("properties-updated", loadData);
    return () => window.removeEventListener("properties-updated", loadData);
  }, [loadData]);

  // --- Admin Handlers ---
  const handleAddBroker = (e) => {
    e.preventDefault();
    if (!brokerName || !brokerAgency || !brokerPhone) {
      alert("Broker Name, Agency aur Phone Number zaroori hain!");
      return;
    }

    const defaultAvatars = [
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&q=80"
    ];

    const newBroker = {
      id: "b-custom-" + Date.now(),
      name: brokerName,
      agency: brokerAgency,
      phone: brokerPhone,
      commissionRate: brokerCommission,
      rating: parseFloat(brokerRating) || 4.8,
      reviews: Math.floor(Math.random() * 30) + 5,
      avatar: brokerAvatar || defaultAvatars[Math.floor(Math.random() * defaultAvatars.length)],
      facilities: ["Site Visit Support", "Biometric Registry Verification", "Token Management"],
      whatsapp: `https://wa.me/${brokerPhone.replace(/[^0-9]/g, "")}?text=Assalam-o-Alaikum%20${encodeURIComponent(brokerName)},%20I%20am%20interested%20in%20a%20property%20listed%20on%20Chakwal%20Property%20Portal.`
    };

    const updated = [...brokersList, newBroker];
    setBrokersList(updated);
    localStorage.setItem("custom_brokers", JSON.stringify(updated));

    // Clear form inputs
    setBrokerName("");
    setBrokerAgency("");
    setBrokerPhone("");
    setBrokerAvatar("");
    alert("Kamyabi! Naya verified broker add ho chuka hai.");
  };

  const handleDeleteBroker = (id) => {
    if (confirm("Kiya aap wakai is broker ko portal sa delete karna chahte hain?")) {
      const updated = brokersList.filter(b => b.id !== id);
      setBrokersList(updated);
      localStorage.setItem("custom_brokers", JSON.stringify(updated));

      // Also reset active broker switcher selection if deleted broker was selected
      if (activeBrokerId === id && updated.length > 0) {
        setActiveBrokerId(updated[0].id);
      }
      alert("Broker ko portal sa delete kar diya gya hai.");
    }
  };

  // --- Broker Handlers ---
  const handleAddProject = (e) => {
    e.preventDefault();
    if (!projTitle || !projPrice || !projLocation || !projContactNumber) {
      alert("Title, Price, Location, aur Rabta Number fill karna zaroori hai!");
      return;
    }

    const currentBroker = brokersList.find(b => b.id === activeBrokerId);
    if (!currentBroker) {
      alert("Active Broker choose karein pehle!");
      return;
    }

    // Build the dynamic property object
    const newPropertyObj = {
      id: "prop-custom-" + Date.now(),
      title: projTitle,
      type: projType,
      purpose: projPurpose,
      price: projPrice.toLowerCase().includes("crore") || projPrice.toLowerCase().includes("lakh") || projPrice.toLowerCase().includes("/ mo") 
        ? projPrice 
        : projPurpose === "Buy" ? `${projPrice} Crore` : `${projPrice} / mo`,
      priceValue: parseFloat(projPrice.replace(/[^0-9.]/g, "")) * (projPurpose === "Buy" ? 10000000 : 1000),
      size: projSize,
      location: `${projLocation}, Chakwal`,
      sector: projSector,
      beds: projType === "Ghar" ? parseInt(3) : null,
      baths: projType === "Ghar" ? parseInt(3) : null,
      description: projDescription || "Verified project handling by our advisor.",
      verified: true,
      c2c: false,
      contactNumber: projContactNumber,
      images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&fit=crop&q=80"],
      streetSize: projStreetSize,
      suiGas: projSuiGas,
      electricity: projElectricity,
      brokers: [currentBroker],
      features: [
        `Gali Size: ${projStreetSize}`,
        projSuiGas ? "Sui Gas Connected" : "No Gas",
        projElectricity ? "Electricity Available" : "No Power",
        "Biometric Registration Ready",
        "Immediate Transfer"
      ]
    };

    // Append to localStorage properties
    const customProps = JSON.parse(localStorage.getItem("custom_properties") || "[]");
    let allProps = customProps;
    if (customProps.length > 0 && !customProps.some(p => p.id === PROPERTIES[0].id)) {
      allProps = [...PROPERTIES, ...customProps];
    } else if (customProps.length === 0) {
      allProps = PROPERTIES;
    }
    const updated = [...allProps, newPropertyObj];
    
    setPropertiesList(updated);
    localStorage.setItem("custom_properties", JSON.stringify(updated));

    // Broadcast standard event for reactive home page sync
    window.dispatchEvent(new Event("properties-updated"));

    // Reset Form
    setProjTitle("");
    setProjPrice("");
    setProjLocation("");
    setProjDescription("");
    setProjContactNumber("");
    alert("Project kamyabi sa aap ke broker dashboard m add ho chuka hai!");
  };

  const handleDeleteProperty = (id) => {
    if (confirm("Kiya aap wakai is listing ko delete karna chahte hain?")) {
      const customProps = JSON.parse(localStorage.getItem("custom_properties") || "[]");
      let baseList = customProps;
      if (customProps.length > 0 && !customProps.some(p => p.id === PROPERTIES[0].id)) {
        baseList = [...PROPERTIES, ...customProps];
      } else if (customProps.length === 0) {
        baseList = PROPERTIES;
      }
      const updated = baseList.filter(p => p.id !== id);
      
      setPropertiesList(updated);
      localStorage.setItem("custom_properties", JSON.stringify(updated));

      // Broadcast standard event for reactive home page sync
      window.dispatchEvent(new Event("properties-updated"));
      alert("Listing portal sa delete ho chuki hai.");
    }
  };

  const selectedBroker = brokersList.find(b => b.id === activeBrokerId);
  const brokerProperties = propertiesList.filter(p => p.brokers && p.brokers.some(b => b.id === activeBrokerId));

  return (
    <main className="flex-grow pb-24 relative overflow-hidden bg-[#050508] min-h-screen">
      {/* Background Ambience Glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-1/4 w-[450px] h-[450px] rounded-full bg-[#cbb279]/5 blur-[100px] pointer-events-none" />

      {/* Premium Navbar */}
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-6">
        
        {!isLoggedIn ? (
          <div className="max-w-md mx-auto my-16 animate-fadeIn">
            <div className="glass-panel p-8 bg-[#0d0d12]/90 border border-white/10 rounded-3xl relative overflow-hidden shadow-2xl text-xs sm:text-sm text-gray-300">
              <div className="absolute top-0 left-0 w-24 h-24 rounded-full bg-amber-500/5 blur-xl pointer-events-none" />
              
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-[#cbb279] mx-auto mb-4">
                  <Lock className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-heading font-extrabold text-white">Admin Portal</h2>
                <p className="text-sm text-gray-400 mt-1">Please enter your admin credentials to login.</p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="block font-bold text-gray-400 uppercase tracking-wider text-xs">Username</label>
                  <input
                    type="text"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="e.g. taimor"
                    className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-bold text-gray-400 uppercase tracking-wider text-xs">Password</label>
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50"
                    required
                  />
                </div>

                {loginError && (
                  <p className="text-xs text-rose-400 font-semibold bg-rose-500/10 p-3 rounded-lg border border-rose-500/20">
                    {loginError}
                  </p>
                )}

                {/* Helpful Instruction Box */}
                <div className="p-3 bg-white/3 border border-white/5 rounded-xl text-xs space-y-1 text-gray-400">
                  <p className="font-semibold text-amber-500">Helper Info:</p>
                  <p>Aap login username <code className="text-white bg-white/10 px-1 py-0.5 rounded font-mono">taimor</code> aur password <code className="text-white bg-white/10 px-1 py-0.5 rounded font-mono">taimoor123</code> type karke enter dabain.</p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider font-heading text-black bg-gradient-to-r from-[#cbb279] to-[#bca167] hover:brightness-110 transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-amber-500/5"
                >
                  Confirm Login
                </button>
              </form>
            </div>
          </div>
        ) : (
          <>
            {/* Header Breadcrumb */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5">
              <div className="space-y-1">
                <div className="flex items-center gap-4">
                  <Link
                    href="/"
                    className="flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wider font-heading uppercase text-gray-400 hover:text-[#cbb279] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" /> Return to Directory
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-xs text-rose-400 hover:text-rose-300 font-bold uppercase tracking-wider bg-rose-500/10 hover:bg-rose-500/20 px-3 py-1.5 rounded-lg border border-rose-500/20 transition-all"
                  >
                    Log Out
                  </button>
                </div>
                <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-white leading-tight mt-2">
                  Control Panel & Dashboard
                </h1>
              </div>

          {/* Tab Selection Switches */}
          <div className="flex p-1 bg-white/5 border border-white/10 rounded-2xl shrink-0">
            <button
              onClick={() => setActiveTab("admin")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
                activeTab === "admin"
                  ? "bg-[#cbb279] text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <ShieldAlert className="w-4 h-4" /> Admin Portal
            </button>
            <button
              onClick={() => setActiveTab("broker")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
                activeTab === "broker"
                  ? "bg-[#cbb279] text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Briefcase className="w-4 h-4" /> Broker Panel
            </button>
          </div>
        </div>

        {/* ================= ADMIN TAB VIEW ================= */}
        {activeTab === "admin" && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Top Stats Overview Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="glass-panel p-5 bg-[#0d0d12] border border-white/5 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-[#cbb279]">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-xs text-gray-400 uppercase font-bold tracking-wider">Total Active Brokers</span>
                  <span className="text-2xl font-bold text-white">{brokersList.length} Verified</span>
                </div>
              </div>
              
              <div className="glass-panel p-5 bg-[#0d0d12] border border-white/5 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Building className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-xs text-gray-400 uppercase font-bold tracking-wider">Total Portal Projects</span>
                  <span className="text-2xl font-bold text-white">{propertiesList.length} Listed</span>
                </div>
              </div>

              <div className="glass-panel p-5 bg-[#0d0d12] border border-white/5 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <DollarSign className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-xs text-gray-400 uppercase font-bold tracking-wider">TMA Registries Cleared</span>
                  <span className="text-2xl font-bold text-white">100% Secure</span>
                </div>
              </div>
            </div>

            {/* Split layout: Brokers list vs Add Broker form */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Column: Brokers Directory Manager */}
              <div className="lg:col-span-2 space-y-4">
                <h3 className="text-lg sm:text-xl font-heading font-bold text-white border-b border-white/5 pb-3">
                  Verified Real Estate Advisors Directory
                </h3>

                <div className="space-y-4">
                  {brokersList.map((broker) => {
                    const assignedCount = propertiesList.filter(p => p.brokers && p.brokers.some(b => b.id === broker.id)).length;
                    return (
                      <div
                        key={broker.id}
                        className="glass-panel p-4 bg-[#0d0d12] border border-white/5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4">
                          <img
                            src={broker.avatar}
                            alt={broker.name}
                            className="w-12 h-12 rounded-full object-cover border border-[#cbb279]/30"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-base font-bold text-white font-heading">{broker.name}</h4>
                              <span className="text-xs text-[#cbb279] bg-[#cbb279]/15 px-2 py-0.5 rounded font-extrabold">
                                {broker.commissionRate} Comm
                              </span>
                            </div>
                            <span className="text-xs text-gray-400 block">{broker.agency}</span>
                            <span className="text-xs text-amber-500 font-semibold mt-0.5 block flex items-center gap-1">
                              <Phone className="w-3.5 h-3.5" /> Contact: {broker.phone}
                            </span>
                          </div>
                        </div>

                        {/* Broker active listings details & delete button */}
                        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                          <span className="text-xs text-gray-300 bg-white/5 border border-white/5 px-3 py-1.5 rounded-lg">
                            {assignedCount} {assignedCount === 1 ? "project" : "projects"} assigned
                          </span>
                          
                          <button
                            onClick={() => handleDeleteBroker(broker.id)}
                            className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white transition-all active:scale-95"
                            title="Delete Broker"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Add New Broker Form */}
              <div className="glass-panel p-6 bg-[#0d0d12] border border-white/5 rounded-2xl space-y-5 h-fit">
                <h3 className="text-lg font-heading font-bold text-white border-b border-white/5 pb-2 flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-[#cbb279]" /> Naya Broker Add Karein
                </h3>

                <form onSubmit={handleAddBroker} className="space-y-4 text-xs sm:text-sm text-gray-300">
                  <div className="space-y-1">
                    <label className="block font-bold text-gray-400 uppercase tracking-wider">Broker Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Malik Adnan"
                      value={brokerName}
                      onChange={(e) => setBrokerName(e.target.value)}
                      className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block font-bold text-gray-400 uppercase tracking-wider">Agency Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Kohistan Heights Developers"
                      value={brokerAgency}
                      onChange={(e) => setBrokerAgency(e.target.value)}
                      className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block font-bold text-gray-400 uppercase tracking-wider">Phone Number *</label>
                    <input
                      type="text"
                      placeholder="e.g. +923001234567"
                      value={brokerPhone}
                      onChange={(e) => setBrokerPhone(e.target.value)}
                      className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block font-bold text-gray-400 uppercase tracking-wider">Commission Rate</label>
                      <select
                        value={brokerCommission}
                        onChange={(e) => setBrokerCommission(e.target.value)}
                        className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                      >
                        <option value="2%">2% Comm</option>
                        <option value="3%">3% Comm</option>
                        <option value="4%">4% Comm</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="block font-bold text-gray-400 uppercase tracking-wider">Rating</label>
                      <select
                        value={brokerRating}
                        onChange={(e) => setBrokerRating(e.target.value)}
                        className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                      >
                        <option value="4.9">4.9 Star</option>
                        <option value="4.8">4.8 Star</option>
                        <option value="4.7">4.7 Star</option>
                        <option value="4.6">4.6 Star</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block font-bold text-gray-400 uppercase tracking-wider">Profile Photo URL (Optional)</label>
                    <input
                      type="text"
                      placeholder="Leave blank for random photo"
                      value={brokerAvatar}
                      onChange={(e) => setBrokerAvatar(e.target.value)}
                      className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider font-heading text-black bg-[#cbb279] hover:bg-[#bca167] active:scale-95 transition-all text-center flex items-center justify-center gap-2 shadow-md"
                  >
                    <PlusCircle className="w-4 h-4" /> Save Verified Broker
                  </button>
                </form>
              </div>

            </div>

            {/* Master Listings Inspection */}
            <div className="space-y-4 pt-6">
              <h3 className="text-lg sm:text-xl font-heading font-bold text-white border-b border-white/5 pb-3">
                Global Property Inspection List (Admin Overview)
              </h3>

              <div className="overflow-x-auto rounded-2xl border border-white/5">
                <table className="w-full text-left text-sm text-gray-300">
                  <thead className="bg-[#0d0d12] text-xs text-gray-400 font-bold uppercase tracking-wider font-heading border-b border-white/5">
                    <tr>
                      <th className="px-6 py-4">Title / Project Name</th>
                      <th className="px-6 py-4">Mohalla</th>
                      <th className="px-6 py-4">Qeemat</th>
                      <th className="px-6 py-4">Scale</th>
                      <th className="px-6 py-4">Assigned Advisor</th>
                      <th className="px-6 py-4">Rabta Number</th>
                      <th className="px-6 py-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 bg-[#050508]/40">
                    {propertiesList.map((p) => {
                      const handler = p.brokers && p.brokers.length > 0 ? p.brokers[0] : null;
                      return (
                        <tr key={p.id} className="hover:bg-white/2 transition-colors">
                          <td className="px-6 py-4 font-bold text-white">{p.title}</td>
                          <td className="px-6 py-4">{p.sector}</td>
                          <td className="px-6 py-4 font-extrabold text-[#cbb279]">{p.price}</td>
                          <td className="px-6 py-4">{p.size}</td>
                          <td className="px-6 py-4 text-xs font-semibold">
                            {handler ? (
                              <span className="text-amber-400">{handler.name} ({handler.commissionRate})</span>
                            ) : (
                              <span className="text-gray-500">C2C Direct (No Broker)</span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-xs font-semibold">
                            {p.contactNumber ? (
                              <a href={`tel:${p.contactNumber}`} className="text-[#cbb279] hover:underline font-bold">{p.contactNumber}</a>
                            ) : (
                              <span className="text-gray-500">-</span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex gap-2">
                              <Link
                                href={`/property/${p.id}`}
                                className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-colors"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </Link>
                              <button
                                onClick={() => handleDeleteProperty(p.id)}
                                className="p-2 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white rounded-lg transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================= BROKER TAB VIEW ================= */}
        {activeTab === "broker" && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Broker profile selection deck */}
            <div className="p-6 bg-[#0d0d12] border border-amber-500/20 rounded-3xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/2 via-transparent to-transparent pointer-events-none" />

              <div className="space-y-2">
                <label className="block text-xs font-bold text-amber-500/80 uppercase tracking-widest font-heading">
                  Active Broker Dashboard
                </label>
                <div className="flex flex-wrap items-center gap-4">
                  <select
                    value={activeBrokerId}
                    onChange={(e) => setActiveBrokerId(e.target.value)}
                    className="bg-[#050508] border border-white/10 rounded-xl px-4 py-3 text-white font-extrabold focus:outline-none focus:border-amber-500/50 text-sm sm:text-base cursor-pointer"
                  >
                    {brokersList.map((b) => (
                      <option key={b.id} value={b.id}>{b.name} ({b.agency})</option>
                    ))}
                  </select>
                  <span className="text-xs text-gray-400">
                    Choose profile to view stats, manage portfolio, and add new properties.
                  </span>
                </div>
              </div>

              {/* Active Broker Info Badge */}
              {selectedBroker && (
                <div className="flex items-center gap-4 p-3 bg-white/3 border border-white/5 rounded-2xl">
                  <img
                    src={selectedBroker.avatar}
                    alt={selectedBroker.name}
                    className="w-14 h-14 rounded-full object-cover border border-[#cbb279]/30"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white font-heading">{selectedBroker.name}</h3>
                    <p className="text-xs text-[#cbb279] font-bold">{selectedBroker.agency} • {selectedBroker.commissionRate} Comm</p>
                    <p className="text-xs text-gray-400">Phone: {selectedBroker.phone}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Split layout: Broker portfolio vs Add project form */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Column: Broker specific active listings */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex justify-between items-end border-b border-white/5 pb-3">
                  <h3 className="text-lg sm:text-xl font-heading font-bold text-white">
                    Aap ke Active Projects ({brokerProperties.length})
                  </h3>
                  <span className="text-xs text-amber-500 bg-[#cbb279]/15 px-3 py-1.5 rounded-lg font-bold border border-amber-500/10">
                    Portfolio Commission Pool: {selectedBroker ? selectedBroker.commissionRate : "2%"}
                  </span>
                </div>

                {brokerProperties.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {brokerProperties.map((p) => (
                      <div
                        key={p.id}
                        className="glass-panel p-4 bg-[#0d0d12]/60 border border-white/5 rounded-2xl flex flex-col justify-between hover:border-amber-500/10 transition-colors"
                      >
                        <div>
                          <div className="flex justify-between items-start gap-2 mb-2">
                            <span className="text-xs text-[#cbb279] bg-[#cbb279]/10 px-2 py-0.5 rounded font-extrabold">
                              {p.type} • {p.purpose}
                            </span>
                            <span className="text-xs text-gray-400 font-bold">{p.size}</span>
                          </div>
                          
                          <h4 className="text-base font-bold text-white font-heading line-clamp-1 mb-1">{p.title}</h4>
                          {p.contactNumber && (
                            <span className="text-xs text-[#cbb279] bg-[#cbb279]/10 px-2 py-0.5 rounded font-extrabold block w-fit mb-1.5 flex items-center gap-1">
                              📞 Owner Phone: <a href={`tel:${p.contactNumber}`} className="hover:underline">{p.contactNumber}</a>
                            </span>
                          )}
                          <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mb-3">{p.description}</p>
                        </div>

                        <div className="flex justify-between items-center pt-3 border-t border-white/5">
                          <span className="text-base font-extrabold text-[#cbb279]">{p.price}</span>
                          <div className="flex gap-2">
                            <Link
                              href={`/property/${p.id}`}
                              className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-colors"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              onClick={() => handleDeleteProperty(p.id)}
                              className="p-2 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white rounded-lg transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="glass-panel p-12 text-center rounded-2xl bg-[#0d0d12]/40 border border-white/5">
                    <span className="text-sm text-gray-500 block mb-2">No active projects assigned.</span>
                    <p className="text-xs text-gray-400">Right side vla form use karke naya project add karein.</p>
                  </div>
                )}
              </div>

              {/* Right Column: Broker add property form */}
              <div className="glass-panel p-6 bg-[#0d0d12] border border-white/5 rounded-2xl space-y-5 h-fit">
                <h3 className="text-lg font-heading font-bold text-white border-b border-white/5 pb-2 flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-[#cbb279]" /> Naya Project Add Karein
                </h3>

                <form onSubmit={handleAddProject} className="space-y-4 text-xs sm:text-sm text-gray-300">
                  
                  <div className="space-y-1">
                    <label className="block font-bold text-gray-400 uppercase tracking-wider">Project Name / Title *</label>
                    <input
                      type="text"
                      placeholder="e.g. 5 Marla Corner Plot"
                      value={projTitle}
                      onChange={(e) => setProjTitle(e.target.value)}
                      className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block font-bold text-gray-400 uppercase tracking-wider">Type</label>
                      <select
                        value={projType}
                        onChange={(e) => setProjType(e.target.value)}
                        className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                      >
                        <option value="Ghar">Ghar (House)</option>
                        <option value="Plot">Plot (Land)</option>
                        <option value="Shop">Shop (Commercial)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="block font-bold text-gray-400 uppercase tracking-wider">Purpose</label>
                      <select
                        value={projPurpose}
                        onChange={(e) => setProjPurpose(e.target.value)}
                        className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                      >
                        <option value="Buy">Sale</option>
                        <option value="Rent">Rent</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block font-bold text-gray-400 uppercase tracking-wider">Qeemat / Price *</label>
                      <input
                        type="text"
                        placeholder="e.g. 85 Lakh"
                        value={projPrice}
                        onChange={(e) => setProjPrice(e.target.value)}
                        className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block font-bold text-gray-400 uppercase tracking-wider">Size *</label>
                      <select
                        value={projSize}
                        onChange={(e) => setProjSize(e.target.value)}
                        className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                      >
                        <option value="1 Marla">1 Marla</option>
                        <option value="3 Marla">3 Marla</option>
                        <option value="5 Marla">5 Marla</option>
                        <option value="7 Marla">7 Marla</option>
                        <option value="10 Marla">10 Marla</option>
                        <option value="12 Marla">12 Marla</option>
                        <option value="1 Kanal">1 Kanal</option>
                        <option value="2 Kanal">2 Kanal</option>
                        <option value="5 Kanal">5 Kanal</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block font-bold text-gray-400 uppercase tracking-wider">Mohalla *</label>
                      <select
                        value={projSector}
                        onChange={(e) => setProjSector(e.target.value)}
                        className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                      >
                        {SECTORS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="block font-bold text-gray-400 uppercase tracking-wider">Gali Size</label>
                      <input
                        type="text"
                        placeholder="e.g. 20 Feet"
                        value={projStreetSize}
                        onChange={(e) => setProjStreetSize(e.target.value)}
                        className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block font-bold text-gray-400 uppercase tracking-wider">Pata / Location Address *</label>
                    <input
                      type="text"
                      placeholder="e.g. Street 4, Jinnah Road"
                      value={projLocation}
                      onChange={(e) => setProjLocation(e.target.value)}
                      className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block font-bold text-gray-400 uppercase tracking-wider">Owner Contact Number (Rabta Number) *</label>
                    <input
                      type="text"
                      placeholder="e.g. 03001234567"
                      value={projContactNumber}
                      onChange={(e) => setProjContactNumber(e.target.value)}
                      className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col justify-center space-y-1">
                      <span className="block font-bold text-gray-400 uppercase tracking-wider">Sui Gas</span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setProjSuiGas(true)}
                          className={`flex-1 py-2 rounded-xl text-xs font-bold ${projSuiGas ? "bg-emerald-500 text-black" : "bg-white/5"}`}
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          onClick={() => setProjSuiGas(false)}
                          className={`flex-1 py-2 rounded-xl text-xs font-bold ${!projSuiGas ? "bg-rose-500 text-white" : "bg-white/5"}`}
                        >
                          No
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col justify-center space-y-1">
                      <span className="block font-bold text-gray-400 uppercase tracking-wider">Electricity</span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setProjElectricity(true)}
                          className={`flex-1 py-2 rounded-xl text-xs font-bold ${projElectricity ? "bg-emerald-500 text-black" : "bg-white/5"}`}
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          onClick={() => setProjElectricity(false)}
                          className={`flex-1 py-2 rounded-xl text-xs font-bold ${!projElectricity ? "bg-rose-500 text-white" : "bg-white/5"}`}
                        >
                          No
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block font-bold text-gray-400 uppercase tracking-wider">Additional Tafseel</label>
                    <textarea
                      placeholder="Project details..."
                      value={projDescription}
                      onChange={(e) => setProjDescription(e.target.value)}
                      className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none min-h-[60px]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider font-heading text-black bg-gradient-to-r from-[#cbb279] to-[#bca167] hover:brightness-110 active:scale-95 transition-all text-center flex items-center justify-center gap-2 shadow-md"
                  >
                    <PlusCircle className="w-4 h-4" /> Save Project Listing
                  </button>

                </form>
              </div>
            </div>

          </div>
        )}

          </>
        )}

      </div>
    </main>
  );
}
