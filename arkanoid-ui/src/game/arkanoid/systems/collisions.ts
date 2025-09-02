import type{ Ball, Paddle, World } from "../types";

export function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

// AABB vs circle (мяч vs кирпич/ракетка)
export function circleAABB(ball: Ball, rect: {pos:{x:number;y:number},width:number,height:number}) {
  const cx = clamp(ball.pos.x, rect.pos.x, rect.pos.x + rect.width);
  const cy = clamp(ball.pos.y, rect.pos.y, rect.pos.y + rect.height);
  const dx = ball.pos.x - cx;
  const dy = ball.pos.y - cy;
  return (dx*dx + dy*dy) <= (ball.radius*ball.radius);
}

export function handleWorldBounds(w: World, b: Ball) {
  // отскок от стен
  if (b.pos.x - b.radius <= 0 && b.vel.x < 0) b.vel.x *= -1;
  if (b.pos.x + b.radius >= w.width && b.vel.x > 0) b.vel.x *= -1;
  if (b.pos.y - b.radius <= 0 && b.vel.y < 0) b.vel.y *= -1;

  // выход вниз — потеря жизни
  if (b.pos.y - b.radius > w.height) {
    b.alive = false;
    w.state.lives -= 1;
    if (w.state.lives < 0) w.state.over = true;
  }
}

export function reflectFromPaddle(b: Ball, p: Paddle) {
  // точка попадания задаёт угол
  const hit = (b.pos.x - (p.pos.x + p.width/2)) / (p.width/2);
  const speed = Math.hypot(b.vel.x, b.vel.y);
  const angle = (Math.PI/2) * (0.8*hit); // -~72° .. +~72°
  b.vel.x = speed * Math.sin(angle);
  b.vel.y = -Math.abs(speed * Math.cos(angle));
}
