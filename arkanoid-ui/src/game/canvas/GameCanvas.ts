import React from 'react'
import { useEffect, useRef } from "react";
import { Time } from "../core/Time";
import { Input } from "../core/Input";
import { createWorld } from "../arkanoid/systems/spawn";
import { stepPhysics } from "../arkanoid/systems/physics";
import { updateWorld } from "../arkanoid/systems/update";
import { draw } from "../arkanoid/renderer/draw";

const DPR = Math.min(window.devicePixelRatio ?? 1, 2);

export default function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cvs = canvasRef.current!;
    const ctx = cvs.getContext("2d")!;
    const time = new Time();
    const input = new Input(window);
    const world = createWorld();

    // логический размер мира и физический пиксельный размер холста
    cvs.width  = world.width  * DPR;
    cvs.height = world.height * DPR;
    cvs.style.width  = `${world.width}px`;
    cvs.style.height = `${world.height}px`;
    ctx.scale(DPR, DPR);

    let raf = 0;
    const loop = (ts: number) => {
      time.step(ts);

      if (input.consumePause()) world.state.paused = !world.state.paused;

      updateWorld(world, time.dt, input);
      stepPhysics(world, time.dt);
      draw(ctx, world);

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return React.createElement("canvas", { ref: canvasRef });
//   return (
//     <canvas
//       ref={canvasRef}
//       tabIndex={0}
//       style={{ outline: "none", background: "#000", borderRadius: 12, display: "block", margin: "0 auto" }}
//     />
//   );
}
