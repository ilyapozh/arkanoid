import type { World } from "../types";

export function updateWorld(w: World, dt: number, input: {left:boolean;right:boolean}) {
  if (w.state.over || w.state.paused) return;

  const dir = (input.left ? -1 : 0) + (input.right ? 1 : 0);
  w.paddle.pos.x += dir * w.paddle.speed * dt;
  // не выезжать за экран
  if (w.paddle.pos.x < 0) w.paddle.pos.x = 0;
  if (w.paddle.pos.x + w.paddle.width > w.width) w.paddle.pos.x = w.width - w.paddle.width;

  // победа — если нет кирпичей
  if (w.bricks.length === 0) {
    w.state.levelIndex += 1;
    w.state.paused = true; // показать оверлей «Level cleared»
  }
}
