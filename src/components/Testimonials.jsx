import { FaStar } from "react-icons/fa";

const reviews = [
  {
    name: "David Chen",
    role: "iPhone Screen Repair",
    review:
      "Booked a repairer at 10am and my screen was fixed by noon. Incredibly fast and the technician was clean and professional.",
    avatar: 10,
  },
  {
    name: "Sophia Lee",
    role: "Laptop Battery Swap",
    review:
      "Very professional service. The repairer arrived on time, explained everything clearly, and the price matched the quote exactly.",
    avatar: 11,
  },
  {
    name: "John Mak",
    role: "Samsung TV Repair",
    review:
      "The live tracking feature is genuinely useful — I knew exactly when the technician would arrive. No waiting around guessing.",
    avatar: 12,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 px-6 bg-[#060a10] font-['DM_Sans',sans-serif]">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-3.5 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block" />
            <span className="text-xs text-cyan-400 font-medium tracking-wide">
              Customer reviews
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 tracking-tight">
            What people are saying
          </h2>
          <p className="mt-4 text-slate-500 text-base leading-relaxed">
            Real feedback from real customers.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reviews.map((item, i) => (
            <div
              key={i}
              className="bg-[#0D1117] border border-white/[0.06] rounded-2xl p-7 flex flex-col gap-5"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, s) => (
                  <FaStar key={s} size={13} className="text-amber-400" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-sm text-slate-400 leading-7 flex-grow">
                "{item.review}"
              </p>

              {/* Divider */}
              <div className="h-px bg-white/5" />

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={`https://i.pravatar.cc/150?img=${item.avatar}`}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/[0.08]"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-200">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-600">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;