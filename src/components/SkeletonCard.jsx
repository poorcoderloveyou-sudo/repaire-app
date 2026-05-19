const SkeletonCard = () => {
  return (
    <div
      style={{
        background: "#0D1117",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: "20px",
        padding: "1.75rem",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Title line */}
      <div
        style={{
          height: "14px",
          width: "45%",
          background: "rgba(255,255,255,0.06)",
          borderRadius: "6px",
          marginBottom: "1.25rem",
          animation: "pulse 1.8s ease-in-out infinite",
        }}
      />

      {/* Body lines */}
      <div
        style={{
          height: "12px",
          width: "100%",
          background: "rgba(255,255,255,0.04)",
          borderRadius: "6px",
          marginBottom: "8px",
          animation: "pulse 1.8s ease-in-out infinite 0.1s",
        }}
      />
      <div
        style={{
          height: "12px",
          width: "70%",
          background: "rgba(255,255,255,0.04)",
          borderRadius: "6px",
          marginBottom: "1.75rem",
          animation: "pulse 1.8s ease-in-out infinite 0.2s",
        }}
      />

      {/* Button placeholder */}
      <div
        style={{
          height: "36px",
          width: "35%",
          background: "rgba(6,182,212,0.08)",
          border: "1px solid rgba(6,182,212,0.12)",
          borderRadius: "10px",
          animation: "pulse 1.8s ease-in-out infinite 0.3s",
        }}
      />

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
};

export default SkeletonCard;
