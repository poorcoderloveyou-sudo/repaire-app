import { useState } from "react";

const navItems = [
  { label: "Dashboard", icon: "📊" },
  { label: "My Jobs", icon: "🔧" },
  { label: "Nearby Requests", icon: "📍" },
  { label: "Earnings", icon: "💰" },
  { label: "Schedule", icon: "📅" },
  { label: "Settings", icon: "⚙️" },
];

const stats = [
  { label: "Jobs Today", value: "4", icon: "🔧", up: true, change: "+2 vs yesterday" },
  { label: "Completed", value: "38", icon: "✅", up: true, change: "+5 this week" },
  { label: "Earnings Today", value: "$124", icon: "💰", up: true, change: "+$40 vs avg" },
  { label: "Rating", value: "4.9★", icon: "⭐", up: true, change: "Based on 38 jobs" },
];

const nearbyJobs = [
  { id: "#R-1043", device: "iPhone 14", issue: "Screen Damage", customer: "Sophia Lee", distance: "0.8 km", time: "10 mins ago", urgent: true },
  { id: "#R-1044", device: "Dell Laptop", issue: "Battery Issue", customer: "James Park", distance: "1.2 km", time: "15 mins ago", urgent: false },
  { id: "#R-1045", device: "Samsung TV", issue: "No Display", customer: "Maria Santos", distance: "2.1 km", time: "22 mins ago", urgent: false },
  { id: "#R-1046", device: "iPad Pro", issue: "Charging Port", customer: "Alex Brown", distance: "3.0 km", time: "30 mins ago", urgent: true },
];

const activeJobs = [
  { id: "#R-1040", device: "MacBook Air", issue: "Keyboard Repair", customer: "Daniel Kim", status: "In Progress", time: "Est. 2:30 PM" },
  { id: "#R-1038", device: "iPhone 13", issue: "Battery Swap", customer: "Lisa Nguyen", status: "On The Way", time: "Est. 1:45 PM" },
];

