import { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [showPass, setShowPass] = useState(false);
  const [role, setRole] = useState("customer");

  return (
    <div className="min-h-screen bg-slate-950 flex">

      {/* Left Panel — Branding */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 border-r border-slate-800 flex-col justify-between p-12">
        <div>
          <Link to="/" className="text-2xl font-bold text-cyan-400">FixGo</Link>
        </div>

        <div>
          <div className="w-16 h-16 rounded-2xl bg-cyan-400/10 flex items-center justify-center text-3xl mb-8">🔧</div>
          <h2 className="text-4xl font-bold text-white leading-tight mb-4">
            Your device,<br />fixed fast.
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
            Log in to track your repairs, manage requests, and connect with certified technicians near you.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 mt-12">
            {[["1,200+", "Repairs Done"], ["4.9★", "Avg Rating"], ["24h", "Support"]].map(([val, label]) => (
              <div key={label} className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                <p className="text-cyan-400 font-bold text-lg">{val}</p>
                <p className="text-slate-500 text-xs mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-slate-600 text-xs">© 2026 FixGo. All rights reserved.</p>
      </div>

      {/* Right Panel — Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <Link to="/" className="text-xl font-bold text-cyan-400 mb-8 block lg:hidden">FixGo</Link>

          <h1 className="text-3xl font-bold text-white mb-1">Welcome back</h1>
          <p className="text-slate-400 text-sm mb-8">Sign in to your account to continue</p>

          {/* Role selector */}
          <div className="flex bg-slate-900 border border-slate-800 rounded-xl p-1 mb-7 gap-1">
            {["customer", "repairer", "admin"].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold capitalize transition-all duration-200
                  ${role === r ? "bg-cyan-400 text-slate-900" : "text-slate-400 hover:text-white"}`}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Form */}
          <form className="flex flex-col gap-4">

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Email Address</label>
              <input
                type="email"
                required
                placeholder="john@email.com"
                className="bg-slate-900 border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-400 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Password</label>
                <Link to="/forgot" className="text-xs text-cyan-400 hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  className="w-full bg-slate-900 border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-400 transition-colors pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs"
                >
                  {showPass ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold py-3 rounded-xl text-sm transition-colors duration-200 mt-2"
            >
              Sign In →
            </button>

          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-slate-800" />
            <span className="text-xs text-slate-600">or continue with</span>
            <div className="flex-1 h-px bg-slate-800" />
          </div>

          {/* Social buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-700 hover:border-slate-500 text-white text-sm py-2.5 rounded-xl transition-colors">
              🌐 Google
            </button>
            <button className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-700 hover:border-slate-500 text-white text-sm py-2.5 rounded-xl transition-colors">
              📘 Facebook
            </button>
          </div>

          <p className="text-slate-500 text-sm text-center mt-8">
            Don't have an account?{" "}
            <Link to="/register" className="text-cyan-400 hover:underline font-semibold">
              Create one free
            </Link>
          </p>

        </div>
      </div>

    </div>
  );
};

export default Login;
