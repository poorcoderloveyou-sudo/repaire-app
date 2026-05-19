import { useState } from "react";
import Navbar from "../components/Navbar";

const steps = [
  { label: "Request Received", desc: "Your repair request has been confirmed.", done: true },
  { label: "Repairer Assigned", desc: "John Mak has been assigned to your job.", done: true },
  { label: "On The Way", desc: "Your repairer is heading to your location.", done: true },
  { label: "Repair In Progress", desc: "John is currently fixing your device.", done: false },
  { label: "Completed", desc: "Repair done and verified.", done: false },
];

const Tracking = () => {
  const [trackingId, setTrackingId] = useState("");
  const [searched, setSearched] = useState(false);

  const handleTrack = (e) => {
    e.preventDefault();
    if (trackingId.trim()) setSearched(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 pt-32 pb-16">

        {/* Header */}
        <div className="mb-10">
          <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">Live Tracking</span>
          <h1 className="text-4xl font-bold text-white mt-2 mb-2">Track Your Repair</h1>
          <p className="text-slate-400 text-sm">Enter your tracking ID to see real-time status of your repair job.</p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleTrack} className="flex gap-3 mb-12">
          <input
            type="text"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            placeholder="Enter Tracking ID  e.g. #R-1042"
            className="flex-1 bg-slate-900 border border-slate-700 text-white placeholder-slate-500 rounded-xl px-5 py-3 text-sm outline-none focus:border-cyan-400 transition-colors"
          />
          <button
            type="submit"
            className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold px-6 py-3 rounded-xl text-sm transition-colors"
          >
            Track →
          </button>
        </form>

        {searched && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Left — Status Timeline */}
            <div className="flex flex-col gap-6">

              {/* Job Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Job ID</p>
                    <p className="text-lg font-bold text-cyan-400">{trackingId}</p>
                  </div>
                  <span className="text-xs font-semibold bg-blue-900 text-blue-300 px-3 py-1 rounded-full">In Progress</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Device</p>
                    <p className="text-white font-medium">Laptop Screen</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Date</p>
                    <p className="text-white font-medium">May 19, 2026</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Customer</p>
                    <p className="text-white font-medium">Sophia Lee</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Est. Completion</p>
                    <p className="text-white font-medium">2:30 PM</p>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <h2 className="text-sm font-semibold text-white mb-6">Status Timeline</h2>
                <div className="flex flex-col gap-0">
                  {steps.map((step, i) => (
                    <div key={i} className="flex gap-4">
                      {/* Line + dot */}
                      <div className="flex flex-col items-center">
                        <div className={`w-4 h-4 rounded-full shrink-0 border-2 mt-0.5 ${step.done ? "bg-cyan-400 border-cyan-400" : "bg-slate-800 border-slate-600"}`} />
                        {i < steps.length - 1 && (
                          <div className={`w-0.5 flex-1 my-1 ${step.done ? "bg-cyan-400/40" : "bg-slate-700"}`} style={{ minHeight: "32px" }} />
                        )}
                      </div>
                      {/* Text */}
                      <div className="pb-6">
                        <p className={`text-sm font-semibold ${step.done ? "text-white" : "text-slate-500"}`}>{step.label}</p>
                        <p className={`text-xs mt-0.5 ${step.done ? "text-slate-400" : "text-slate-600"}`}>{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — Map + Repairer */}
            <div className="flex flex-col gap-6">

              {/* Mock Map */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                <div className="relative w-full h-56 bg-slate-800 flex items-center justify-center">
                  {/* Grid lines to simulate map */}
                  <div className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: "linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(90deg, #22d3ee 1px, transparent 1px)",
                      backgroundSize: "40px 40px"
                    }}
                  />
                  {/* Roads */}
                  <div className="absolute w-full h-0.5 bg-slate-600 top-1/3" />
                  <div className="absolute w-full h-0.5 bg-slate-600 top-2/3" />
                  <div className="absolute h-full w-0.5 bg-slate-600 left-1/3" />
                  <div className="absolute h-full w-0.5 bg-slate-600 left-2/3" />

                  {/* Repairer dot */}
                  <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 z-10">
                    <div className="w-8 h-8 rounded-full bg-cyan-400 border-2 border-white flex items-center justify-center text-slate-900 text-sm font-bold shadow-lg">🔧</div>
                    <span className="text-xs bg-slate-900 text-cyan-400 px-2 py-0.5 rounded-full border border-slate-700">Repairer</span>
                  </div>

                  {/* Destination dot */}
                  <div className="absolute top-2/3 left-2/3 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 z-10">
                    <div className="w-8 h-8 rounded-full bg-emerald-400 border-2 border-white flex items-center justify-center text-slate-900 text-sm shadow-lg">📍</div>
                    <span className="text-xs bg-slate-900 text-emerald-400 px-2 py-0.5 rounded-full border border-slate-700">You</span>
                  </div>

                  <div className="absolute bottom-3 left-3 bg-slate-900/80 text-xs text-slate-400 px-3 py-1 rounded-full border border-slate-700">
                    📍 Live Map — Phnom Penh
                  </div>
                </div>
              </div>

              {/* Repairer Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <h2 className="text-sm font-semibold text-white mb-5">Your Repairer</h2>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xl font-bold text-cyan-400">
                    JM
                  </div>
                  <div>
                    <p className="text-white font-semibold">John Mak</p>
                    <p className="text-slate-400 text-xs">Certified Technician · 42 jobs</p>
                    <p className="text-yellow-400 text-xs mt-0.5">⭐ 4.9 Rating</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-sm py-2.5 rounded-xl transition-colors">
                    📞 Call
                  </button>
                  <button className="flex items-center justify-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-semibold text-sm py-2.5 rounded-xl transition-colors">
                    💬 Chat
                  </button>
                </div>
              </div>

              {/* ETA */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Estimated Arrival</p>
                  <p className="text-2xl font-bold text-white">~12 <span className="text-base font-normal text-slate-400">mins away</span></p>
                </div>
                <div className="w-12 h-12 rounded-full bg-cyan-400/10 flex items-center justify-center text-2xl">
                  🛵
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Empty state */}
        {!searched && (
          <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-3xl">📡</div>
            <p className="text-slate-400 text-sm">Enter your tracking ID above to see your repair status.</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Tracking;
