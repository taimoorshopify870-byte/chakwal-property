"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { BROKERS, PROPERTIES, SECTORS } from "@/data/mockData";
import { 
  Lock, 
  User, 
  Save, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  Users, 
  Building, 
  DollarSign, 
  ArrowLeft,
  Briefcase,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Zap,
  Info,
  Phone,
  Video,
  FileText,
  MapPin,
  HelpCircle,
  LogOut,
  PlusCircle,
  Star,
  Activity,
  Flame,
  Globe,
  Settings
} from "lucide-react";

export default function BrokerDashboard() {
  const router = useRouter();

  // Authentication State
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Active Broker selection State
  const [brokersList, setBrokersList] = useState([]);
  const [activeBrokerId, setActiveBrokerId] = useState("");
  const [isCreatingProfile, setIsCreatingProfile] = useState(false);

  // New Broker Form State
  const [newBrokerName, setNewBrokerName] = useState("");
  const [newBrokerAgency, setNewBrokerAgency] = useState("");
  const [newBrokerPhone, setNewBrokerPhone] = useState("");
  const [newBrokerCommission, setNewBrokerCommission] = useState("2%");

  // Active Tab state inside dashboard: 'listings', 'profile', 'guide'
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState("listings");

  // Local storage properties state
  const [propertiesList, setPropertiesList] = useState([]);

  // Edit Broker Profile Form States
  const [editName, setEditName] = useState("");
  const [editAgency, setEditAgency] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editCommission, setEditCommission] = useState("2%");
  const [editRating, setEditRating] = useState("4.8");
  const [editReviews, setEditReviews] = useState(15);
  const [editAvatar, setEditAvatar] = useState("");
  const [editFacilities, setEditFacilities] = useState([]);

  // Add Listing Form States
  const [addTitle, setAddTitle] = useState("");
  const [addType, setAddType] = useState("Ghar");
  const [addPurpose, setAddPurpose] = useState("Buy");
  const [addPrice, setAddPrice] = useState("");
  const [addSize, setAddSize] = useState("5 Marla");
  const [addSector, setAddSector] = useState(SECTORS[0]);
  const [addLocation, setAddLocation] = useState("");
  const [addStreetSize, setAddStreetSize] = useState("20 Feet Wide");
  const [addSuiGas, setAddSuiGas] = useState(true);
  const [addElectricity, setAddElectricity] = useState(true);
  const [addDescription, setAddDescription] = useState("");
  const [addContactNumber, setAddContactNumber] = useState("");

  // Edit Listing Modal States
  const [editingPropertyId, setEditingPropertyId] = useState(null);
  const [editProjTitle, setEditProjTitle] = useState("");
  const [editProjType, setEditProjType] = useState("Ghar");
  const [editProjPurpose, setEditProjPurpose] = useState("Buy");
  const [editProjPrice, setEditProjPrice] = useState("");
  const [editProjSize, setEditProjSize] = useState("5 Marla");
  const [editProjSector, setEditProjSector] = useState(SECTORS[0]);
  const [editProjLocation, setEditProjLocation] = useState("");
  const [editProjStreetSize, setEditProjStreetSize] = useState("20 Feet Wide");
  const [editProjSuiGas, setEditProjSuiGas] = useState(true);
  const [editProjElectricity, setEditProjElectricity] = useState(true);
  const [editProjDescription, setEditProjDescription] = useState("");
  const [editProjContactNumber, setEditProjContactNumber] = useState("");

  const presetAvatars = [
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&q=80",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&q=80",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&q=80",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&q=80",
  ];

  const standardFacilities = [
    "Biometric Verification",
    "Registry & Intiqal Support",
    "Site Visit Assist",
    "Token Money Management",
    "Agreement Drafting",
    "LDA/TMA Approvals Check",
    "Property Valuation Check",
    "No-Demand-Certificate (NDC)"
  ];

  // Load state and authenticate
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Check session
      const auth = sessionStorage.getItem("broker_logged_in");
      if (auth === "true") {
        setIsLoggedIn(true);
      }

      const activeBroker = sessionStorage.getItem("active_broker_id");
      if (activeBroker) {
        setActiveBrokerId(activeBroker);
      }

      // Load brokers
      const storedBrokers = localStorage.getItem("custom_brokers");
      let currentBrokers = [];
      if (storedBrokers) {
        currentBrokers = JSON.parse(storedBrokers);
      } else {
        localStorage.setItem("custom_brokers", JSON.stringify(BROKERS));
        currentBrokers = BROKERS;
      }
      setBrokersList(currentBrokers);

      // Load properties
      const storedProps = localStorage.getItem("custom_properties");
      if (storedProps) {
        let parsed = JSON.parse(storedProps);
        if (parsed.length > 0 && !parsed.some(p => p.id === PROPERTIES[0].id)) {
          parsed = [...PROPERTIES, ...parsed];
          localStorage.setItem("custom_properties", JSON.stringify(parsed));
        }
        setPropertiesList(parsed);
      } else {
        setPropertiesList(PROPERTIES);
      }
    }
  }, []);

  // Update profile edit states when activeBrokerId changes
  useEffect(() => {
    if (activeBrokerId && brokersList.length > 0) {
      const current = brokersList.find(b => b.id === activeBrokerId);
      if (current) {
        setEditName(current.name);
        setEditAgency(current.agency || "");
        setEditPhone(current.phone || "");
        setEditCommission(current.commissionRate || "2%");
        setEditRating(current.rating ? String(current.rating) : "4.8");
        setEditReviews(current.reviews || 10);
        setEditAvatar(current.avatar || "");
        setEditFacilities(current.facilities || []);
      }
    }
  }, [activeBrokerId, brokersList]);

  // Auth Handler
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const user = usernameInput.trim().toLowerCase();
    const pass = passwordInput.trim();
    
    // Accept either the default broker credentials or the admin credentials
    const isBrokerAuth = user === "broker" && pass === "broker123";
    const isAdminAuth = (user === "taimor" || user === "taimoor") && (pass === "taimoor123" || pass === "taimor123");
    
    if (isBrokerAuth || isAdminAuth) {
      setIsLoggedIn(true);
      sessionStorage.setItem("broker_logged_in", "true");
      setLoginError("");
    } else {
      setLoginError("Ghalt Username ya Password! Please double check.");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveBrokerId("");
    sessionStorage.removeItem("broker_logged_in");
    sessionStorage.removeItem("active_broker_id");
  };

  // Choose Broker profile
  const handleSelectBroker = (id) => {
    setActiveBrokerId(id);
    sessionStorage.setItem("active_broker_id", id);
  };

  // Create new broker profile
  const handleCreateBrokerProfile = (e) => {
    e.preventDefault();
    if (!newBrokerName || !newBrokerAgency || !newBrokerPhone) {
      alert("Please fill name, agency and phone fields.");
      return;
    }

    const newBroker = {
      id: "b-custom-" + Date.now(),
      name: newBrokerName,
      agency: newBrokerAgency,
      phone: newBrokerPhone,
      commissionRate: newBrokerCommission,
      rating: 4.8,
      reviews: 5,
      avatar: presetAvatars[Math.floor(Math.random() * presetAvatars.length)],
      facilities: ["Site Visit Assist", "Agreement Drafting", "Biometric Verification"],
      whatsapp: `https://wa.me/${newBrokerPhone.replace(/[^0-9]/g, "")}?text=Assalam-o-Alaikum%20${encodeURIComponent(newBrokerName)},%20I%20am%20interested%20in%20a%20property%20listed%20on%20Chakwal%20Property%20Portal.`
    };

    const updated = [...brokersList, newBroker];
    setBrokersList(updated);
    localStorage.setItem("custom_brokers", JSON.stringify(updated));

    // Auto select newly created broker
    setActiveBrokerId(newBroker.id);
    sessionStorage.setItem("active_broker_id", newBroker.id);
    setIsCreatingProfile(false);
    // Clear fields
    setNewBrokerName("");
    setNewBrokerAgency("");
    setNewBrokerPhone("");
    alert("Broker profile successfully created!");
  };

  // Update Broker Profile Details Handler
  const handleUpdateProfile = (e) => {
    e.preventDefault();
    if (!editName || !editAgency || !editPhone) {
      alert("Name, Agency, and Phone number are required.");
      return;
    }

    // Prepare updated broker object
    const updatedBrokerObj = {
      id: activeBrokerId,
      name: editName,
      agency: editAgency,
      phone: editPhone,
      commissionRate: editCommission,
      rating: parseFloat(editRating) || 4.8,
      reviews: parseInt(editReviews) || 15,
      avatar: editAvatar || presetAvatars[0],
      facilities: editFacilities,
      whatsapp: `https://wa.me/${editPhone.replace(/[^0-9]/g, "")}?text=Assalam-o-Alaikum%20${encodeURIComponent(editName)},%20I%20am%20interested%20in%20a%20property%20listed%20on%20Chakwal%20Property%20Portal.`
    };

    // 1. Update brokersList in state and localStorage
    const updatedBrokers = brokersList.map(b => b.id === activeBrokerId ? updatedBrokerObj : b);
    setBrokersList(updatedBrokers);
    localStorage.setItem("custom_brokers", JSON.stringify(updatedBrokers));

    // 2. Synchronize details inside propertiesList (update broker object inside all properties managed by this broker)
    const updatedProperties = propertiesList.map(p => {
      if (p.brokers && p.brokers.some(b => b.id === activeBrokerId)) {
        const updatedPropBrokers = p.brokers.map(b => b.id === activeBrokerId ? updatedBrokerObj : b);
        return {
          ...p,
          brokers: updatedPropBrokers
        };
      }
      return p;
    });

    setPropertiesList(updatedProperties);
    localStorage.setItem("custom_properties", JSON.stringify(updatedProperties));

    // Broadcast standard event for homepage sync
    window.dispatchEvent(new Event("properties-updated"));

    alert("Aap ki details kamyabi se update ho chuki hain!");
  };

  // Toggle facilities checklist
  const handleFacilityToggle = (facility) => {
    if (editFacilities.includes(facility)) {
      setEditFacilities(editFacilities.filter(f => f !== facility));
    } else {
      setEditFacilities([...editFacilities, facility]);
    }
  };

  // Add Project Listing Handler
  const handleAddProject = (e) => {
    e.preventDefault();
    if (!addTitle || !addPrice || !addLocation || !addContactNumber) {
      alert("Name, Qeemat, Pata, aur Rabta Number are required fields!");
      return;
    }

    const currentBroker = brokersList.find(b => b.id === activeBrokerId);
    if (!currentBroker) {
      alert("Broker profile error. Refresh the page.");
      return;
    }

    const newPropertyObj = {
      id: "prop-custom-" + Date.now(),
      title: addTitle,
      type: addType,
      purpose: addPurpose,
      price: addPrice.toLowerCase().includes("crore") || addPrice.toLowerCase().includes("lakh") || addPrice.toLowerCase().includes("/ mo") 
        ? addPrice 
        : addPurpose === "Buy" ? `${addPrice} Crore` : `${addPrice} / mo`,
      priceValue: parseFloat(addPrice.replace(/[^0-9.]/g, "")) * (addPurpose === "Buy" ? 10000000 : 1000),
      size: addSize,
      location: `${addLocation}, Chakwal`,
      sector: addSector,
      beds: addType === "Ghar" ? 3 : null,
      baths: addType === "Ghar" ? 3 : null,
      description: addDescription || "Verified project listed and managed by our advisor.",
      verified: true,
      c2c: false,
      contactNumber: addContactNumber,
      images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&fit=crop&q=80"],
      streetSize: addStreetSize,
      suiGas: addSuiGas,
      electricity: addElectricity,
      brokers: [currentBroker],
      features: [
        `Gali Size: ${addStreetSize}`,
        addSuiGas ? "Sui Gas Connected" : "No Gas Available",
        addElectricity ? "WAPDA Electricity Cleared" : "No Electricity Connection",
        "Biometric Registration Ready",
        "Immediate Registry & Possession"
      ]
    };

    const updated = [...propertiesList, newPropertyObj];
    setPropertiesList(updated);
    localStorage.setItem("custom_properties", JSON.stringify(updated));

    // Broadcast standard event for homepage sync
    window.dispatchEvent(new Event("properties-updated"));

    // Reset Form
    setAddTitle("");
    setAddPrice("");
    setAddLocation("");
    setAddDescription("");
    setAddContactNumber("");
    alert("Project listing successfully posted to the portal!");
  };

  // Open Property Edit Mode
  const handleStartEditProperty = (p) => {
    setEditingPropertyId(p.id);
    setEditProjTitle(p.title);
    setEditProjType(p.type);
    setEditProjPurpose(p.purpose);
    setEditProjPrice(p.price);
    setEditProjSize(p.size);
    setEditProjSector(p.sector);
    // Remove default suffix to simplify editing
    setEditProjLocation(p.location.replace(", Chakwal", ""));
    setEditProjStreetSize(p.streetSize || "20 Feet Wide");
    setEditProjSuiGas(p.suiGas !== false);
    setEditProjElectricity(p.electricity !== false);
    setEditProjDescription(p.description || "");
    setEditProjContactNumber(p.contactNumber || "");
  };

  // Update Property Listing
  const handleUpdateProperty = (e) => {
    e.preventDefault();
    if (!editProjTitle || !editProjPrice || !editProjLocation || !editProjContactNumber) {
      alert("Title, Price, Location address, and Rabta Number are required.");
      return;
    }

    const updatedProperties = propertiesList.map(p => {
      if (p.id === editingPropertyId) {
        return {
          ...p,
          title: editProjTitle,
          type: editProjType,
          purpose: editProjPurpose,
          price: editProjPrice,
          priceValue: parseFloat(editProjPrice.replace(/[^0-9.]/g, "")) * (editProjPurpose === "Buy" ? 10000000 : 1000),
          size: editProjSize,
          location: `${editProjLocation}, Chakwal`,
          sector: editProjSector,
          streetSize: editProjStreetSize,
          suiGas: editProjSuiGas,
          electricity: editProjElectricity,
          description: editProjDescription,
          contactNumber: editProjContactNumber,
          features: [
            `Gali Size: ${editProjStreetSize}`,
            editProjSuiGas ? "Sui Gas Connected" : "No Gas Available",
            editProjElectricity ? "WAPDA Electricity Cleared" : "No Electricity Connection",
            "Biometric Registration Ready",
            "Immediate Registry & Possession"
          ]
        };
      }
      return p;
    });

    setPropertiesList(updatedProperties);
    localStorage.setItem("custom_properties", JSON.stringify(updatedProperties));

    // Broadcast standard event for homepage sync
    window.dispatchEvent(new Event("properties-updated"));

    setEditingPropertyId(null);
    alert("Project listing details updated successfully!");
  };

  // Delete Property Listing
  const handleDeleteProperty = (id) => {
    if (confirm("Kiya aap waqai is project ko delete karna chahte hain?")) {
      const updated = propertiesList.filter(p => p.id !== id);
      setPropertiesList(updated);
      localStorage.setItem("custom_properties", JSON.stringify(updated));

      // Broadcast standard event for homepage sync
      window.dispatchEvent(new Event("properties-updated"));
      alert("Listing successfully deleted.");
    }
  };

  // Filter listings assigned to active broker
  const brokerProperties = propertiesList.filter(p => p.brokers && p.brokers.some(b => b.id === activeBrokerId));
  const selectedBroker = brokersList.find(b => b.id === activeBrokerId);

  // Portfolio aggregates
  const calculateTotalValuation = () => {
    let sum = 0;
    brokerProperties.forEach(p => {
      const priceLower = p.price.toLowerCase();
      // Estimate numeric values for display summary
      if (priceLower.includes("crore")) {
        sum += parseFloat(p.price) * 100; // in Lakhs
      } else if (priceLower.includes("lakh")) {
        sum += parseFloat(p.price); // in Lakhs
      }
    });
    return sum; // Total in Lakhs
  };

  const totalValuationLakhs = calculateTotalValuation();
  const totalValuationDisplay = totalValuationLakhs >= 100 
    ? `${(totalValuationLakhs / 100).toFixed(2)} Crore`
    : `${totalValuationLakhs} Lakh`;

  const commissionPercent = selectedBroker ? parseInt(selectedBroker.commissionRate) : 2;
  const estimatedCommissionLakhs = (totalValuationLakhs * commissionPercent) / 100;
  const estimatedCommissionDisplay = estimatedCommissionLakhs >= 100 
    ? `${(estimatedCommissionLakhs / 100).toFixed(2)} Crore`
    : `${estimatedCommissionLakhs.toFixed(1)} Lakh`;

  return (
    <main className="flex-grow pb-24 relative overflow-hidden bg-[#050508] min-h-screen">
      {/* Background Ambience Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-1/4 w-[450px] h-[450px] rounded-full bg-[#cbb279]/5 blur-[100px] pointer-events-none" />

      {/* Premium Navbar */}
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-6">

        {/* ================= PHASE 1: LOGIN ================= */}
        {!isLoggedIn && (
          <div className="max-w-md mx-auto my-16 animate-fadeIn">
            <div className="glass-panel p-8 bg-[#0d0d12]/90 border border-white/10 rounded-3xl relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 w-24 h-24 rounded-full bg-amber-500/5 blur-xl pointer-events-none" />
              
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-[#cbb279] mx-auto mb-4">
                  <Lock className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-heading font-extrabold text-white">Broker Portal</h2>
                <p className="text-sm text-gray-400 mt-1">Please enter your agent credentials to login.</p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-5 text-sm text-gray-300">
                <div className="space-y-1.5">
                  <label className="block font-bold text-gray-400 uppercase tracking-wider text-xs">Username</label>
                  <input
                    type="text"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="e.g. broker"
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
                  <p className="font-semibold text-amber-500">Urdu/English Helper Info:</p>
                  <p>Aap login username <code className="text-white bg-white/10 px-1 py-0.5 rounded font-mono">broker</code> aur password <code className="text-white bg-white/10 px-1 py-0.5 rounded font-mono">broker123</code> type karke enter dabain.</p>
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
        )}

        {/* ================= PHASE 2: SELECT PROFILE ================= */}
        {isLoggedIn && !activeBrokerId && (
          <div className="max-w-4xl mx-auto my-8 animate-fadeIn">
            <div className="glass-panel p-8 bg-[#0d0d12]/90 border border-white/5 rounded-3xl shadow-xl">
              <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">Choose Profile</h2>
                  <p className="text-sm text-gray-400 mt-1">Select your agent workspace or create a new profile.</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-3 bg-rose-500/15 hover:bg-rose-500 text-rose-400 hover:text-white rounded-xl transition-all text-xs font-semibold uppercase tracking-wider flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" /> Log Out
                </button>
              </div>

              {!isCreatingProfile ? (
                <div className="space-y-6">
                  {/* Grid of existing brokers */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {brokersList.map((b) => (
                      <button
                        key={b.id}
                        onClick={() => handleSelectBroker(b.id)}
                        className="group flex items-center justify-between p-4 rounded-2xl bg-[#050508] border border-white/5 hover:border-amber-500/30 hover:bg-[#08080d] transition-all text-left shadow-md hover:shadow-lg"
                      >
                        <div className="flex items-center gap-4">
                          <img
                            src={b.avatar}
                            alt={b.name}
                            className="w-14 h-14 rounded-full object-cover border border-[#cbb279]/30"
                          />
                          <div>
                            <h3 className="text-base font-bold text-white group-hover:text-[#cbb279] transition-colors font-heading leading-tight">
                              {b.name}
                            </h3>
                            <span className="text-xs text-gray-400 block mt-0.5">{b.agency}</span>
                            <span className="text-[10px] text-amber-500 font-medium block mt-1">Phone: {b.phone}</span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-xs font-bold text-black bg-[#cbb279] px-2 py-1 rounded">
                            {b.commissionRate} Comm
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-center pt-4">
                    <button
                      onClick={() => setIsCreatingProfile(true)}
                      className="px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider font-heading text-[#cbb279] bg-white/5 border border-amber-500/20 hover:bg-[#cbb279] hover:text-black transition-all flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" /> Create New Broker Profile
                    </button>
                  </div>
                </div>
              ) : (
                /* Profile creation form */
                <form onSubmit={handleCreateBrokerProfile} className="space-y-4 max-w-lg mx-auto text-xs sm:text-sm text-gray-300 p-4 sm:p-6 bg-black/40 border border-white/5 rounded-2xl">
                  <h3 className="text-base font-bold text-[#cbb279] border-b border-white/5 pb-2">🆕 Create New Advisor Profile</h3>
                  
                  <div className="space-y-1.5">
                    <label className="block text-gray-400 uppercase tracking-wider text-xs font-bold">Broker Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Malik Naveed"
                      value={newBrokerName}
                      onChange={(e) => setNewBrokerName(e.target.value)}
                      className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-gray-400 uppercase tracking-wider text-xs font-bold">Agency Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Chakwal Estates"
                      value={newBrokerAgency}
                      onChange={(e) => setNewBrokerAgency(e.target.value)}
                      className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-gray-400 uppercase tracking-wider text-xs font-bold">Phone Number *</label>
                    <input
                      type="text"
                      placeholder="e.g. +923001234567"
                      value={newBrokerPhone}
                      onChange={(e) => setNewBrokerPhone(e.target.value)}
                      className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-gray-400 uppercase tracking-wider text-xs font-bold">Commission Rate</label>
                    <select
                      value={newBrokerCommission}
                      onChange={(e) => setNewBrokerCommission(e.target.value)}
                      className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                    >
                      <option value="2%">2% Commission</option>
                      <option value="3%">3% Commission</option>
                      <option value="4%">4% Commission</option>
                    </select>
                  </div>

                  <div className="flex gap-3 pt-3 border-t border-white/5">
                    <button
                      type="button"
                      onClick={() => setIsCreatingProfile(false)}
                      className="flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-gray-400 bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-black bg-[#cbb279] hover:bg-[#bca167] transition-colors"
                    >
                      Save Profile
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {/* ================= PHASE 3: WORKSPACE ================= */}
        {isLoggedIn && activeBrokerId && selectedBroker && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Header: Greeting & Profile switcher */}
            <div className="p-6 bg-[#0d0d12] border border-[#cbb279]/30 rounded-3xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/2 via-transparent to-transparent pointer-events-none" />

              {/* Broker Info Badge */}
              <div className="flex items-center gap-4">
                <img
                  src={selectedBroker.avatar}
                  alt={selectedBroker.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#cbb279] shadow-md"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-amber-500 bg-[#cbb279]/15 px-2 py-0.5 rounded-md uppercase tracking-wider">Broker Active Session</span>
                    <span className="text-xs text-gray-400 font-medium font-sans">Rating: {selectedBroker.rating} ★</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white font-heading mt-0.5">{selectedBroker.name}</h2>
                  <p className="text-xs sm:text-sm text-gray-300 font-medium">Agency: <span className="text-[#cbb279]">{selectedBroker.agency}</span> • Commission: <span className="text-[#cbb279]">{selectedBroker.commissionRate}</span></p>
                </div>
              </div>

              {/* Profile actions */}
              <div className="flex flex-wrap gap-2.5 w-full md:w-auto justify-end">
                <button
                  onClick={() => {
                    setActiveBrokerId("");
                    sessionStorage.removeItem("active_broker_id");
                  }}
                  className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white transition-all text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                >
                  <Users className="w-4 h-4" /> Change Profile
                </button>

                <button
                  onClick={handleLogout}
                  className="px-4 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white transition-all text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" /> Log Out
                </button>
              </div>
            </div>

            {/* Dashboard Workspace Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="glass-panel p-5 bg-[#0d0d12] border border-white/5 rounded-2xl flex items-center gap-4 shadow-md">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-[#cbb279]">
                  <Building className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-[11px] text-gray-400 uppercase font-bold tracking-wider">My Active Listings</span>
                  <span className="text-2xl font-bold text-white">{brokerProperties.length} Projects</span>
                </div>
              </div>
              
              <div className="glass-panel p-5 bg-[#0d0d12] border border-white/5 rounded-2xl flex items-center gap-4 shadow-md">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <DollarSign className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-[11px] text-gray-400 uppercase font-bold tracking-wider">Portfolio Valuation</span>
                  <span className="text-2xl font-bold text-white">{totalValuationDisplay}</span>
                </div>
              </div>

              <div className="glass-panel p-5 bg-[#0d0d12] border border-white/5 rounded-2xl flex items-center gap-4 shadow-md">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-[11px] text-gray-400 uppercase font-bold tracking-wider">Est. Commission Pool ({commissionPercent}%)</span>
                  <span className="text-2xl font-bold text-[#cbb279]">{estimatedCommissionDisplay}</span>
                </div>
              </div>
            </div>

            {/* Navigation Tabs for Workspace */}
            <div className="flex border-b border-white/5 pb-px">
              {[
                { id: "listings", label: "My Listings & Add Project", icon: Building },
                { id: "profile", label: "Update My Profile Details", icon: Settings },
                { id: "guide", label: "Market & Project Guide", icon: Info }
              ].map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeWorkspaceTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveWorkspaceTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-4 border-b-2 font-bold uppercase tracking-wider text-xs sm:text-sm transition-all -mb-px ${
                      isSelected
                        ? "border-[#cbb279] text-[#cbb279]"
                        : "border-transparent text-gray-400 hover:text-white"
                    }`}
                  >
                    <Icon className="w-4 h-4" /> {tab.label}
                  </button>
                );
              })}
            </div>

            {/* ================= TAB 1: LISTINGS & ADD PROJECT ================= */}
            {activeWorkspaceTab === "listings" && (
              <div className="space-y-8 animate-fadeIn">
                
                {/* Property list & Add Form layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Left Column: Broker's Properties directory */}
                  <div className="lg:col-span-2 space-y-4">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <h3 className="text-lg font-heading font-bold text-white">Active Listings ({brokerProperties.length})</h3>
                      <span className="text-xs text-gray-400 font-sans">Only your projects are displayed here.</span>
                    </div>

                    {brokerProperties.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {brokerProperties.map((p) => (
                          <div
                            key={p.id}
                            className="glass-panel p-5 bg-[#0d0d12]/70 border border-white/5 rounded-2xl flex flex-col justify-between hover:border-[#cbb279]/30 transition-all shadow-md group relative overflow-hidden"
                          >
                            <div className="absolute top-0 right-0 w-16 h-16 rounded-full bg-[#cbb279]/2 blur-md pointer-events-none" />

                            <div>
                              <div className="flex justify-between items-start gap-2 mb-2.5">
                                <span className="text-[10px] text-[#cbb279] bg-[#cbb279]/15 px-2 py-0.5 rounded font-extrabold uppercase border border-amber-500/10">
                                  {p.type} • {p.purpose === "Buy" ? "Sale" : "Rent"}
                                </span>
                                <span className="text-xs text-gray-400 font-bold">{p.size}</span>
                              </div>
                              
                              <h4 className="text-base font-bold text-white font-heading group-hover:text-[#cbb279] transition-colors line-clamp-1 mb-1">{p.title}</h4>
                              <span className="text-xs text-gray-400 block mb-2 flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5 text-[#cbb279]" /> {p.location}
                              </span>
                              
                              {p.contactNumber && (
                                <span className="text-xs text-[#cbb279] bg-[#cbb279]/15 border border-[#cbb279]/30 rounded-xl px-3 py-1.5 block mb-2.5 w-fit flex items-center gap-1.5 font-bold animate-pulse">
                                  📞 Rabta/Owner Phone: <a href={`tel:${p.contactNumber}`} className="hover:underline">{p.contactNumber}</a>
                                </span>
                              )}

                              <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed mb-4">{p.description}</p>
                              
                              {/* Infrastructure specs */}
                              <div className="grid grid-cols-3 gap-1.5 p-2 bg-black/40 border border-white/5 rounded-lg text-[9px] text-gray-400 mb-4">
                                <div className="text-center font-medium">Gali: {p.streetSize || "20 ft"}</div>
                                <div className={`text-center font-semibold ${p.suiGas !== false ? "text-emerald-400" : "text-rose-400"}`}>Sui Gas</div>
                                <div className={`text-center font-semibold ${p.electricity !== false ? "text-emerald-400" : "text-rose-400"}`}>Bijli</div>
                              </div>
                            </div>

                            <div className="flex justify-between items-center pt-3 border-t border-white/5 w-full mt-auto">
                              <div>
                                <span className="block text-[8px] text-gray-500 uppercase font-bold tracking-wider">Price</span>
                                <span className="text-base font-extrabold text-[#cbb279]">{p.price}</span>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleStartEditProperty(p)}
                                  className="p-2.5 bg-[#cbb279]/10 hover:bg-[#cbb279] text-[#cbb279] hover:text-black border border-amber-500/10 rounded-xl transition-all active:scale-95"
                                  title="Edit Project"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteProperty(p.id)}
                                  className="p-2.5 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white border border-rose-500/10 rounded-xl transition-all active:scale-95"
                                  title="Delete Project"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="glass-panel p-16 text-center rounded-2xl bg-[#0d0d12]/40 border border-white/5">
                        <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-gray-500 mx-auto mb-4">
                          <Building className="w-6 h-6" />
                        </div>
                        <span className="text-sm text-gray-400 block mb-1">Aap ka koi active project portal par nahi hai.</span>
                        <p className="text-xs text-gray-500">Add Listing panel use karke apna pehla project list karein.</p>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Add Project Form */}
                  <div className="glass-panel p-6 bg-[#0d0d12] border border-white/5 rounded-2xl space-y-5 h-fit shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-amber-500/2 blur-md pointer-events-none" />
                    
                    <h3 className="text-lg font-heading font-bold text-white border-b border-white/5 pb-2 flex items-center gap-2">
                      <PlusCircle className="w-5 h-5 text-[#cbb279]" /> Naya Project Add Karein
                    </h3>

                    <form onSubmit={handleAddProject} className="space-y-4 text-xs sm:text-sm text-gray-300">
                      
                      <div className="space-y-1">
                        <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Project Title (Name) *</label>
                        <input
                          type="text"
                          placeholder="e.g. 5 Marla Modern House"
                          value={addTitle}
                          onChange={(e) => setAddTitle(e.target.value)}
                          className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/40"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Category Type</label>
                          <select
                            value={addType}
                            onChange={(e) => setAddType(e.target.value)}
                            className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                          >
                            <option value="Ghar">Ghar (House)</option>
                            <option value="Plot">Plot (Land)</option>
                            <option value="Shop">Shop (Commercial)</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Purpose</label>
                          <select
                            value={addPurpose}
                            onChange={(e) => setAddPurpose(e.target.value)}
                            className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                          >
                            <option value="Buy">Sale</option>
                            <option value="Rent">Rent</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Qeemat / Price *</label>
                          <input
                            type="text"
                            placeholder="e.g. 1.2 Crore / 65 Lakh"
                            value={addPrice}
                            onChange={(e) => setAddPrice(e.target.value)}
                            className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/40"
                            required
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Size *</label>
                          <select
                            value={addSize}
                            onChange={(e) => setAddSize(e.target.value)}
                            className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                          >
                            <option value="3 Marla">3 Marla</option>
                            <option value="5 Marla">5 Marla</option>
                            <option value="7 Marla">7 Marla</option>
                            <option value="10 Marla">10 Marla</option>
                            <option value="1 Kanal">1 Kanal</option>
                            <option value="2 Kanal">2 Kanal</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Mohalla / Sector *</label>
                          <select
                            value={addSector}
                            onChange={(e) => setAddSector(e.target.value)}
                            className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                          >
                            {SECTORS.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Gali Size</label>
                          <input
                            type="text"
                            placeholder="e.g. 20 Feet Wide"
                            value={addStreetSize}
                            onChange={(e) => setAddStreetSize(e.target.value)}
                            className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Address Location *</label>
                        <input
                          type="text"
                          placeholder="e.g. Gali 2, Jinnah Block"
                          value={addLocation}
                          onChange={(e) => setAddLocation(e.target.value)}
                          className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/40"
                          required
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Owner Contact Number (Rabta Number) *</label>
                        <input
                          type="text"
                          placeholder="e.g. 03001234567"
                          value={addContactNumber}
                          onChange={(e) => setAddContactNumber(e.target.value)}
                          className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/40"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col justify-center space-y-1">
                          <span className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Sui Gas</span>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => setAddSuiGas(true)}
                              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${addSuiGas ? "bg-emerald-500 text-black font-extrabold" : "bg-white/5"}`}
                            >
                              Yes
                            </button>
                            <button
                              type="button"
                              onClick={() => setAddSuiGas(false)}
                              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${!addSuiGas ? "bg-rose-500 text-white font-bold" : "bg-white/5"}`}
                            >
                              No
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-col justify-center space-y-1">
                          <span className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Electricity</span>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => setAddElectricity(true)}
                              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${addElectricity ? "bg-emerald-500 text-black font-extrabold" : "bg-white/5"}`}
                            >
                              Yes
                            </button>
                            <button
                              type="button"
                              onClick={() => setAddElectricity(false)}
                              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${!addElectricity ? "bg-rose-500 text-white font-bold" : "bg-white/5"}`}
                            >
                              No
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Listing Description</label>
                        <textarea
                          placeholder="Write property features, distance to main bypass, key utilities..."
                          value={addDescription}
                          onChange={(e) => setAddDescription(e.target.value)}
                          className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none min-h-[60px]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider font-heading text-black bg-gradient-to-r from-[#cbb279] to-[#bca167] hover:brightness-110 active:scale-95 transition-all text-center flex items-center justify-center gap-2 shadow-md"
                      >
                        <Plus className="w-4 h-4" /> Save Project Listing
                      </button>
                    </form>
                  </div>
                </div>

                {/* Inline Editing Property Modal overlay */}
                {editingPropertyId && (
                  <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
                    <div className="relative w-full max-w-2xl bg-[#0b0b10] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl my-8 font-sans max-h-[90vh] overflow-y-auto">
                      <div className="mb-6 border-b border-white/5 pb-3">
                        <h3 className="text-xl font-heading font-extrabold text-white">Edit Listing Details</h3>
                        <p className="text-xs text-gray-400 mt-1">Make changes to your property specifications below.</p>
                      </div>

                      <form onSubmit={handleUpdateProperty} className="space-y-4 text-xs sm:text-sm text-gray-300">
                        <div className="space-y-1">
                          <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Project Title *</label>
                          <input
                            type="text"
                            value={editProjTitle}
                            onChange={(e) => setEditProjTitle(e.target.value)}
                            className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                            required
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Category Type</label>
                            <select
                              value={editProjType}
                              onChange={(e) => setEditProjType(e.target.value)}
                              className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                            >
                              <option value="Ghar">Ghar (House)</option>
                              <option value="Plot">Plot (Land)</option>
                              <option value="Shop">Shop (Commercial)</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Purpose</label>
                            <select
                              value={editProjPurpose}
                              onChange={(e) => setEditProjPurpose(e.target.value)}
                              className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                            >
                              <option value="Buy">Sale</option>
                              <option value="Rent">Rent</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Qeemat / Price *</label>
                            <input
                              type="text"
                              value={editProjPrice}
                              onChange={(e) => setEditProjPrice(e.target.value)}
                              className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                              required
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Size *</label>
                            <select
                              value={editProjSize}
                              onChange={(e) => setEditProjSize(e.target.value)}
                              className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                            >
                              <option value="3 Marla">3 Marla</option>
                              <option value="5 Marla">5 Marla</option>
                              <option value="7 Marla">7 Marla</option>
                              <option value="10 Marla">10 Marla</option>
                              <option value="1 Kanal">1 Kanal</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Mohalla / Sector *</label>
                            <select
                              value={editProjSector}
                              onChange={(e) => setEditProjSector(e.target.value)}
                              className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                            >
                              {SECTORS.map((s) => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Gali Size</label>
                            <input
                              type="text"
                              value={editProjStreetSize}
                              onChange={(e) => setEditProjStreetSize(e.target.value)}
                              className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Address Location *</label>
                          <input
                            type="text"
                            value={editProjLocation}
                            onChange={(e) => setEditProjLocation(e.target.value)}
                            className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                            required
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Owner Contact Number (Rabta Number) *</label>
                          <input
                            type="text"
                            value={editProjContactNumber}
                            onChange={(e) => setEditProjContactNumber(e.target.value)}
                            className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                            required
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="flex flex-col justify-center space-y-1">
                            <span className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Sui Gas</span>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => setEditProjSuiGas(true)}
                                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${editProjSuiGas ? "bg-emerald-500 text-black font-extrabold" : "bg-white/5"}`}
                              >
                                Yes
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditProjSuiGas(false)}
                                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${!editProjSuiGas ? "bg-rose-500 text-white font-bold" : "bg-white/5"}`}
                              >
                                No
                              </button>
                            </div>
                          </div>

                          <div className="flex flex-col justify-center space-y-1">
                            <span className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Electricity</span>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => setEditProjElectricity(true)}
                                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${editProjElectricity ? "bg-emerald-500 text-black font-extrabold" : "bg-white/5"}`}
                              >
                                Yes
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditProjElectricity(false)}
                                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${!editProjElectricity ? "bg-rose-500 text-white font-bold" : "bg-white/5"}`}
                              >
                                No
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block font-bold text-gray-400 uppercase tracking-wider text-[10px]">Listing Description</label>
                          <textarea
                            value={editProjDescription}
                            onChange={(e) => setEditProjDescription(e.target.value)}
                            className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none min-h-[80px]"
                          />
                        </div>

                        <div className="flex gap-3 pt-4 border-t border-white/5">
                          <button
                            type="button"
                            onClick={() => setEditingPropertyId(null)}
                            className="flex-1 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-400 bg-white/5 hover:bg-white/10 transition-colors"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="flex-1 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider text-black bg-[#cbb279] hover:bg-[#bca167] transition-all shadow-md"
                          >
                            Update Listing
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* ================= TAB 2: UPDATE MY PROFILE DETAILS ================= */}
            {activeWorkspaceTab === "profile" && (
              <div className="glass-panel p-6 sm:p-8 bg-[#0d0d12]/90 border border-white/5 rounded-3xl shadow-xl relative overflow-hidden animate-fadeIn">
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-amber-500/2 blur-2xl pointer-events-none" />

                <div className="border-b border-white/5 pb-4 mb-6">
                  <h3 className="text-lg sm:text-xl font-heading font-bold text-white flex items-center gap-2">
                    <Settings className="w-5 h-5 text-[#cbb279]" /> Apni Profile Details Update Karein
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">Profile update karne se main portal par dynamic listings ke under aap ke contact details aur rates automatically sync ho jaenge.</p>
                </div>

                <form onSubmit={handleUpdateProfile} className="space-y-6 text-xs sm:text-sm text-gray-300">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Basic details */}
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="block font-bold text-gray-400 uppercase tracking-wider text-xs">Broker Full Name *</label>
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/40"
                          required
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block font-bold text-gray-400 uppercase tracking-wider text-xs">Agency Name *</label>
                        <input
                          type="text"
                          value={editAgency}
                          onChange={(e) => setEditAgency(e.target.value)}
                          className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/40"
                          required
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block font-bold text-gray-400 uppercase tracking-wider text-xs">WhatsApp / Phone Number *</label>
                        <input
                          type="text"
                          value={editPhone}
                          onChange={(e) => setEditPhone(e.target.value)}
                          placeholder="e.g. +923001234567"
                          className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/40"
                          required
                        />
                        <span className="text-[10px] text-gray-500 block">WhatsApp text link builds automatically from this format (include country code e.g. +92).</span>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <label className="block font-bold text-gray-400 uppercase tracking-wider text-xs">Commission Rate</label>
                          <select
                            value={editCommission}
                            onChange={(e) => setEditCommission(e.target.value)}
                            className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                          >
                            <option value="2%">2% Comm</option>
                            <option value="3%">3% Comm</option>
                            <option value="4%">4% Comm</option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="block font-bold text-gray-400 uppercase tracking-wider text-xs">Rating Display (Stars)</label>
                          <select
                            value={editRating}
                            onChange={(e) => setEditRating(e.target.value)}
                            className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                          >
                            <option value="5.0">5.0 Star</option>
                            <option value="4.9">4.9 Star</option>
                            <option value="4.8">4.8 Star</option>
                            <option value="4.7">4.7 Star</option>
                            <option value="4.6">4.6 Star</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block font-bold text-gray-400 uppercase tracking-wider text-xs">Total Reviews Count</label>
                        <input
                          type="number"
                          value={editReviews}
                          onChange={(e) => setEditReviews(e.target.value)}
                          className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/40"
                          min="1"
                        />
                      </div>
                    </div>

                    {/* Avatar selection & Facilities */}
                    <div className="space-y-4">
                      {/* Custom Avatar Url input or presets */}
                      <div className="space-y-3">
                        <label className="block font-bold text-gray-400 uppercase tracking-wider text-xs">Profile Picture (Avatar) URL</label>
                        <input
                          type="text"
                          value={editAvatar}
                          onChange={(e) => setEditAvatar(e.target.value)}
                          placeholder="Paste image link or choose from presets below"
                          className="w-full bg-[#050508] border border-white/10 rounded-xl p-3 text-white focus:outline-none text-xs"
                        />
                        
                        {/* Preset avatars selection row */}
                        <div className="space-y-1">
                          <span className="block text-[10px] text-gray-500 font-bold uppercase">Presets:</span>
                          <div className="flex gap-2.5 p-2 bg-black/40 border border-white/5 rounded-xl max-w-full overflow-x-auto">
                            {presetAvatars.map((url, idx) => (
                              <button
                                type="button"
                                key={idx}
                                onClick={() => setEditAvatar(url)}
                                className={`relative w-12 h-12 rounded-full overflow-hidden border-2 shrink-0 ${
                                  editAvatar === url ? "border-[#cbb279] scale-105" : "border-transparent opacity-70 hover:opacity-100"
                                }`}
                              >
                                <img src={url} alt="avatar" className="w-full h-full object-cover" />
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Services Checklist */}
                      <div className="space-y-2.5">
                        <label className="block font-bold text-gray-400 uppercase tracking-wider text-xs">My Specializations & Services</label>
                        <p className="text-[10px] text-gray-500 leading-normal mb-2">Check all services you provide to buyers and plot sellers.</p>
                        
                        <div className="grid grid-cols-2 gap-2 p-3 bg-black/30 border border-white/5 rounded-xl max-h-48 overflow-y-auto">
                          {standardFacilities.map((fac) => {
                            const isChecked = editFacilities.includes(fac);
                            return (
                              <button
                                type="button"
                                key={fac}
                                onClick={() => handleFacilityToggle(fac)}
                                className={`flex items-center justify-between p-2 rounded-lg border text-left text-xs font-semibold transition-all ${
                                  isChecked 
                                    ? "bg-[#cbb279]/15 border-[#cbb279] text-white" 
                                    : "bg-white/2 border-white/5 text-gray-400 hover:text-white"
                                }`}
                              >
                                <span>{fac}</span>
                                {isChecked && <Check className="w-3.5 h-3.5 text-[#cbb279] shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex justify-end">
                    <button
                      type="submit"
                      className="px-8 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider font-heading text-black bg-gradient-to-r from-[#cbb279] to-[#bca167] hover:brightness-110 active:scale-95 transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-[#cbb279]/10"
                    >
                      <Save className="w-4 h-4" /> Save Profile & Sync Listings
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* ================= TAB 3: MARKET & PROJECT GUIDE ================= */}
            {activeWorkspaceTab === "guide" && (
              <div className="space-y-6 animate-fadeIn">
                
                {/* Guide Cover */}
                <div className="p-6 sm:p-8 bg-gradient-to-tr from-[#0d0d12] to-amber-950/20 border border-[#cbb279]/20 rounded-3xl relative overflow-hidden shadow-md">
                  <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />
                  <div className="max-w-3xl space-y-3">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-[#cbb279] font-heading flex items-center gap-1">
                      <Globe className="w-4 h-4" /> Advisor Educational Guide
                    </span>
                    <h3 className="text-xl sm:text-3xl font-heading font-extrabold text-white">Chakwal Property Market Guide & Rules</h3>
                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-sans">
                      Dhan valley (Chakwal) real estate is booming. As a verified advisor, this manual explains the legal regulations, pricing trends, and sector boundaries to help you deal with local buyers and overseas Pakistani investors successfully.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Left Column: Legal terms and Punjab rules */}
                  <div className="md:col-span-2 space-y-6">
                    {/* Legal registry cards */}
                    <div className="glass-panel p-6 bg-[#0d0d12] border border-white/5 rounded-2xl space-y-4 shadow-md">
                      <h4 className="text-base font-bold text-white font-heading border-b border-white/5 pb-2 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-[#cbb279]" /> 1. Punjab Land Registry Terminology & Checklist
                      </h4>
                      <p className="text-xs text-gray-300 leading-relaxed">
                        Chakwal properties registry must be done through official channels. Always guide your clients about the following essential documents before locking deals:
                      </p>

                      <div className="space-y-3 text-xs">
                        <div className="p-3 bg-white/3 border border-white/5 rounded-xl">
                          <span className="block font-bold text-[#cbb279] mb-1">A. Fard (Fard-e-Malkiat)</span>
                          <p className="text-gray-400">Owner&apos;s title record issued by the Land Record Authority (Arazi Record Center - ARC). It proves who legally owns the land before token money shifts.</p>
                        </div>

                        <div className="p-3 bg-white/3 border border-white/5 rounded-xl">
                          <span className="block font-bold text-[#cbb279] mb-1">B. Registry & Intiqal (Mutation)</span>
                          <p className="text-gray-400">Registry is the deed signed at sub-registrar office. Intiqal (Mutation) is updating the government record ledger. BOTH are mandatory; registry without intiqal is incomplete.</p>
                        </div>

                        <div className="p-3 bg-white/3 border border-white/5 rounded-xl">
                          <span className="block font-bold text-[#cbb279] mb-1">C. Biometric Verification</span>
                          <p className="text-gray-400">Since 2021, Punjab Govt requires biometric registry of seller and buyer at the ARC. Make sure you support buyers with biometric booking dates.</p>
                        </div>

                        <div className="p-3 bg-[#10b981]/5 border border-[#10b981]/20 rounded-xl">
                          <span className="block font-bold text-emerald-400 mb-1">D. NDC (No-Demand-Certificate)</span>
                          <p className="text-gray-400">Obtained from housing societies or TMA to verify that all utilities, development charges, and taxes are fully paid by the seller.</p>
                        </div>
                      </div>
                    </div>

                    {/* Infrastructure checks */}
                    <div className="glass-panel p-6 bg-[#0d0d12] border border-white/5 rounded-2xl space-y-4 shadow-md">
                      <h4 className="text-base font-bold text-white font-heading border-b border-white/5 pb-2 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-[#cbb279]" /> 2. Infrastructure Standards (Gas, Bijli & Gali)
                      </h4>
                      <p className="text-xs text-gray-300 leading-relaxed">
                        When creating/editing properties in your portfolio, make sure you enter infrastructure specifications correctly. Buyers prioritize utilities:
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans">
                        <div className="p-3 bg-black/40 border border-white/5 rounded-xl">
                          <span className="block font-semibold text-white mb-1 flex items-center gap-1">📍 Street Size</span>
                          <p className="text-gray-400">Modern blocks (Model Town, Executive) require 30 to 40 feet wide approach roads. Traditional mohallas might have 15-20 feet street access.</p>
                        </div>
                        <div className="p-3 bg-black/40 border border-white/5 rounded-xl">
                          <span className="block font-semibold text-white mb-1 flex items-center gap-1"><Flame className="w-3.5 h-3.5 text-amber-500" /> Sui Gas</span>
                          <p className="text-gray-400">Gas supply depends on TMA pipelines. Model Town has 100% gas connection. Outlying sectors might rely on LPG cylinders.</p>
                        </div>
                        <div className="p-3 bg-black/40 border border-white/5 rounded-xl">
                          <span className="block font-semibold text-white mb-1 flex items-center gap-1"><Zap className="w-3.5 h-3.5 text-amber-500" /> Electricity</span>
                          <p className="text-gray-400">WAPDA power grids cover 98% of Chakwal sectors. Check sub-meter and transformer health before site visits with potential buyers.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Chakwal Sector analysis & Advisor Tips */}
                  <div className="space-y-6">
                    {/* Sector guides */}
                    <div className="glass-panel p-5 bg-[#0d0d12] border border-white/5 rounded-2xl space-y-4 shadow-md text-xs">
                      <h4 className="text-base font-bold text-white font-heading border-b border-white/5 pb-2">
                        📍 Sector Pricing Advisor
                      </h4>
                      
                      <div className="space-y-3 font-sans">
                        <div className="flex justify-between items-start border-b border-white/5 pb-2">
                          <div>
                            <span className="block font-bold text-white">Model Town</span>
                            <span className="text-[10px] text-gray-500">Premium Residential Block</span>
                          </div>
                          <span className="text-emerald-400 font-bold">1.8-3 Crore</span>
                        </div>

                        <div className="flex justify-between items-start border-b border-white/5 pb-2">
                          <div>
                            <span className="block font-bold text-white">New Chakwal City</span>
                            <span className="text-[10px] text-gray-500">Fast growing plots</span>
                          </div>
                          <span className="text-emerald-400 font-bold">60-95 Lakh</span>
                        </div>

                        <div className="flex justify-between items-start border-b border-white/5 pb-2">
                          <div>
                            <span className="block font-bold text-white">Executive Town</span>
                            <span className="text-[10px] text-gray-500">VIP Enclave Duplexes</span>
                          </div>
                          <span className="text-emerald-400 font-bold">2.5-4.5 Crore</span>
                        </div>

                        <div className="flex justify-between items-start pb-1">
                          <div>
                            <span className="block font-bold text-white">Islam Pura / Bazaar</span>
                            <span className="text-[10px] text-gray-500">Commercial Shops</span>
                          </div>
                          <span className="text-emerald-400 font-bold">80 Lakh-2 Crore</span>
                        </div>
                      </div>
                    </div>

                    {/* Advisor Tips card */}
                    <div className="glass-panel p-5 bg-gradient-to-br from-[#0d0d12] to-amber-950/10 border border-[#cbb279]/10 rounded-2xl space-y-3 shadow-md text-xs">
                      <span className="text-[10px] font-extrabold text-[#cbb279] uppercase tracking-wider block font-heading">💡 Advice for High Sales Yield</span>
                      <ul className="space-y-2 text-gray-300 list-disc list-inside">
                        <li>Write detailed descriptions (e.g. mention distance to nearby schools, hospitals, or Sabzi Mandi).</li>
                        <li>Update your Whatsapp phone number to ensure overseas buyers can immediately send message queries.</li>
                        <li>Verify TMA approval maps prior to listing to protect buyer trust rating.</li>
                      </ul>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

      </div>
    </main>
  );
}
