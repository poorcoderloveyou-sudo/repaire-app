import { FaArrowRight } from "react-icons/fa";

const CTA = () => {
  return (
    <section
      style={{
        padding: "5rem 1.5rem",
        background: "#060a10",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          background: "#0D1117",
          border: "1px solid rgba(6,182,212,0.15)",
          borderRadius: "24px",
          padding: "4rem 3rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle glow */}
        <div
          style={{
            position: "absolute",
            top: "-60px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "500px",
            height: "200px",
            background:
              "radial-gradient(ellipse, rgba(6,182,212,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(6,182,212,0.08)",
              border: "1px solid rgba(6,182,212,0.18)",
              borderRadius: "100px",
              padding: "6px 14px",
              marginBottom: "1.5rem",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#06B6D4",
                display: "inline-block",
              }}
            />
            <span style={{ fontSize: "13px", color: "#06B6D4", fontWeight: 500 }}>
              Available now in Phnom Penh
            </span>
          </div>

          <h2
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 700,
              color: "#F1F5F9",
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              margin: "0 0 1rem",
            }}
          >
            Need an urgent repair?
          </h2>

          <p
            style={{
              fontSize: "1rem",
              color: "#475569",
              lineHeight: 1.7,
              margin: "0 auto 2rem",
              maxWidth: "420px",
            }}
          >
            Connect with a verified repairer near you in minutes.
            Fast, reliable, and tracked end to end.
          </p>

          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "#06B6D4",
                color: "#020617",
                padding: "14px 28px",
                borderRadius: "12px",
                fontWeight: 700,
                fontSize: "15px",
                border: "none",
                cursor: "pointer",
                letterSpacing: "-0.01em",
              }}
            >
              Request Now
              <FaArrowRight size={13} />
            </button>

            <button
              style={{
                background: "transparent",
                color: "#64748B",
                padding: "14px 28px",
                borderRadius: "12px",
                fontWeight: 500,
                fontSize: "15px",
                border: "1px solid rgba(255,255,255,0.08)",
                cursor: "pointer",
              }}
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
