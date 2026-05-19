import { useState } from "react";

const stats = [
  { label: "Total Revenue", value: "$48,295", change: "+12.5%", up: true, icon: "💰" },
  { label: "Total Users", value: "3,842", change: "+8.1%", up: true, icon: "👥" },
  { label: "Active Repairs", value: "127", change: "-3.2%", up: false, icon: "🔧" },
  { label: "Completed Jobs", value: "1,094", change: "+21.4%", up: true, icon: "✅" },
];

const recentRepairs = [
  { id: "#R-1042", customer: "Sophia Lee", type: "Laptop Screen", repairer: "John Mak", status: "In Progress", date: "May 19, 2026" },
  { id: "#R-1041", customer: "Daniel Kim", type: "Phone Battery", repairer: "Sara Chen", status: "Completed", date: "May 18, 2026" },
  { id: "#R-1040", customer: "Maria Santos", type: "Tablet Charging Port", repairer: "John Mak", status: "Pending", date: "May 18, 2026" },
  { id: "#R-1039", customer: "Alex Brown", type: "MacBook Keyboard", repairer: "Lisa Wong", status: "Completed", date: "May 17, 2026" },
  { id: "#R-1038", customer: "James Park", type: "iPhone Screen", repairer: "Sara Chen", status: "Cancelled", date: "May 17, 2026" },
];

const repairers = [
  { name: "John Mak", jobs: 42, rating: 4.9, status: "Active" },
  { name: "Sara Chen", jobs: 38, rating: 4.8, status: "Active" },
  { name: "Lisa Wong", jobs: 31, rating: 4.7, status: "On Leave" },
  { name: "Tom Nguyen", jobs: 25, rating: 4.6, status: "Active" },
];

const navItems = [
  { label: "Dashboard", icon: "📊" },
  { label: "Repairs", icon: "🔧" },
  { label: "Customers", icon: "👥" },
  { label: "Repairers", icon: "🛠️" },
  { label: "Reports", icon: "📈" },
  { label: "Settings", icon: "⚙️" },
];

const statusStyles = {
  "In Progress": "bg-blue-900 text-blue-300",
  "Completed":   "bg-emerald-900 text-emerald-300",
  "Pending":     "bg-yellow-900 text-yellow-300",
  "Cancelled":   "bg-red-900 text-red-300",
};

const weekData = [65, 80, 55, 90, 75, 110, 95];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const maxVal = Math.max(...weekData);

const BarChart = () => (
  <div className="flex items-end gap-2 h-28 px-1">
    {weekData.map((val, i) => (
      <div key={i} className="flex flex-col items-center gap-1 flex-1 h-full">
        <div className="flex items-end w-full flex-1">
          <div
            className={`w-full rounded-t-md ${i === 5 ? "bg-cyan-400" : "bg-slate-700"}`}
            style={{ height: `${(val / maxVal) * 100}%` }}
          />
        </div>
        <span className="text-xs text-slate-500">{days[i]}</span>
      </div>
    ))}
  </div>
);

const statusBars = [
  { label: "Completed",   pct: 54, color: "bg-emerald-400", text: "text-emerald-400" },
  { label: "In Progress", pct: 25, color: "bg-cyan-400",    text: "text-cyan-400"    },
  { label: "Pending",     pct: 15, color: "bg-yellow-400",  text: "text-yellow-400"  },
  { label: "Cancelled",   pct:  6, color: "bg-red-400",     text: "text-red-400"     },
];

