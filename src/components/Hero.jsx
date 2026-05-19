import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaStar, FaShieldAlt, FaClock } from "react-icons/fa";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] },
});

const repairers = [
  { initials: "AK", color: "#06B6D4" },
  { initials: "MR", color: "#818CF8" },
  { initials: "JL", color: "#34D399" },
];

const badges = [
  { icon: <FaStar size={12} />, text: "4.9 rated" },
  { icon: <FaShieldAlt size={12} />, text: "Verified" },
  { icon: <FaClock size={12} />, text: "30 min avg" },
];

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 px-6 bg-[#060a10] overflow-hidden font-sans">

      {/* Background glow */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[700px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(6,182,212,0.07) 0%, transparent 70%)" }}
      />

      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Grid */}
      <div className="relative z-10 max-w-[1200px] mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">

        {/* LEFT */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">

          {/* Pill badge */}
          <motion.div
            {...fadeUp(0.1)}
            className="inline-flex items-center gap-2 bg-cyan-400/10 border border-cyan-400/20 rounded-full px-4 py-1.5 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block" />
            <span className="text-[13px] text-cyan-400 font-medium">
              Now available in Phnom Penh
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            {...fadeUp(0.2)}
            className="text-[clamp(2.4rem,6vw,4.2rem)] font-bold leading-[1.1] tracking-tight text-slate-100 mb-6"
          >
            Find trusted
            <br />
            <span className="text-cyan-400">repairers</span>
            <br />
            near you.
          </motion.h1>

          {/* Subtext */}
          <motion.p
            {...fadeUp(0.3)}
            className="text-base text-slate-500 leading-relaxed max-w-sm mb-10"
          >
            Book verified repair technicians in minutes.
            Track every step in real time.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-3">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-cyan-400 text-slate-900 px-7 py-3.5 rounded-xl font-bold text-[15px] border-none cursor-pointer"
            >
              Request Repair
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-transparent text-slate-400 px-7 py-3.5 rounded-xl font-medium text-[15px] border border-white/10 cursor-pointer"
            >
              Track Repair
            </motion.button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            {...fadeUp(0.5)}
            className="flex items-center gap-4 mt-10"
          >
            <div className="flex">
              {repairers.map((r, i) => (
                <div
                  key={i}
                  className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-[11px] font-bold"
                  style={{
                    background: r.color + "22",
                    border: `2px solid ${r.color}44`,
                    color: r.color,
                    marginLeft: i > 0 ? "-10px" : 0,
                  }}
                >
                  {r.initials}
                </div>
              ))}
            </div>
            <p className="text-[13px] text-slate-500 m-0">
              <span className="text-slate-400 font-semibold">200+</span> repairers ready nearby
            </p>
          </motion.div>
        </div>

        {/* RIGHT — Card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative mt-8 md:mt-0"
        >
          {/* Floating pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="absolute -top-4 right-5 z-10 flex items-center gap-2 bg-[#0D1117] border border-emerald-400/25 rounded-full px-4 py-2"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
            <span className="text-[12px] text-emerald-400 font-semibold">12 repairers online</span>
          </motion.div>

          {/* Main card */}
          <div className="bg-[#0D1117] border border-white/[0.07] rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=800&q=80"
              alt="Repairer at work"
              className="w-full h-[260px] md:h-[280px] object-cover opacity-85"
            />

            {/* Card footer */}
            <div className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="m-0 text-[15px] font-semibold text-slate-200">Alex Mak</p>
                  <p className="m-0 mt-0.5 text-[12px] text-slate-500">Electronics · 0.8 km away</p>
                </div>
                <div className="flex items-center gap-1 bg-cyan-400/10 border border-cyan-400/20 rounded-lg px-2.5 py-1.5">
                  <FaMapMarkerAlt size={11} color="#06B6D4" />
                  <span className="text-[12px] text-cyan-400 font-semibold">Nearby</span>
                </div>
              </div>

              {/* Stat badges */}
              <div className="flex flex-wrap gap-2">
                {badges.map((b, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1.5 bg-white/[0.04] border border-white/[0.07] rounded-lg px-2.5 py-1.5 text-slate-500 text-[11px] font-medium"
                  >
                    {b.icon}
                    {b.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
