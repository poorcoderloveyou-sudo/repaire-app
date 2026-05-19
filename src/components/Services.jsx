import {
  FaMobileAlt,
  FaLaptop,
  FaTv,
  FaTabletAlt,
  FaHeadphones,
  FaPrint,
} from "react-icons/fa";

const services = [
  {
    icon: <FaMobileAlt />,
    name: "Phone Repair",
    desc: "Screen replacement, battery, charging port, water damage and more.",
    time: "Same day",
    price: "From $19",
  },
  {
    icon: <FaLaptop />,
    name: "Laptop Repair",
    desc: "Keyboard, display, motherboard, SSD upgrades and virus removal.",
    time: "1–2 days",
    price: "From $35",
  },
  {
    icon: <FaTv />,
    name: "TV Repair",
    desc: "LED/LCD panel repair, HDMI ports, power board and remote issues.",
    time: "2–3 days",
    price: "From $45",
  },
  {
    icon: <FaTabletAlt />,
    name: "Tablet Repair",
    desc: "iPad and Android tablet screen, battery and software fixes.",
    time: "Same day",
    price: "From $25",
  },
  {
    icon: <FaHeadphones />,
    name: "Audio Devices",
    desc: "Headphones, speakers and earbuds repair and restoration.",
    time: "Same day",
    price: "From $15",
  },
  {
    icon: <FaPrint />,
    name: "Printer Repair",
    desc: "Inkjet, laser and all-in-one printer servicing and repair.",
    time: "1–2 days",
    price: "From $30",
  },
];

const Services = () => {
  return (
    <section className="bg-slate-950 py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">What we fix</span>
          <h2 className="text-4xl font-bold text-white mt-3 mb-4">Our Services</h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Professional repair for all your devices — fast, reliable, and done right the first time.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((item, index) => (
            <div
              key={index}
              className="group bg-slate-900 border border-slate-800 hover:border-cyan-400/50 rounded-2xl p-7 flex flex-col gap-4 transition-all duration-300 hover:bg-slate-800/60"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-cyan-400/10 text-cyan-400 flex items-center justify-center text-2xl group-hover:bg-cyan-400/20 transition-colors duration-300">
                {item.icon}
              </div>

              {/* Text */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">{item.name}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>

              {/* Meta */}
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800">
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  ⏱ {item.time}
                </div>
                <span className="text-xs font-semibold text-cyan-400">{item.price}</span>
              </div>

              {/* Button */}
              <button className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-cyan-400 hover:text-slate-900 text-white text-sm font-semibold border border-slate-700 hover:border-cyan-400 transition-all duration-300 group-hover:border-slate-600">
                Book Now
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
