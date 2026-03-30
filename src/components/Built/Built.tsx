const Built = () => {
  return (
    <section
      style={{
        padding: "120px 100px",
        background: "#fff",
      }}
    >
      {/* TITLE */}
      <h2
        style={{
          fontSize: "42px",
          textAlign: "center",
          marginBottom: "80px",
          fontWeight: 500,
          color: "#222",
        }}
      >
        Built by Mirage
      </h2>

      {/* CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "40px",
        }}
      >
        {/* CARD 1 */}
        <div>
          <div style={cardStyle}>
            <img src="/core.png" style={imgStyle} />
          </div>

          <h3 style={title}>Captions</h3>
          <p style={desc}>
            An all-in-one video editor and generator. Create new footage with AI avatars or digital twins.
          </p>
          <span style={link}>Learn more</span>
        </div>

        {/* CARD 2 */}
        <div>
          <div style={cardStyle}>
            <img src="/encord.png" style={imgStyle} />
          </div>

          <h3 style={title}>Models</h3>
          <p style={desc}>
            Our research team builds and trains audio and video foundation models.
          </p>
          <span style={link}>Learn more</span>
        </div>

        {/* CARD 3 */}
        <div>
          <div style={cardStyle}>
            <img src="/king.png" style={imgStyle} />
          </div>

          <h3 style={title}>API</h3>
          <p style={desc}>
            Mirage APIs power bulk video generation and captioning at scale.
          </p>
          <span style={link}>Learn more</span>
        </div>
      </div>
    </section>
  );
};

const cardStyle: React.CSSProperties = {
  height: "220px",
  borderRadius: "20px",
  background:
    "linear-gradient(135deg, #49d0c8, #6bb6ff, #ff9f9f)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "20px",
};

const imgStyle: React.CSSProperties = {
  width: "80%",
  opacity: 0.9,
};

const title: React.CSSProperties = {
  fontSize: "24px",
  marginBottom: "10px",
};

const desc: React.CSSProperties = {
  fontSize: "15px",
  color: "#555",
  marginBottom: "10px",
};

const link: React.CSSProperties = {
  textDecoration: "underline",
  cursor: "pointer",
};

export default Built;