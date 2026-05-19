import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const deviceTypes = [
  "Smartphone",
  "Laptop",
  "Tablet",
  "Smart TV",
  "Headphones",
  "Printer",
  "Other",
];

const issues = [
  "Screen Damage",
  "Battery Issue",
  "Charging Port",
  "Water Damage",
  "Software Problem",
  "Keyboard / Keys",
  "Speaker / Mic",
  "Other",
];

const RequestRepair = () => {
  const [submitted, setSubmitted] = useState(false);
  const [locationShared, setLocationShared] = useState(false);
  const [step, setStep] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleLocation = () => {
    setLocationShared(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center gap-6 px-6">
        <div className="w-20 h-20 rounded-full bg-cyan-400/10 flex items-center justify-center text-4xl">✅</div>
        <h1 className="text-3xl font-bold text-white">Request Submitted!</h1>
        <p className="text-slate-400 text-sm text-center max-w-sm">
          Your repair request has been received. A certified technician will be assigned to you shortly.
        </p>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl px-8 py-5 text-center">
          <p className="text-xs text-slate-500 mb-1">Your Tracking ID</p>
          <p className="text-2xl font-bold text-cyan-400">#R-1043</p>
        </div>
        <div className="flex gap-3 mt-2">
          <Link to="/tracking">
            <button className="px-6 py-2.5 rounded-xl bg-cyan-400 text-slate-900 font-bold text-sm hover:bg-cyan-300 transition-colors">
              Track Repair →
            </button>
          </Link>
          <Link to="/">
            <button className="px-6 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm hover:bg-slate-700 transition-colors">
              Back to Home
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-16">

        {/* Header */}
        <div className="mb-10">
          <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">Book a Technician</span>
          <h1 className="text-4xl font-bold text-white mt-2 mb-2">Request a Repair</h1>
          <p className="text-slate-400 text-sm">Fill in your device details and we'll dispatch a technician to you.</p>
        </div>

        {/* Steps indicator */}
        <div className="flex items-center gap-3 mb-10">
          {["Device Info", "Problem Details", "Location"].map((s, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors
                  ${step > i + 1 ? "bg-cyan-400 text-slate-900" : step === i + 1 ? "bg-cyan-400 text-slate-900" : "bg-slate-800 text-slate-500 border border-slate-700"}`}>
                  {step > i + 1 ? "✓" : i + 1}
                </div>
                <span className={`text-sm font-medium hidden sm:block ${step === i + 1 ? "text-white" : "text-slate-500"}`}>{s}</span>
              </div>
              {i < 2 && <div className={`flex-1 h-px w-8 ${step > i + 1 ? "bg-cyan-400" : "bg-slate-700"}`} />}
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">

            {/* Step 1 */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col gap-4">
              <h2 className="text-sm font-semibold text-white">Device Information</h2>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Device Type</label>
                <select
                  required
                  onChange={() => setStep(2)}
                  className="bg-slate-800 border border-slate-700 text-slate-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-400 transition-colors"
                >
                  <option value="">Select device</option>
                  {deviceTypes.map((d) => <option key={d}>{d}</option>)}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Brand / Model</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. iPhone 14, Dell XPS 15"
                  className="bg-slate-800 border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col gap-4">
              <h2 className="text-sm font-semibold text-white">Problem Details</h2>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Issue Type</label>
                <select
                  required
                  onChange={() => setStep(3)}
                  className="bg-slate-800 border border-slate-700 text-slate-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-400 transition-colors"
                >
                  <option value="">Select issue</option>
                  {issues.map((i) => <option key={i}>{i}</option>)}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Description</label>
                <textarea
                  required
                  rows="4"
                  placeholder="Describe the problem in detail..."
                  className="bg-slate-800 border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-400 transition-colors resize-none"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Preferred Date</label>
                <input
                  type="date"
                  required
                  className="bg-slate-800 border border-slate-700 text-slate-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
            </div>

            {/* Step 3 - Location */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col gap-4">
              <h2 className="text-sm font-semibold text-white">Your Location</h2>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Address</label>
                <input
                  type="text"
                  placeholder="Street, District, City"
                  className="bg-slate-800 border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              <button
                type="button"
                onClick={handleLocation}
                className={`flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold border transition-all duration-200
                  ${locationShared
                    ? "bg-emerald-900/30 border-emerald-700 text-emerald-400"
                    : "bg-slate-800 border-slate-700 text-white hover:border-cyan-400 hover:text-cyan-400"}`}
              >
                {locationShared ? "📍 Location Shared!" : "📍 Share My Location"}
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold py-3.5 rounded-xl text-sm transition-colors duration-200"
            >
              Submit Request →
            </button>

          </form>

          {/* Right side — Mock map + summary */}
          <div className="flex flex-col gap-5">

            {/* Mock Map */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex-1">
              <div className="relative w-full h-72 bg-slate-800 flex items-center justify-center">
                {/* Grid */}
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: "linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(90deg, #22d3ee 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
                {/* Roads */}
                <div className="absolute w-full h-0.5 bg-slate-600 top-1/3" />
                <div className="absolute w-full h-0.5 bg-slate-600 top-2/3" />
                <div className="absolute h-full w-0.5 bg-slate-600 left-1/3" />
                <div className="absolute h-full w-0.5 bg-slate-600 left-2/3" />

                {/* Pin */}
                <div className="flex flex-col items-center gap-1 z-10">
                  <div className="w-10 h-10 rounded-full bg-cyan-400 border-2 border-white flex items-center justify-center text-slate-900 text-lg shadow-lg">📍</div>
                  <span className="text-xs bg-slate-900 text-cyan-400 px-2 py-0.5 rounded-full border border-slate-700">Your Location</span>
                </div>

                <div className="absolute bottom-3 left-3 bg-slate-900/80 text-xs text-slate-400 px-3 py-1 rounded-full border border-slate-700">
                  📍 Phnom Penh, Cambodia
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-white mb-5">Repair Summary</h2>
              <div className="flex flex-col gap-3 text-sm">
                {[
                  ["Service Type", "On-site Repair"],
                  ["Response Time", "Within 2 hours"],
                  ["Technician", "Auto-assigned"],
                  ["Payment", "Pay after repair"],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between items-center py-2 border-b border-slate-800">
                    <span className="text-slate-400">{label}</span>
                    <span className="text-white font-medium">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3">
              {[["🛡️", "Certified", "Technicians"], ["⚡", "Fast", "Response"], ["💳", "Pay After", "Repair"]].map(([icon, t, s]) => (
                <div key={t} className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center">
                  <div className="text-xl mb-1">{icon}</div>
                  <p className="text-xs font-semibold text-white">{t}</p>
                  <p className="text-xs text-slate-500">{s}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestRepair;
