import { FaMapMarkerAlt, FaTools, FaCheckCircle, FaStar } from "react-icons/fa";

const steps = [
  {
    number: "01",
    icon: <FaMapMarkerAlt size={20} />,
    title: "Share Location",
    desc: "Allow GPS access so we can find verified repairers closest to you.",
  },
  {
    number: "02",
    icon: <FaTools size={20} />,
    title: "Request Repair",
    desc: "Select your device type and describe the issue. Takes under a minute.",
  },
  {
    number: "03",
    icon: <FaCheckCircle size={20} />,
    title: "Repairer Accepts",
    desc: "A nearby technician reviews and confirms your request in real time.",
  },
  {
    number: "04",
    icon: <FaStar size={20} />,
    title: "Job Completed",
    desc: "Repair done. Rate your technician and keep the receipt digitally.",
  },
];

const HowItWorks = () => {
  return (
    <section
      className="relative py-24 px-6 bg-[#060a10] font-['DM_Sans',sans-serif] overflow-hidden"
    >
      {/* Dot grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-3.5 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block" />
            <span className="text-xs text-cyan-400 font-medium tracking-wide">
              Simple process
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 tracking-tight">
            How it works
          </h2>
          <p className="mt-4 text-slate-500 text-base max-w-xs mx-auto leading-relaxed">
            From request to repair — done in four easy steps.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">

          {/* Horizontal connector — desktop only */}
          <div
            className="hidden lg:block absolute top-9 z-0"
            style={{
              left: "calc(12.5% + 20px)",
              right: "calc(12.5% + 20px)",
              height: "1px",
              background:
                "linear-gradient(90deg, rgba(6,182,212,0.5), rgba(99,102,241,0.5))",
            }}
          />

          {steps.map((step, i) => (
            <div
              key={i}
              className="relative z-10 flex flex-col items-center text-center px-0 lg:px-5"
            >
              {/* Vertical connector — mobile/tablet only (between cards) */}
              {i < steps.length - 1 && (
                <div
                  className="lg:hidden absolute left-1/2 -translate-x-1/2 w-px"
                  style={{
                    top: "72px",
                    bottom: "-2rem",
                    background:
                      "linear-gradient(180deg, rgba(6,182,212,0.5), rgba(99,102,241,0.3))",
                  }}
                />
              )}

              {/* Icon circle */}
              <div className="relative w-[72px] h-[72px] rounded-full bg-[#0D1117] border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-7 shrink-0">
                {step.icon}
                {/* Badge */}
                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-cyan-400 flex items-center justify-center text-[10px] font-bold text-slate-950">
                  {i + 1}
                </div>
              </div>

              {/* Card */}
              <div className="bg-[#0D1117] border border-white/[0.06] rounded-2xl p-5 w-full">
                <p className="text-[11px] font-bold text-slate-700 tracking-widest mb-1.5">
                  {step.number}
                </p>
                <h3 className="text-sm font-semibold text-slate-200 mb-2 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;