export class Time {
  private last = 0;
  dt = 0;            // прошедшее время между кадрами, сек.
  now = 0;
  step(ts: number) {
    if (!this.last) this.last = ts;
    this.dt = Math.min((ts - this.last) / 1000, 0.033); // clamp ~30 FPS dt
    this.now = ts;
    this.last = ts;
  }
}
