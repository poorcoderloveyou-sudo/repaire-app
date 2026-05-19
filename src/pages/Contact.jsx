import { useState } from "react";
import Navbar from "../components/Navbar";

const Contact = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      {/* Page wrapper */}
      <div className="min-h-screen flex items-center justify-center px-6 pt-28 pb-16">
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">

          {/* Left panel — info */}
          <div className="bg-slate-900 p-10 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase mb-4 block">
                Get in touch
              </span>
              <h1 className="text-4xl font-bold text-white leading-tight mb-4">
                We're here<br />to help you.
              </h1>
              <p className="text-slate-400 text-sm leading-relaxed mb-10">
                Have a question about your repair? Need to track a job?
                Send us a message and our team will get back to you within 24 hours.
              </p>

              {/* Contact details */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center shrink-0 text-cyan-400 text-lg">
                    📍
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Location</p>
                    <p className="text-sm text-slate-400">Phnom Penh, Cambodia</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center shrink-0 text-cyan-400 text-lg">
                    📧
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Email</p>
                    <p className="text-sm text-slate-400">support@fixgo.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center shrink-0 text-cyan-400 text-lg">
                    📞
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Phone</p>
                    <p className="text-sm text-slate-400">+855 12 345 678</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="mt-10 pt-8 border-t border-slate-800">
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Working Hours</p>
              <p className="text-sm text-slate-300">Mon – Sat &nbsp;·&nbsp; 8:00 AM – 6:00 PM</p>
            </div>
          </div>

          {/* Right panel — form */}
          <div className="bg-slate-950 p-10">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-cyan-400/10 flex items-center justify-center text-3xl">
                  ✅
                </div>
                <h2 className="text-xl font-bold text-white">Message Sent!</h2>
                <p className="text-slate-400 text-sm">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5 h-full">
                <h2 className="text-xl font-bold text-white mb-2">Send a Message</h2>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="bg-slate-900 border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>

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
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Subject</label>
                  <select
                    required
                    className="bg-slate-900 border border-slate-700 text-slate-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-400 transition-colors"
                  >
                    <option value="">Select a topic</option>
                    <option>Repair Request</option>
                    <option>Track my Repair</option>
                    <option>Billing & Payments</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1 flex-1">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Message</label>
                  <textarea
                    required
                    rows="5"
                    placeholder="Tell us how we can help..."
                    className="bg-slate-900 border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-400 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold py-3 rounded-xl text-sm transition-colors duration-200 mt-2"
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
