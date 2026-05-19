import {
  FaMapMarkedAlt,
  FaUserCheck,
  FaBolt,
  FaMoneyCheckAlt,
  FaClock,
  FaStar,
} from "react-icons/fa";

const features = [
  {
    icon: <FaMapMarkedAlt size={18} />,
    title: "Live GPS Tracking",
    desc: "See your repairer moving toward you in real time. No guessing, no waiting in the dark.",
  },
  {
    icon: <FaUserCheck size={18} />,
    title: "Verified Repairers",
    desc: "Every technician is background-checked and skill-verified before joining the platform.",
  },
  {
    icon: <FaBolt size={18} />,
    title: "Fast Arrival",
    desc: "We match you with the closest available repairer. Average arrival time under 30 minutes.",
  },
  {
    icon: <FaMoneyCheckAlt size={18} />,
    title: "Online Payment",
    desc: "Pay securely in-app after the job is done. No cash needed, full receipt provided.",
  },
  {
    icon: <FaClock size={18} />,
    title: "Real-time Status",
    desc: "Follow every stage of your repair — accepted, on the way, in progress, completed.",
  },
  {
    icon: <FaStar size={18} />,
    title: "Rating System",
    desc: "Rate your technician after each job. Keeps quality high for every customer.",
  },
];

const Features = () => {
  return (
    <section className="py-24 px-6 bg-[#060a10]">
      <div className="max-w-[1100px] mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-cyan-400/[0.08] border border-cyan-400/[0.18] rounded-full px-4 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block" />
            <span className="text-[13px] text-cyan-400 font-medium">Platform features</span>
          </div>

          <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold text-slate-100 tracking-tight m-0">
            Why choose FixGo
          </h2>

          <p className="mt-4 text-slate-500 text-base leading-relaxed max-w-sm mx-auto">
            Everything you need for a smooth, reliable repair experience.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((item, i) => (
            <div
              key={i}
              className="bg-[#0D1117] border border-white/[0.06] rounded-[20px] p-7"
            >
              {/* Icon badge */}
              <div className="w-10 h-10 rounded-xl bg-cyan-400/[0.08] border border-cyan-400/[0.18] flex items-center justify-center text-cyan-400 mb-5">
                {item.icon}
              </div>

              <h3 className="text-[15px] font-semibold text-slate-200 tracking-tight mb-2">
                {item.title}
              </h3>

              <p className="text-[13px] text-slate-500 leading-relaxed m-0">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;
