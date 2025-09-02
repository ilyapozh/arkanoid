import type { World } from "../types";
import { circleAABB, handleWorldBounds, reflectFromPaddle } from "./collisions";

export function stepPhysics(w: World, dt: number) {
  // перемещение
  for (const b of w.balls) {
    if (!b.alive) continue;
    b.pos.x += b.vel.x * dt;
    b.pos.y += b.vel.y * dt;
    handleWorldBounds(w, b);

    // столкновение с ракеткой
    if (circleAABB(b, { pos: w.paddle.pos, width: w.paddle.width, height: w.paddle.height }) && b.vel.y > 0) {
      reflectFromPaddle(b, w.paddle);
    }

    // столкновение с кирпичами
    for (const br of w.bricks) {
      if (!br.alive) continue;
      if (circleAABB(b, br)) {
        // грубое определение направления отражения
        const overlapX = (b.pos.x < br.pos.x) ? br.pos.x - (b.pos.x + b.radius)
                         : (b.pos.x > br.pos.x + br.width) ? (b.pos.x - b.radius) - (br.pos.x + br.width) : 0;
        const overlapY = (b.pos.y < br.pos.y) ? br.pos.y - (b.pos.y + b.radius)
                         : (b.pos.y > br.pos.y + br.height) ? (b.pos.y - b.radius) - (br.pos.y + br.height) : 0;

        if (Math.abs(overlapX) > Math.abs(overlapY)) b.vel.x *= -1; else b.vel.y *= -1;

        br.hp -= 1;
        if (br.hp <= 0) { br.alive = false; w.state.score += 100; }
        break;
      }
    }
  }

  // зачистка умерших
  w.balls = w.balls.filter(b => b.alive);
  w.bricks = w.bricks.filter(b => b.alive);
}
