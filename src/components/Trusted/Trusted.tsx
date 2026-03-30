import { useEffect, useRef } from "react";

const Trusted = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    let scroll = 0;

    const animate = () => {
      scroll += 0.3;
      if (scroll >= marquee.scrollWidth / 2) scroll = 0;

      marquee.style.transform = `translateX(-${scroll}px)`;
      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "140px 0",
        textAlign: "center",
        background: "#ffffff",
      }}
    >
      {/* ===== BACKGROUND GRADIENT LAYER ===== */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(circle at 50% 60%, rgba(255,180,100,0.25), transparent 40%),
            radial-gradient(circle at 60% 40%, rgba(0,180,255,0.25), transparent 45%),
            radial-gradient(circle at 40% 70%, rgba(255,120,120,0.2), transparent 50%)
          `,
          filter: "blur(80px)",
          zIndex: 0,
          animation: "moveGradient 12s ease-in-out infinite alternate",
        }}
      />

      {/* ===== TRUST TEXT ===== */}
      <p
        style={{
          fontSize: "16px",
          color: "#666",
          marginBottom: "40px",
          position: "relative",
          zIndex: 1,
        }}
      >
        Trusted by the world's fastest-growing companies.
      </p>

      {/* ===== LOGO SCROLLER ===== */}
      <div
        style={{
          overflow: "hidden",
          marginBottom: "120px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          ref={marqueeRef}
          style={{
            display: "flex",
            gap: "100px",
            width: "max-content",
          }}
        >
          {[...Array(2)].map((_, i) => (
            <div key={i} style={{ display: "flex", gap: "100px" }}>
              <img src="/core.png" style={logo} />
              <img src="/encord.png" style={logo} />
              <img src="/king.png" style={logo} />
              <img src="/logo.png" style={logo} />
            </div>
          ))}
        </div>
      </div>

      {/* ===== MAIN HEADING ===== */}
      <h1
        style={{
          fontSize: "72px",
          fontWeight: 600,
          color: "#1a1a1a",
          position: "relative",
          zIndex: 1,
        }}
      >
        Better videos. Better results.
      </h1>

      {/* ===== ANIMATION ===== */}
      <style>
        {`
          @keyframes moveGradient {
            0% {
              transform: translateY(0px) scale(1);
            }
            100% {
              transform: translateY(-40px) scale(1.1);
            }
          }
        `}
      </style>
    </section>
  );
};

const logo: React.CSSProperties = {
  height: "40px",
  opacity: 0.7,
  filter: "grayscale(100%)",
};

export default Trusted;