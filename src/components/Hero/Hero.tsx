const Hero = () => {
  return (
    <section
      style={{
        padding: "80px 100px",
        position: "relative",
      }}
    >
      {/* GLOW EFFECT */}
      <div
        style={{
          position: "absolute",
          width: "600px",
          height: "300px",
          background: "radial-gradient(circle, rgba(255,255,255,0.4), transparent)",
          filter: "blur(100px)",
          top: "250px",
          left: "200px",
          zIndex: 0,
        }}
      />

      {/* TOP */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "60px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "60px",
              fontWeight: 500,
              maxWidth: "750px",
              lineHeight: "1.2",
              marginBottom: "20px",
            }}
          >
            From idea to video, with frontier AI.
          </h1>

          <p
            style={{
              maxWidth: "500px",
              color: "#444",
              fontSize: "16px",
            }}
          >
            At Mirage, we're redefining video creation. Our products empower
            anyone, anywhere, to make quality videos.
          </p>
        </div>

        <button
          style={{
            background: "#111",
            color: "white",
            padding: "16px 32px",
            borderRadius: "30px",
            border: "none",
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          Get Captions →
        </button>
      </div>

      {/* VIDEO CARD */}
      <div
        style={{
          height: "420px",
          borderRadius: "30px",
          overflow: "hidden",
          background:
            "linear-gradient(90deg, #a8e063, #56ccf2, #ff9a9e)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        >
          <source src="/video.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  );
};

export default Hero;