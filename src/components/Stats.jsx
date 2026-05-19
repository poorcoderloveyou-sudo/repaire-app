import { FaTools, FaUsers, FaStar } from "react-icons/fa";

const data = [
  {
    value: "1,000+",
    label: "Repairers",
    sub: "Across Phnom Penh",
    icon: <FaTools size={16} />,
  },
  {
    value: "20K+",
    label: "Customers",
    sub: "Repairs completed",
    icon: <FaUsers size={16} />,
  },
  {
    value: "4.9",
    label: "Avg Rating",
    sub: "Based on all reviews",
    icon: <FaStar size={16} />,
  },
];

const Stats = () => {
  return (
    <section className="py-20 px-6 bg-[#060a10]">
      <div className="max-w-[900px] mx-auto grid grid-cols-1 sm:grid-cols-3 border border-white/[0.06] rounded-[20px] overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06]">
        {data.map((item, i) => (
          <div
            key={i}
            className="bg-[#0D1117] px-8 py-10 flex flex-col items-center text-center gap-1"
          >
            {/* Icon badge */}
            <div className="w-9 h-9 rounded-[10px] bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 mb-4">
              {item.icon}
            </div>

            {/* Value */}
            <p className="text-[clamp(2rem,4vw,2.8rem)] font-bold text-slate-100 tracking-[-0.04em] leading-none m-0">
              {item.value}
            </p>

            {/* Label */}
            <p className="text-[14px] font-semibold text-cyan-400 mt-2 mb-1 m-0">
              {item.label}
            </p>

            {/* Sub */}
            <p className="text-[12px] text-slate-700 m-0">
              {item.sub}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
