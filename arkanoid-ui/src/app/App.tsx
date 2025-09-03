// App.tsx (фрагмент)
import React, { useState } from "react";
import HUD from "../game/ui/HUD";
import MenuOverlay from "../game/ui/MenuOverlay";
import GameCanvas from "../game/canvas/GameCanvas";

export default function App() {
  // Допустим, эти значения приходят из стора/контекста/сигналов:
  const score = 1230;
  const lives = 2;
  const level = 0;
  const paused = false;
  // const [paused, setPaused] = useState(false)
  const over = false;
  const levelCleared = false;

  const onResume = () => { /* toggle pause */ };
  const onRestart = () => { /* reset world */ };
  const onNextLevel = () => { /* load next level */ };

  return React.createElement(
    "div",
    { style: { minHeight: "100vh", width: "100%", background: "#111", color: "#eee", padding: 24 } },
    React.createElement(MenuOverlay, {
        paused, over, levelCleared, score, lives, level,
        onResume, onRestart, onNextLevel
      }),
      React.createElement(HUD, { score, lives, level }),
    // React.createElement("h1", { style: { textAlign: "center" } }, "Arkanoid (React + TS)"),
    React.createElement(
      "div",
      { style: { display: "grid", placeItems: "center", gap: 16 } },
      React.createElement(GameCanvas, { score, lives, level }),
      
      
    )
  );
}


// import GameCanvas from "../game/canvas/GameCanvas";
// import HUD from "../game/ui/HUD";
// // import MenuOverlay from "../game/ui/MenuOverlay";

// export default function App() {
//   return (
//     <div style={{ minHeight: "100vh", background: "#111", color: "#eee", padding: 24 }}>
//       <h1 style={{ textAlign: "center" }}>Arkanoid (React + TS)</h1>
//       <div style={{ display: "grid", placeItems: "center", gap: 16 }}>
//         <GameCanvas />
//         <HUD />
//       </div>
//       {/* <MenuOverlay /> */}
//     </div>
//   );
// }
