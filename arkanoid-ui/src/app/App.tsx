import GameCanvas from "../game/canvas/GameCanvas";
// import HUD from "../game/ui/HUD";
// import MenuOverlay from "../game/ui/MenuOverlay";

export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#111", color: "#eee", padding: 24 }}>
      <h1 style={{ textAlign: "center" }}>Arkanoid (React + TS)</h1>
      <div style={{ display: "grid", placeItems: "center", gap: 16 }}>
        <GameCanvas />
        {/* <HUD /> */}
      </div>
      {/* <MenuOverlay /> */}
    </div>
  );
}
