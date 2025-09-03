import type { Level } from "./types";
export const WORLD = { width: 800, height: 600 };
export const PADDLE = { width: 96, height: 16, speed: 480 };
export const BALL = { radius: 6, speed: 320 };

export const LEVELS: Level[] = [
  {
    rows: 8, cols: 12, brickSize: { w: 56, h: 20 },
    layout: [
      // 8 строк по 12 столбцов (пример)
      [1,1,1,2,2,2,2,2,2,1,1,1],
      [1,1,1,2,2,2,2,2,2,1,1,1],
      // ...
    ]
  },
  // еще уровни…
];
