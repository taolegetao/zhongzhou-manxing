import { PLAYER } from '../config.js?v=1.3.2';

/**
 * 人物移动与四方向动画状态。
 * 移动向量可以是对角线，但朝向始终落在四个方向之一，方便替换 4 行序列帧。
 */
export class Player {
  constructor(config = PLAYER) {
    this.config = config;
    this.sprite = config.sprite;
    this.reset();
  }

  reset() {
    this.x = this.config.start.x;
    this.y = this.config.start.y;
    this.facing = 'down';
    this.moving = false;
    this.animationClock = 0;
    this.frame = 0;
  }

  /**
   * @param {number} dt 秒
   * @param {{ x: number, y: number }} input 已归一化/限幅的方向向量
   * @param {{ move: (x:number, y:number, dx:number, dy:number) => {x:number, y:number} } | null} collision
   */
  update(dt, input, collision = null) {
    const magnitude = Math.min(1, Math.hypot(input.x, input.y));

    if (magnitude < 0.08) {
      this.moving = false;
      this.frame = 0;
      this.animationClock = 0;
      return;
    }

    const vx = input.x / Math.max(1, Math.hypot(input.x, input.y));
    const vy = input.y / Math.max(1, Math.hypot(input.x, input.y));

    this.faceTowards(vx, vy);

    const speed = this.config.speed * magnitude;
    const stepX = vx * speed * dt;
    const stepY = vy * speed * dt;
    const previousX = this.x;
    const previousY = this.y;

    if (collision) {
      const next = collision.move(this.x, this.y, stepX, stepY);
      this.x = next.x;
      this.y = next.y;
    } else {
      this.x = clamp(this.x + stepX, this.config.bounds.minX, this.config.bounds.maxX);
      this.y = clamp(this.y + stepY, this.config.bounds.minY, this.config.bounds.maxY);
    }

    // 撞墙时不要继续播放“原地踏步”，停住更自然。
    if (Math.hypot(this.x - previousX, this.y - previousY) < 0.01) {
      this.moving = false;
      this.frame = 0;
      this.animationClock = 0;
      return;
    }

    this.moving = true;
    // 走慢时脚步声也慢一些，视觉上更自然。
    this.animationClock += dt * (0.72 + magnitude * 0.28);
    const order = this.sprite.frameOrder;
    const index = Math.floor(this.animationClock / this.sprite.frameDuration) % order.length;
    this.frame = order[index];
  }

  faceTowards(vx, vy) {
    if (Math.abs(vx) > Math.abs(vy) + 0.05) {
      this.facing = vx > 0 ? 'right' : 'left';
    } else if (Math.abs(vy) > 0.05) {
      this.facing = vy > 0 ? 'down' : 'up';
    }
  }

  stop() {
    this.moving = false;
    this.frame = 0;
    this.animationClock = 0;
  }
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
