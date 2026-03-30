const Speed = () => {
  return (
    <section
      style={{
        padding: "120px 100px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#fff",
      }}
    >
      {/* LEFT TEXT */}
      <h1
        style={{
          fontSize: "48px",
          fontWeight: 500,
          color: "#222",
        }}
      >
        Video at the speed of culture.
      </h1>

      {/* RIGHT BUTTON */}
      <button
        style={{
          background: "#111",
          color: "#fff",
          padding: "14px 28px",
          borderRadius: "999px",
          border: "none",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Get Captions →
      </button>
    </section>
  );
};

export default Speed;