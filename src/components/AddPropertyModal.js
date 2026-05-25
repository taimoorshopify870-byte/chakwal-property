"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { X, Upload, Check, Video, ShieldAlert, Building, Image as ImageIcon } from "lucide-react";
import { SECTORS, BROKERS } from "@/data/mockData";

export default function AddPropertyModal({ isOpen, onClose }) {
  const [mounted, setMounted] = useState(false);
  
  // Mandatory Category selection state (Must Select)
  const [type, setType] = useState(""); // empty initially to force selection!
  const [purpose, setPurpose] = useState("Buy"); // Buy / Rent
  
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  
  // Predefined and custom area sizing states
  const [sizeOption, setSizeOption] = useState("5 Marla");
  const [customSize, setCustomSize] = useState("");

  const [sector, setSector] = useState(SECTORS[0]);
  const [location, setLocation] = useState("");
  const [beds, setBeds] = useState("3");
  const [baths, setBaths] = useState("3");
  const [description, setDescription] = useState("");
  
  // Gali/Gas/Electricity Options
  const [streetSize, setStreetSize] = useState("20 Feet Wide");
  const [suiGas, setSuiGas] = useState(true);
  const [electricity, setElectricity] = useState(true);

  // System Local Image & Video Select states
  const [simulatedImages, setSimulatedImages] = useState([]);
  const [simulatedVideo, setSimulatedVideo] = useState("");
  
  // Dynamic brokers list synchronized with Admin Dashboard
  const [brokersList, setBrokersList] = useState([]);
  const [selectedBrokerId, setSelectedBrokerId] = useState("");
  const [contactNumber, setContactNumber] = useState("");

  // Set mounted flag to support React Portals in SSR environments safely
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Reset form when modal closes or opens
  useEffect(() => {
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTitle("");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setType("");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPurpose("Buy");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPrice("");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSizeOption("5 Marla");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCustomSize("");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSector(SECTORS[0]);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocation("");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBeds("3");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBaths("3");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDescription("");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStreetSize("20 Feet Wide");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSuiGas(true);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setElectricity(true);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSimulatedImages([]);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSimulatedVideo("");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setContactNumber("");

      // Fetch dynamic brokers from localStorage
      if (typeof window !== "undefined") {
        const storedBrokers = localStorage.getItem("custom_brokers");
        let currentBrokers = BROKERS;
        if (storedBrokers) {
          currentBrokers = JSON.parse(storedBrokers);
        } else {
          localStorage.setItem("custom_brokers", JSON.stringify(BROKERS));
        }
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setBrokersList(currentBrokers);
        if (currentBrokers.length > 0) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setSelectedBrokerId(currentBrokers[0].id);
        }
      }
    }
  }, [isOpen]);

  // Prevent parent body scroll when overlay is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !mounted) return null;

  // Handle local image file selections from system
  const handleImageFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (simulatedImages.length + files.length > 10) {
      alert("Aap maximum 10 images select kar sakte hain!");
      return;
    }
    
    // Create working local blob URLs for each chosen file
    const newUrls = files.map(file => URL.createObjectURL(file));
    setSimulatedImages(prev => [...prev, ...newUrls]);
  };

  // Handle local video file selection from system
  const handleVideoFileChange = (e) => {
    const file = (e.target.files || [])[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSimulatedVideo(url);
    }
  };

  const handleRemoveImage = (index) => {
    setSimulatedImages(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleRemoveVideo = () => {
    setSimulatedVideo("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!type) {
      alert("Meherbani karke Category (Ghar, Plot ya Shop) zaroor select karein!");
      return;
    }

    if (!title || !price || !location) {
      alert("Meherbani karke saare zaroori fields (Title, Price, Location) fill karein!");
      return;
    }

    if (!contactNumber) {
      alert("Meherbani karke Owner ka Rabta Number (Contact Number) zaroor darj karein!");
      return;
    }

    // Resolve Area Size Option or custom input text
    const finalSize = sizeOption === "Custom" ? (customSize || "5 Marla") : sizeOption;

    const assignedBroker = brokersList.find(b => b.id === selectedBrokerId);

    // Build the dynamic property object
    const newPropertyObj = {
      id: "prop-custom-" + Date.now(),
      title,
      type,
      purpose,
      price: price.toLowerCase().includes("crore") || price.toLowerCase().includes("lakh") || price.toLowerCase().includes("/ mo") 
        ? price 
        : purpose === "Buy" ? `${price} Crore` : `${price} / mo`,
      priceValue: parseFloat(price.replace(/[^0-9.]/g, "")) * (purpose === "Buy" ? 10000000 : 1000),
      size: finalSize,
      location: `${location}, Chakwal`,
      sector,
      beds: type === "Ghar" ? parseInt(beds) : null,
      baths: type === "Ghar" ? parseInt(baths) : null,
      description,
      verified: true,
      c2c: false, // Assigned to a broker
      contactNumber,
      images: simulatedImages.length > 0 ? simulatedImages : ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&fit=crop&q=80"],
      video: simulatedVideo || null,
      streetSize,
      suiGas,
      electricity,
      brokers: [assignedBroker],
      features: [
        `Gali Size: ${streetSize}`,
        suiGas ? "Sui Gas Connected" : "No Gas",
        electricity ? "Electricity pre-cleared" : "No Electricity",
        "Biometric Registration Ready",
        "Immediate Transfer Possess"
      ]
    };

    // Save in LocalStorage so both landing page and details page capture it dynamically
    const existingCustomProps = JSON.parse(localStorage.getItem("custom_properties") || "[]");
    let baseList = existingCustomProps;
    if (existingCustomProps.length > 0 && !existingCustomProps.some(p => p.id === PROPERTIES[0].id)) {
      baseList = [...PROPERTIES, ...existingCustomProps];
    } else if (existingCustomProps.length === 0) {
      baseList = PROPERTIES;
    }
    localStorage.setItem("custom_properties", JSON.stringify([...baseList, newPropertyObj]));

    // Broadcast standard event for reactive page sync
    window.dispatchEvent(new Event("properties-updated"));

    alert("Mubarak Ho! Aapki property verified broker ke sath portal par list ho chuki hai.");
    onClose();
  };

  // Render using React Portals directly inside document.body to break out of Navbar container bounds!
  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#0b0b10] border border-white/10 rounded-3xl p-5 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] max-h-[95vh] sm:max-h-[90vh] overflow-y-auto my-4 sm:my-8 font-sans">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-5 sm:mb-6 border-b border-white/5 pb-3 sm:pb-4">
          <span className="text-xs font-bold text-amber-500/80 tracking-widest uppercase font-heading block mb-1">
            Chakwal Real Estate
          </span>
          <h2 className="text-xl sm:text-3xl font-heading font-extrabold text-white">
            Apni Property Add Karein
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6 text-sm sm:text-base text-gray-300">
          
          {/* STEP 1: MANDATORY CATEGORY SELECTION (MUST SELECT) */}
          <div className="space-y-3 p-4 bg-[#0d0d14] border border-amber-500/20 rounded-2xl">
            <label className="block text-sm font-bold text-[#cbb279] uppercase tracking-wider font-heading">
              Category Select Karein (Must Select) *
            </label>
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {[
                { value: "Ghar", label: "Ghar (House)" },
                { value: "Plot", label: "Plot (Land)" },
                { value: "Shop", label: "Shop (Commercial)" }
              ].map((cat) => {
                const isSelected = type === cat.value;
                return (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => setType(cat.value)}
                    className={`py-3 sm:py-4 px-2 rounded-xl text-xs sm:text-base font-bold text-center border transition-all ${
                      isSelected
                        ? "bg-[#cbb279] text-black border-[#cbb279] shadow-lg shadow-[#cbb279]/10"
                        : "bg-[#07070a] border-white/5 hover:border-white/10 text-gray-400 hover:text-white"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
            {!type && (
              <p className="text-xs text-rose-400 font-semibold mt-1">
                * Meherbani karke aage barhne ke liye category zaroor select karein.
              </p>
            )}
          </div>

          {/* STEP 2: PURPOSE SELECTION */}
          {type && (
            <div className="space-y-3 p-4 bg-[#07070a] border border-white/5 rounded-2xl">
              <label className="block text-sm font-bold text-gray-300 uppercase tracking-wider font-heading">
                Aap ko kya karna hai? (Purpose) *
              </label>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "Buy", label: "Sale Karna Hai (For Sale)" },
                  { value: "Rent", label: "Rent par dena hai (For Rent)" }
                ].map((p) => {
                  const isSelected = purpose === p.value;
                  return (
                    <button
                      key={p.value}
                      type="button"
                      onClick={() => setPurpose(p.value)}
                      className={`py-2.5 sm:py-3.5 px-3 rounded-xl text-xs sm:text-base font-bold text-center border transition-all ${
                        isSelected
                          ? "bg-[#cbb279] text-black border-[#cbb279]"
                          : "bg-white/3 border-white/5 text-gray-400 hover:text-white"
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* REST OF FORM - Displays only if category selected */}
          {type && (
            <>
              {/* Basic Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-gray-300 uppercase tracking-wider font-heading">
                    Property Title (Ghar/Plot ka Naam) *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 5 Marla Brand New House"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-[#07070a] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50 text-sm sm:text-base"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-gray-300 uppercase tracking-wider font-heading">
                    Price (Qeemat) *
                  </label>
                  <input
                    type="text"
                    placeholder={purpose === "Buy" ? "e.g. 1.5 Crore or 85 Lakh" : "e.g. 35,000"}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-[#07070a] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50 text-sm sm:text-base"
                    required
                  />
                </div>
              </div>

              {/* Area Size Selector & Sector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-gray-300 uppercase tracking-wider font-heading">
                    Area Size (Size Select Karein) *
                  </label>
                  <select
                    value={sizeOption}
                    onChange={(e) => setSizeOption(e.target.value)}
                    className="w-full bg-[#07070a] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50 text-sm sm:text-base"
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
                    <option value="Custom">Custom (Apni marzi se likhein / More)</option>
                  </select>

                  {/* Custom Sizing Text Input underneath if "Custom" option selected */}
                  {sizeOption === "Custom" && (
                    <div className="mt-2 animate-fadeIn">
                      <input
                        type="text"
                        placeholder="Apni marzi ka size likhein (e.g. 8 Marla or 3 Kanal)"
                        value={customSize}
                        onChange={(e) => setCustomSize(e.target.value)}
                        className="w-full bg-[#07070a] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50 text-sm sm:text-base"
                        required={sizeOption === "Custom"}
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-gray-300 uppercase tracking-wider font-heading">
                    Mohalla / Sector *
                  </label>
                  <select
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full bg-[#07070a] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50 text-sm sm:text-base"
                  >
                    {SECTORS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Location Address */}
              <div className="space-y-1.5">
                <label className="block text-xs sm:text-sm font-bold text-gray-300 uppercase tracking-wider font-heading">
                  Address / Location (Pata) *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Gali 3, Near Jahangir Market"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-[#07070a] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50 text-sm sm:text-base"
                  required
                />
              </div>

              {/* Contact Number */}
              <div className="space-y-1.5">
                <label className="block text-xs sm:text-sm font-bold text-gray-300 uppercase tracking-wider font-heading">
                  Owner Contact Number (Rabta Number) *
                </label>
                <input
                  type="text"
                  placeholder="e.g. 03001234567 or +923001234567"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  className="w-full bg-[#07070a] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50 text-sm sm:text-base"
                  required
                />
              </div>

              {/* Beds & Baths (Ghar-only) */}
              {type === "Ghar" && (
                <div className="grid grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-bold text-gray-300 uppercase tracking-wider font-heading">
                      Bedrooms Count
                    </label>
                    <input
                      type="number"
                      value={beds}
                      onChange={(e) => setBeds(e.target.value)}
                      className="w-full bg-[#07070a] border border-white/10 rounded-xl p-3 text-white focus:outline-none text-sm sm:text-base"
                      min="0"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs sm:text-sm font-bold text-gray-300 uppercase tracking-wider font-heading">
                      Bathrooms Count
                    </label>
                    <input
                      type="number"
                      value={baths}
                      onChange={(e) => setBaths(e.target.value)}
                      className="w-full bg-[#07070a] border border-white/10 rounded-xl p-3 text-white focus:outline-none text-sm sm:text-base"
                      min="0"
                    />
                  </div>
                </div>
              )}

              {/* Infrastructure details */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white/3 border border-white/5 space-y-4">
                <h3 className="text-sm sm:text-base font-bold text-[#cbb279] font-heading flex items-center gap-2 border-b border-white/5 pb-2">
                  <Building className="w-5 h-5" /> Gali ka Size aur Utilities
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider font-heading">
                      Street / Gali Size *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 20 Feet"
                      value={streetSize}
                      onChange={(e) => setStreetSize(e.target.value)}
                      className="w-full bg-[#07070a] border border-white/10 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-500/50 text-xs sm:text-sm"
                      required
                    />
                  </div>

                  {/* Sui Gas Switch */}
                  <div className="flex flex-col justify-center space-y-1.5">
                    <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider font-heading">
                      Sui Gas
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSuiGas(true)}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${suiGas ? "bg-emerald-500 text-black font-extrabold" : "bg-white/5 text-gray-400 hover:text-white"}`}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => setSuiGas(false)}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${!suiGas ? "bg-rose-500 text-white font-bold" : "bg-white/5 text-gray-400 hover:text-white"}`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  {/* WAPDA Electricity Switch */}
                  <div className="flex flex-col justify-center space-y-1.5">
                    <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider font-heading">
                      Electricity (Bijli)
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setElectricity(true)}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${electricity ? "bg-emerald-500 text-black font-extrabold" : "bg-white/5 text-gray-400 hover:text-white"}`}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => setElectricity(false)}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${!electricity ? "bg-rose-500 text-white font-bold" : "bg-white/5 text-gray-400 hover:text-white"}`}
                      >
                        No
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* MEDIA SELECTION FROM SYSTEM (Images & Video) */}
              <div className="space-y-4 p-4 bg-[#07070a] border border-white/5 rounded-2xl">
                <h3 className="text-sm sm:text-base font-bold text-[#cbb279] font-heading flex items-center gap-2 border-b border-white/5 pb-2">
                  <ImageIcon className="w-5 h-5" /> Media (Mobile/System se Photos & Video select karein)
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Photo Input */}
                  <div className="space-y-2">
                    <label className="block text-xs sm:text-sm font-bold text-gray-300 uppercase tracking-wider font-heading">
                      Select Photos (Up to 10 photos) *
                    </label>
                    <div className="relative">
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageFileChange}
                        className="hidden"
                        id="image-file-input"
                      />
                      <label
                        htmlFor="image-file-input"
                        className="flex flex-col items-center justify-center p-5 rounded-xl border border-dashed border-white/20 hover:border-amber-500/50 bg-[#0d0d14] text-gray-400 hover:text-white cursor-pointer transition-colors text-center"
                      >
                        <Upload className="w-6 h-6 text-[#cbb279] mb-1.5" />
                        <span className="text-xs font-bold uppercase tracking-wider">Upload Images</span>
                        <span className="text-[10px] text-gray-500 mt-0.5">Click to choose photos from device</span>
                      </label>
                    </div>
                  </div>

                  {/* Video Input */}
                  <div className="space-y-2">
                    <label className="block text-xs sm:text-sm font-bold text-gray-300 uppercase tracking-wider font-heading">
                      Select Video Tour (Optional)
                    </label>
                    <div className="relative">
                      <input
                        type="file"
                        accept="video/*"
                        onChange={handleVideoFileChange}
                        className="hidden"
                        id="video-file-input"
                      />
                      <label
                        htmlFor="video-file-input"
                        className="flex flex-col items-center justify-center p-5 rounded-xl border border-dashed border-white/20 hover:border-amber-500/50 bg-[#0d0d14] text-gray-400 hover:text-white cursor-pointer transition-colors text-center"
                      >
                        <Video className="w-6 h-6 text-[#cbb279] mb-1.5" />
                        <span className="text-xs font-bold uppercase tracking-wider">Upload Video</span>
                        <span className="text-[10px] text-gray-500 mt-0.5">Click to choose a video file</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Previews grid */}
                {simulatedImages.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="block text-[11px] font-bold text-gray-400 uppercase">Selected Images ({simulatedImages.length}/10)</span>
                    <div className="flex flex-wrap gap-2.5 p-3.5 bg-black/40 rounded-xl border border-white/5">
                      {simulatedImages.map((img, idx) => (
                        <div key={idx} className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden border border-white/10 bg-zinc-950 shrink-0">
                          <img src={img} alt="preview" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(idx)}
                            className="absolute top-0.5 right-0.5 p-0.5 rounded bg-black/70 hover:bg-rose-500 text-white transition-colors"
                          >
                            <X className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {simulatedVideo && (
                  <div className="flex items-center justify-between p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                    <span className="text-xs sm:text-sm font-semibold text-emerald-400 flex items-center gap-2">
                      <Video className="w-4 h-4" /> Video selected successfully!
                    </span>
                    <button
                      type="button"
                      onClick={handleRemoveVideo}
                      className="p-1 rounded bg-white/5 hover:bg-rose-500 text-gray-300 hover:text-white transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* BROKERS DIRECTORY & COMMISSION (Must display all dynamic brokers!) */}
              <div className="space-y-3">
                <label className="block text-xs sm:text-sm font-bold text-gray-300 uppercase tracking-wider font-heading flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-amber-500" /> Select Broker (Brokers List) *
                </label>
                <p className="text-[11px] sm:text-xs text-gray-400 leading-normal">
                  Chakwal ke verified broker select karein jo aap ki property handle karega. Unka commission rate sath likha hua hai:
                </p>

                {/* Highly responsive scrollable deck for dynamic brokers list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-64 overflow-y-auto pr-1">
                  {brokersList.map((broker) => {
                    const isSelected = selectedBrokerId === broker.id;
                    return (
                      <button
                        key={broker.id}
                        type="button"
                        onClick={() => setSelectedBrokerId(broker.id)}
                        className={`flex items-center justify-between p-3 sm:p-4 rounded-xl border text-left transition-all ${
                          isSelected 
                            ? "bg-[#cbb279]/15 border-[#cbb279] shadow-md shadow-[#cbb279]/5" 
                            : "bg-[#07070a] border-white/5 hover:border-white/10"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <img src={broker.avatar} alt={broker.name} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border border-white/10 shrink-0" />
                          <div>
                            <h4 className="text-xs sm:text-base font-bold text-white font-heading">{broker.name}</h4>
                            <span className="text-[10px] sm:text-xs text-gray-400 block">{broker.agency}</span>
                          </div>
                        </div>

                        <div className="text-right flex flex-col items-end shrink-0">
                          <span className={`text-[10px] sm:text-sm font-extrabold px-2 py-0.5 rounded-md ${
                            isSelected ? "bg-[#cbb279] text-black font-extrabold" : "bg-white/5 text-[#cbb279]"
                          }`}>
                            {broker.commissionRate} Comm
                          </span>
                          <span className="text-[9px] text-gray-500 mt-1">Registry Support</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Description / Tafseel */}
              <div className="space-y-1.5">
                <label className="block text-xs sm:text-sm font-bold text-gray-300 uppercase tracking-wider font-heading">
                  Tafseel (Additional Description)
                </label>
                <textarea
                  placeholder="Ghar ke baare mein mazeed tafseel likhein..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#07070a] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500/50 min-h-[80px] text-sm sm:text-base"
                />
              </div>

              {/* Submission buttons - MOBILE OPTIMIZED SIZE! */}
              <div className="pt-4 border-t border-white/5 flex gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 sm:py-4 rounded-xl text-xs sm:text-base font-bold tracking-wider font-heading uppercase text-gray-300 bg-white/5 hover:bg-white/10 active:scale-95 transition-all text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 sm:py-4 rounded-xl text-xs sm:text-base font-bold tracking-wider font-heading uppercase text-black bg-gradient-to-r from-[#cbb279] to-[#bca167] hover:brightness-110 active:scale-95 transition-all text-center shadow-lg shadow-[#cbb279]/15"
                >
                  Property Add Karein
                </button>
              </div>
            </>
          )}

        </form>
      </div>
    </div>,
    document.body
  );
}
