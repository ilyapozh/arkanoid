export type Vec2 = { x: number; y: number };

export type Ball = {
  id: string;
  pos: Vec2;
  vel: Vec2;        // px/s
  radius: number;
  alive: boolean;
};

export type Paddle = {
  pos: Vec2;        // верхний-левый угол
  width: number;
  height: number;
  speed: number;    // px/s
};

export type Brick = {
  id: string;
  pos: Vec2;        // верхний-левый
  width: number;
  height: number;
  hp: number;       // 1..N, для «крепких» кирпичей
  alive: boolean;
  color?: string;
};

export type PowerUpType = "expand" | "shrink" | "multiBall" | "slow" | "laser";
export type PowerUp = {
  id: string;
  kind: PowerUpType;
  pos: Vec2;
  vel: Vec2;
  width: number;
  height: number;
  active: boolean;
};

export type Level = {
  rows: number;
  cols: number;
  brickSize: { w: number; h: number };
  layout: number[][]; // 0=пусто, >0=hp
};

export type GameState = {
  score: number;
  lives: number;
  levelIndex: number;
  paused: boolean;
  over: boolean;
};

export type World = {
  width: number;    // логическая ширина мира (напр. 800)
  height: number;   // логическая высота (напр. 600)
  paddle: Paddle;
  balls: Ball[];
  bricks: Brick[];
  powerUps: PowerUp[];
  state: GameState;
};
