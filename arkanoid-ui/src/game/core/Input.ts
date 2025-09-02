// src/game/core/Input.ts
export type InputTarget = Window | Document | HTMLElement;

function addKeyListener(
  target: InputTarget,
  type: "keydown" | "keyup",
  handler: (e: KeyboardEvent) => void,
  opts?: AddEventListenerOptions
) {
  // Приведение к EventListener нужно из-за union-типа target
  target.addEventListener(type, handler as EventListener, opts);
  return () => target.removeEventListener(type, handler as EventListener, opts);
}

export class Input {
  left = false;
  right = false;
  private _pausePressed = false;

  private target: InputTarget;
  private removeKeyDown?: () => void;
  private removeKeyUp?: () => void;

  constructor(target: InputTarget = window) {
    this.target = target;

    // биндим методы, чтобы можно было корректно удалить слушатели
    this.onKeyDown = this.onKeyDown.bind(this);
    this.onKeyUp = this.onKeyUp.bind(this);

    // passive:false — чтобы мы могли preventDefault() для стрелок
    this.removeKeyDown = addKeyListener(this.target, "keydown", this.onKeyDown, { passive: false });
    this.removeKeyUp = addKeyListener(this.target, "keyup", this.onKeyUp, { passive: true });
  }

  // Отдаёт и сбрасывает «событие паузы»
  consumePause(): boolean {
    const was = this._pausePressed;
    this._pausePressed = false;
    return was;
  }

  destroy(): void {
    this.removeKeyDown?.();
    this.removeKeyUp?.();
  }

  // === private ===
  private onKeyDown(e: KeyboardEvent): void {
    const key = e.key; // корректный тип!

    // Блокируем скролл страницы стрелками во время игры
    if (key === "ArrowLeft" || key === "ArrowRight" || key === " ") {
      e.preventDefault();
    }

    if (key === "ArrowLeft" || key === "a" || key === "A") this.left = true;
    if (key === "ArrowRight" || key === "d" || key === "D") this.right = true;

    // Пауза: P или Пробел
    if (key === "p" || key === "P" || key === " ") this._pausePressed = true;
  }

  private onKeyUp(e: KeyboardEvent): void {
    const key = e.key;

    if (key === "ArrowLeft" || key === "a" || key === "A") this.left = false;
    if (key === "ArrowRight" || key === "d" || key === "D") this.right = false;
  }
}


// export class Input {
//   left = false; right = false; pausePressed = false;

//   constructor(target: HTMLElement | Window = window) {
//     target.addEventListener("keydown",  (e: KeyboardEvent)  => {
//       if (e.key === "ArrowLeft" || e.key === "a") this.left = true;
//       if (e.key === "ArrowRight" || e.key === "d") this.right = true;
//       if (e.key.toLowerCase() === "p" || e.key === " ") this.pausePressed = true;
//     });
//     target.addEventListener("keyup", e => {
//       if (e.key === "ArrowLeft" || e.key === "a") this.left = false;
//       if (e.key === "ArrowRight" || e.key === "d") this.right = false;
//     });
//   }

//   consumePause(): boolean {
//     const p = this.pausePressed;
//     this.pausePressed = false;
//     return p;
//   }
// }
