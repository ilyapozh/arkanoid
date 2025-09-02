import type { World } from "../types";

export function draw(ctx: CanvasRenderingContext2D, w: World) {
  // фон
  ctx.clearRect(0,0,w.width,w.height);

  // кирпичи
  for (const br of w.bricks) {
    ctx.fillStyle = br.color ?? "#6cf";
    ctx.fillRect(br.pos.x, br.pos.y, br.width, br.height);
  }

  // ракетка
  ctx.fillStyle = "#fff";
  ctx.fillRect(w.paddle.pos.x, w.paddle.pos.y, w.paddle.width, w.paddle.height);

  // мячи
  for (const b of w.balls) {
    ctx.beginPath();
    ctx.arc(b.pos.x, b.pos.y, b.radius, 0, Math.PI*2);
    ctx.fill();
  }
}
