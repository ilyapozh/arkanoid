import { BALL, LEVELS, PADDLE, WORLD } from "../constants";
import type { World, Brick, Level } from '../types';

export function createWorld(): World {
  const level = LEVELS[0];
  return {
    width: WORLD.width,
    height: WORLD.height,
    paddle: {
      pos: { x: (WORLD.width - PADDLE.width)/2, y: WORLD.height - 40 },
      width: PADDLE.width, height: PADDLE.height, speed: PADDLE.speed
    },
    balls: [{
      id: "ball-1",
      pos: { x: WORLD.width/2, y: WORLD.height/2 },
      vel: { x: BALL.speed * 0.7, y: BALL.speed * -0.7 },
      radius: BALL.radius, alive: true
    }],
    bricks: bricksFromLevel(level),
    powerUps: [],
    state: { score: 0, lives: 3, levelIndex: 0, paused: false, over: false }
  };
}

function bricksFromLevel(level: Level): Brick[] {
  const padX = 20, padY = 60;
  const arr: Brick[] = [];
  for (let r=0; r<level.rows; r++) {
    for (let c=0; c<level.cols; c++) {
      const hp = level.layout[r]?.[c] ?? 0;
      if (!hp) continue;
      arr.push({
        id: `b-${r}-${c}`,
        pos: {
          x: padX + c * level.brickSize.w,
          y: padY + r * level.brickSize.h
        },
        width: level.brickSize.w - 2,
        height: level.brickSize.h - 2,
        hp, alive: true
      });
    }
  }
  return arr;
}
