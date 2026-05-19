const GPSPulse = () => {
  return (
    <div className="relative flex items-center justify-center">

      {/* Static rings */}
      <div className="absolute w-16 h-16 bg-cyan-400/20 rounded-full" />
      <div className="absolute w-10 h-10 bg-cyan-400/30 rounded-full" />

      {/* Center dot */}
      <div className="w-4 h-4 bg-cyan-500 rounded-full z-10" />

    </div>
  );
};

export default GPSPulse;
