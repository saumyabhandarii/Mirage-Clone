import { useState } from "react";

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  return (
    <nav style={{ display: "flex", justifyContent: "center", padding: "20px" }}>
      <div
        style={{
          width: "95%",
          maxWidth: "1200px",
          padding: "14px 25px",
          borderRadius: "50px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",

          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(25px)",
          border: "1px solid rgba(255,255,255,0.25)",
        }}
      >
        {/* ✅ UPDATED LOGO */}
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <img
            src="/logo.png"
            alt="Mirage Logo"
            style={{
              width: "32px",
              height: "32px",
              objectFit: "contain",
            }}
          />
          <span style={{ fontWeight: 600, fontSize: "16px" }}>
            Mirage
          </span>
        </div>

        {/* LINKS */}
        <div style={{ display: "flex", gap: "30px", position: "relative" }}>
          
          <div
            onMouseEnter={() => setActiveMenu("products")}
            onMouseLeave={() => setActiveMenu(null)}
            style={{ cursor: "pointer" }}
          >
            Products ▾

            {activeMenu === "products" && (
              <div
                style={{
                  position: "absolute",
                  top: "40px",
                  left: "-50px",
                  background: "white",
                  padding: "20px",
                  borderRadius: "20px",
                  display: "flex",
                  gap: "40px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  zIndex: 10,
                }}
              >
                <div>
                  <h4 style={{ marginBottom: "10px" }}>Captions</h4>
                  <p style={{ fontSize: "14px", color: "#666" }}>
                    Generate and edit videos with AI.
                  </p>

                  <div style={{ marginTop: "10px", fontSize: "14px" }}>
                    <p>Enterprise</p>
                    <p>Get started</p>
                    <p>Book demo</p>
                  </div>
                </div>

                <div>
                  <h4 style={{ marginBottom: "10px" }}>API</h4>
                  <p style={{ fontSize: "14px", color: "#666" }}>
                    Build using the Mirage platform.
                  </p>

                  <div style={{ marginTop: "10px", fontSize: "14px" }}>
                    <p>Docs</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div>Research</div>

          <div
            onMouseEnter={() => setActiveMenu("resources")}
            onMouseLeave={() => setActiveMenu(null)}
            style={{ cursor: "pointer" }}
          >
            Resources ▾

            {activeMenu === "resources" && (
              <div
                style={{
                  position: "absolute",
                  top: "40px",
                  left: "150px",
                  background: "white",
                  padding: "20px",
                  borderRadius: "20px",
                  display: "flex",
                  gap: "60px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  zIndex: 10,
                }}
              >
                <div>
                  <h4>Learn</h4>
                  <p>Blog</p>
                  <p>Help Center</p>
                  <p>Safety and security</p>
                </div>

                <div>
                  <h4>Company</h4>
                  <p>About us</p>
                  <p>Careers</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* BUTTON */}
        <button
          style={{
            border: "1px solid black",
            padding: "10px 18px",
            borderRadius: "30px",
            background: "transparent",
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          Get Captions
        </button>
      </div>
    </nav>
  );
};

export default Navbar;