const RepairerDashboard = () => {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [acceptedJobs, setAcceptedJobs] = useState([]);

  const handleAccept = (id) => {
    setAcceptedJobs((prev) => [...prev, id]);
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-white font-sans">

      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-60" : "w-16"} bg-slate-900 border-r border-slate-800 flex flex-col transition-all duration-300 shrink-0`}>

        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-6 border-b border-slate-800">
          <div className="w-9 h-9 rounded-xl bg-cyan-400 flex items-center justify-center text-lg shrink-0">🔧</div>
          {sidebarOpen && <span className="text-cyan-400 font-bold text-lg whitespace-nowrap">FixGo</span>}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveNav(item.label)}
              className={`flex items-center gap-3 w-full px-4 py-3 text-sm font-medium transition-all border-l-4 cursor-pointer
                ${activeNav === item.label
                  ? "border-cyan-400 bg-slate-800 text-cyan-400"
                  : "border-transparent text-slate-400 hover:bg-slate-800 hover:text-slate-200 bg-transparent"}`}
            >
              <span className="text-lg shrink-0">{item.icon}</span>
              {sidebarOpen && <span className="whitespace-nowrap">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Repairer profile */}
        <div className="flex items-center gap-3 px-4 py-4 border-t border-slate-800">
          <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-sm font-bold text-cyan-400 shrink-0">JM</div>
          {sidebarOpen && (
            <div>
              <p className="text-sm font-semibold text-slate-100">John Mak</p>
              <p className="text-xs text-emerald-400">● Online</p>
            </div>
          )}
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-slate-200 flex items-center justify-center cursor-pointer"
            >
              ☰
            </button>
            <div>
              <h1 className="text-2xl font-bold text-slate-100">Repairer Dashboard</h1>
              <p className="text-sm text-slate-500">Monday, May 19, 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-emerald-900/30 border border-emerald-700 text-emerald-400 text-xs font-semibold px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
              Available
            </div>
            <button className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 text-sm hover:text-slate-200 cursor-pointer">
              🔔
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-7">
          {stats.map((s) => (
            <div key={s.label} className="bg-slate-900 rounded-xl p-5 border border-slate-800">
              <div className="flex justify-between items-start mb-3">
                <p className="text-xs text-slate-500">{s.label}</p>
                <span className="text-xl">{s.icon}</span>
              </div>
              <p className="text-3xl font-bold text-slate-100 mb-1">{s.value}</p>
              <span className="text-xs text-emerald-400">{s.change}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-5 gap-6">

          {/* Nearby Requests */}
          <div className="col-span-3 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <h2 className="text-sm font-semibold text-slate-100">Nearby Requests</h2>
              <span className="text-xs text-slate-500 bg-slate-800 px-3 py-1 rounded-md">{nearbyJobs.length} open</span>
            </div>

            {nearbyJobs.map((job) => (
              <div key={job.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-600 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400 font-semibold text-sm">{job.id}</span>
                    {job.urgent && (
                      <span className="text-xs bg-red-900 text-red-300 font-semibold px-2 py-0.5 rounded-full">Urgent</span>
                    )}
                  </div>
                  <span className="text-xs text-slate-500">{job.time}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Device</p>
                    <p className="text-white font-medium">{job.device}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Issue</p>
                    <p className="text-white font-medium">{job.issue}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Customer</p>
                    <p className="text-white font-medium">{job.customer}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Distance</p>
                    <p className="text-cyan-400 font-medium">📍 {job.distance}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  {acceptedJobs.includes(job.id) ? (
                    <div className="flex-1 py-2.5 rounded-xl bg-emerald-900/30 border border-emerald-700 text-emerald-400 text-sm font-semibold text-center">
                      ✓ Accepted
                    </div>
                  ) : (
                    <>
                      <button
                        onClick={() => handleAccept(job.id)}
                        className="flex-1 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-900 text-sm font-bold transition-colors cursor-pointer"
                      >
                        Accept Job
                      </button>
                      <button className="px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-400 text-sm hover:text-slate-200 transition-colors cursor-pointer">
                        Decline
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right column */}
          <div className="col-span-2 flex flex-col gap-5">

            {/* Mock Map */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-800 flex justify-between items-center">
                <h2 className="text-sm font-semibold text-white">Live Map</h2>
                <span className="text-xs text-emerald-400">● Live</span>
              </div>
              <div className="relative h-52 bg-slate-800">
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: "linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(90deg, #22d3ee 1px, transparent 1px)",
                    backgroundSize: "36px 36px",
                  }}
                />
                <div className="absolute w-full h-px bg-slate-600 top-1/3" />
                <div className="absolute w-full h-px bg-slate-600 top-2/3" />
                <div className="absolute h-full w-px bg-slate-600 left-1/3" />
                <div className="absolute h-full w-px bg-slate-600 left-2/3" />

                {/* You */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 z-10">
                  <div className="w-9 h-9 rounded-full bg-cyan-400 border-2 border-white flex items-center justify-center text-slate-900 font-bold text-sm">JM</div>
                  <span className="text-xs bg-slate-900 text-cyan-400 px-2 py-0.5 rounded-full border border-slate-700">You</span>
                </div>

                {/* Nearby job dots */}
                <div className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-red-400 border border-white z-10" title="Urgent" />
                <div className="absolute top-2/3 left-2/3 w-3 h-3 rounded-full bg-yellow-400 border border-white z-10" />
                <div className="absolute top-1/3 left-3/4 w-3 h-3 rounded-full bg-yellow-400 border border-white z-10" />

                <div className="absolute bottom-3 left-3 bg-slate-900/80 text-xs text-slate-400 px-3 py-1 rounded-full border border-slate-700">
                  📍 Phnom Penh
                </div>
              </div>
            </div>

            {/* Active Jobs */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
              <h2 className="text-sm font-semibold text-white mb-4">Active Jobs</h2>
              <div className="flex flex-col gap-3">
                {activeJobs.map((job) => (
                  <div key={job.id} className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-cyan-400 text-xs font-semibold">{job.id}</span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full
                        ${job.status === "In Progress" ? "bg-blue-900 text-blue-300" : "bg-yellow-900 text-yellow-300"}`}>
                        {job.status}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-white">{job.device}</p>
                    <p className="text-xs text-slate-400 mb-2">{job.issue} · {job.customer}</p>
                    <p className="text-xs text-slate-500">⏱ {job.time}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
              <h2 className="text-sm font-semibold text-white mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                {[["📍", "Update Location"], ["📋", "View Schedule"], ["💬", "Messages"], ["📊", "My Earnings"]].map(([icon, label]) => (
                  <button key={label} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-medium py-3 px-3 rounded-xl transition-colors cursor-pointer">
                    <span>{icon}</span> {label}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default RepairerDashboard;
