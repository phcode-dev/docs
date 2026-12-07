const BRICK_WIDTH = 56;
const BRICK_HEIGHT = 18;
const BRICK_COLUMNS = 10;
const BRICK_ROWS = 5;
const BALL_RADIUS = 6;
const PADDLE_WIDTH = 96;
const PADDLE_Y = 440;

function brickLeft(i) { return 20 + 60 * (i % BRICK_COLUMNS); }
function brickTop(i) { return 60 + 23 * Math.floor(i / BRICK_COLUMNS); }
function clamp(value, low, high) { return Math.max(low, Math.min(high, value)); }

class BrickBreaker {
  constructor() {
    this.steps = 0;
    this.paddleX = 272;
    this.bricksHit = 0;
    this.misses = 0;
    this.bricks = Array(BRICK_ROWS * BRICK_COLUMNS).fill(true);
    this.serve();
  }

  serve() {
    this.x = 320;
    this.y = 365;
    this.vx = 3;
    this.vy = -4;
  }

  step(replay, direction) {
    let motion = direction * 7;
    if (replay) {
      const offset = (Math.floor(this.steps / 90) % 2 === 0 ? -12 : 12);
      const target = clamp(this.x - PADDLE_WIDTH / 2 + offset, 0, 640 - PADDLE_WIDTH);
      motion = clamp(target - this.paddleX, -7, 7);
    }
    this.paddleX = clamp(this.paddleX + motion, 0, 640 - PADDLE_WIDTH);

    const previousY = this.y;
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < BALL_RADIUS || this.x > 640 - BALL_RADIUS) {
      this.x = clamp(this.x, BALL_RADIUS, 640 - BALL_RADIUS);
      this.vx = -this.vx;
    }
    if (this.y < 50) {
      this.y = 50;
      this.vy = -this.vy;
    }
    if (this.vy > 0 && previousY + BALL_RADIUS <= PADDLE_Y && this.y + BALL_RADIUS >= PADDLE_Y
        && this.x + BALL_RADIUS >= this.paddleX && this.x - BALL_RADIUS <= this.paddleX + PADDLE_WIDTH) {
      this.y = PADDLE_Y - BALL_RADIUS;
      this.vy = -Math.abs(this.vy);
    }
    for (let i = 0; i < this.bricks.length; i++) {
      if (!this.bricks[i]) continue;
      const left = brickLeft(i);
      const top = brickTop(i);
      if (this.x + BALL_RADIUS >= left && this.x - BALL_RADIUS <= left + BRICK_WIDTH
          && this.y + BALL_RADIUS >= top && this.y - BALL_RADIUS <= top + BRICK_HEIGHT) {
        this.bricks[i] = false;
        this.bricksHit++;
        this.vy = -this.vy;
        this.y = previousY;
        break;
      }
    }
    if (this.y > 480 + BALL_RADIUS) {
      this.misses++;
      this.serve();
    }
    if (!this.bricks.some(Boolean)) this.bricks.fill(true);
    this.steps++;
  }

  state() {
    const snapshot = {
      steps: this.steps, paddle_x: this.paddleX, ball_x: this.x, ball_y: this.y,
      vx: this.vx, vy: this.vy, bricks_hit: this.bricksHit, misses: this.misses,
      bricks: this.bricks.map(live => live ? '1' : '0').join('')
    };
    return snapshot;
  }
}
