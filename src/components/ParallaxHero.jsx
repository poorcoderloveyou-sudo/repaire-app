const ParallaxHero = () => {
  return (
    <div
      style={{
        padding: "8rem 1.5rem 6rem",
        background: "#060a10",
        textAlign: "center",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <p
        style={{
          fontSize: "13px",
          fontWeight: 500,
          color: "#06B6D4",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: "1.25rem",
        }}
      >
        Welcome to
      </p>

      <h1
        style={{
          fontSize: "clamp(3rem, 8vw, 6rem)",
          fontWeight: 700,
          color: "#F1F5F9",
          letterSpacing: "-0.04em",
          lineHeight: 1,
          margin: 0,
        }}
      >
        Fix<span style={{ color: "#06B6D4" }}>Go</span>
      </h1>

      <p
        style={{
          marginTop: "1.5rem",
          fontSize: "1.05rem",
          color: "#475569",
          lineHeight: 1.7,
        }}
      >
        Repair services, at your doorstep.
      </p>
    </div>
  );
};

export default ParallaxHero;