const AdminDashboard = () => {
  const [activeNav, setActiveNav] = useState("Dashboard");
  // Desktop: rail collapse. Mobile: full drawer open/close.
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-200 font-sans relative">

      {/* Mobile overlay backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-30
          flex flex-col bg-slate-900 border-r border-slate-800
          transition-all duration-300 shrink-0
          ${sidebarOpen ? "w-60" : "w-0 lg:w-16"}
          overflow-hidden
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-6 border-b border-slate-800 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-cyan-400 flex items-center justify-center text-lg shrink-0">🔧</div>
          <span className="text-cyan-400 font-bold text-lg whitespace-nowrap">FixGo Admin</span>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 py-4">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => { setActiveNav(item.label); setSidebarOpen(false); }}
              className={`flex items-center gap-3 w-full px-4 py-3 text-sm font-medium transition-all border-l-4 cursor-pointer
                ${activeNav === item.label
                  ? "border-cyan-400 bg-slate-800 text-cyan-400"
                  : "border-transparent text-slate-400 hover:bg-slate-800 hover:text-slate-200 bg-transparent"
                }`}
            >
              <span className="text-lg shrink-0">{item.icon}</span>
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* User */}
        <div className="flex items-center gap-3 px-4 py-4 border-t border-slate-800 shrink-0">
          <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-sm font-bold text-cyan-400 shrink-0">AD</div>
          <div>
            <p className="text-sm font-semibold text-slate-100 whitespace-nowrap">Admin</p>
            <p className="text-xs text-slate-500 whitespace-nowrap">admin@fixgo.com</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 md:p-8 overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-6 md:mb-8 gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-slate-200 flex items-center justify-center text-base cursor-pointer shrink-0"
            >
              ☰
            </button>
            <div className="min-w-0">
              <h1 className="text-lg md:text-2xl font-bold text-slate-100 truncate">Analytics Dashboard</h1>
              <p className="text-xs md:text-sm text-slate-500">Monday, May 19, 2026</p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button className="hidden sm:flex px-3 md:px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 text-sm hover:text-slate-200 cursor-pointer">
              🔔 Alerts
            </button>
            <button className="px-3 md:px-4 py-2 rounded-lg bg-cyan-400 text-slate-900 text-sm font-bold hover:bg-cyan-300 cursor-pointer whitespace-nowrap">
              + New Repair
            </button>
          </div>
        </div>

        {/* Stats Cards — 2-col on mobile, 4-col on lg */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-5 md:mb-7">
          {stats.map((s) => (
            <div key={s.label} className="bg-slate-800 rounded-xl p-4 md:p-5 border border-slate-700">
              <div className="flex justify-between items-start mb-3">
                <p className="text-xs text-slate-500 leading-tight">{s.label}</p>
                <span className="text-xl md:text-2xl">{s.icon}</span>
              </div>
              <p className="text-xl md:text-3xl font-bold text-slate-100 mb-1.5">{s.value}</p>
              <span className={`text-xs font-semibold ${s.up ? "text-emerald-400" : "text-red-400"}`}>
                {s.change} vs last month
              </span>
            </div>
          ))}
        </div>

        {/* Charts Row — stacked on mobile, side-by-side on lg */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 md:gap-4 mb-5 md:mb-7">

          {/* Bar Chart */}
          <div className="lg:col-span-3 bg-slate-800 rounded-xl p-4 md:p-5 border border-slate-700">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-sm font-semibold text-slate-100">Weekly Repairs</h2>
              <span className="text-xs text-slate-500 bg-slate-900 px-3 py-1 rounded-md">This Week</span>
            </div>
            <BarChart />
          </div>

          {/* Status Breakdown */}
          <div className="lg:col-span-2 bg-slate-800 rounded-xl p-4 md:p-5 border border-slate-700">
            <h2 className="text-sm font-semibold text-slate-100 mb-5">Repair Status</h2>
            {statusBars.map(({ label, pct, color, text }) => (
              <div key={label} className="mb-4">
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-slate-400">{label}</span>
                  <span className={`text-xs font-semibold ${text}`}>{pct}%</span>
                </div>
                <div className="h-1.5 bg-slate-900 rounded-full">
                  <div className={`h-full ${color} rounded-full`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Repairs Table — horizontal scroll on mobile */}
        <div className="bg-slate-800 rounded-xl p-4 md:p-5 border border-slate-700 mb-5 md:mb-7">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-sm font-semibold text-slate-100">Recent Repairs</h2>
            <button className="text-xs text-slate-400 border border-slate-700 px-3 py-1.5 rounded-lg hover:text-slate-200 cursor-pointer bg-transparent">
              View All
            </button>
          </div>
          <div className="overflow-x-auto -mx-4 md:mx-0 px-4 md:px-0">
            <table className="w-full text-sm min-w-[560px]">
              <thead>
                <tr className="border-b border-slate-700">
                  {["Job ID", "Customer", "Type", "Repairer", "Status", "Date"].map((h) => (
                    <th key={h} className="text-left text-xs text-slate-500 uppercase tracking-wide pb-3 px-2 font-semibold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentRepairs.map((r) => (
                  <tr key={r.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                    <td className="py-3 px-2 text-cyan-400 font-semibold whitespace-nowrap">{r.id}</td>
                    <td className="py-3 px-2 text-slate-200 whitespace-nowrap">{r.customer}</td>
                    <td className="py-3 px-2 text-slate-400 whitespace-nowrap">{r.type}</td>
                    <td className="py-3 px-2 text-slate-400 whitespace-nowrap">{r.repairer}</td>
                    <td className="py-3 px-2">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${statusStyles[r.status]}`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-slate-500 whitespace-nowrap">{r.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Repairers — 2-col on mobile, 4-col on lg */}
        <div className="bg-slate-800 rounded-xl p-4 md:p-5 border border-slate-700">
          <h2 className="text-sm font-semibold text-slate-100 mb-5">Top Repairers</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {repairers.map((r) => (
              <div key={r.name} className="bg-slate-900 rounded-xl p-4 border border-slate-700">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-sm font-bold text-cyan-400 mb-3">
                  {r.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <p className="text-sm font-semibold text-slate-100">{r.name}</p>
                <p className="text-xs text-slate-500 mb-3">{r.jobs} jobs · ⭐ {r.rating}</p>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${r.status === "Active" ? "bg-emerald-900 text-emerald-300" : "bg-slate-700 text-slate-400"}`}>
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
};

export default AdminDashboard;