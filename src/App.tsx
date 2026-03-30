import Home from "./pages/Home";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",

        /* 🔥 BIG GRADIENT CANVAS */
        background:
          "linear-gradient(270deg, #f6a55f, #f8c1c1, #9ed8e6, #84fab0, #fbc2eb)",

        backgroundSize: "400% 400%",

        /* 🔥 SMOOTH ANIMATION */
        animation: "gradientFlow 12s ease infinite",
      }}
    >
      {/* KEYFRAMES INSIDE JSX */}
      <style>
        {`
          @keyframes gradientFlow {
            0% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
            100% {
              background-position: 0% 50%;
            }
          }
        `}
      </style>

      <Home />
    </div>
  );
}

export default App;