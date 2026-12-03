import { BUILDING_COLLIDERS } from '../data/colliders.js?v=1.4.0';

/**
 * 轻量 2.5D 碰撞世界。
 *
 * 角色用“脚点 + 半径”表示，建筑用 AABB 表示。
 * 移动时分别尝试 X、Y 两个轴，撞墙时可以自然沿墙滑动。
 */
export class CollisionWorld {
  constructor(buildings = BUILDING_COLLIDERS, bounds = null, radius = 9) {
    this.radius = radius;
    this.bounds = bounds;
    this.boxes = [];
    for (const building of buildings) {
      for (const box of building.boxes) {
        this.boxes.push({ ...box, name: building.name });
      }
    }
  }

  isBlocked(x, y) {
    for (const box of this.boxes) {
      const nearestX = clamp(x, box.x, box.x + box.width);
      const nearestY = clamp(y, box.y, box.y + box.height);
      const dx = x - nearestX;
      const dy = y - nearestY;
      if (dx * dx + dy * dy < this.radius * this.radius) return true;
    }
    return false;
  }

  move(x, y, dx, dy) {
    let nextX = x;
    let nextY = y;

    if (dx !== 0 && !this.isBlocked(nextX + dx, nextY)) {
      nextX += dx;
    }
    if (dy !== 0 && !this.isBlocked(nextX, nextY + dy)) {
      nextY += dy;
    }

    if (this.bounds) {
      nextX = clamp(nextX, this.bounds.minX, this.bounds.maxX);
      nextY = clamp(nextY, this.bounds.minY, this.bounds.maxY);
    }

    return { x: nextX, y: nextY };
  }

  /**
   * 处理读档、传送或旧存档位置落在建筑里的情况。
   * 从当前位置向外找最近的可站立点。
   */
  resolvePosition(x, y) {
    if (!this.isBlocked(x, y)) return { x, y };

    for (let radius = 4; radius <= 180; radius += 4) {
      const steps = Math.max(12, Math.ceil(radius / 5));
      for (let index = 0; index < steps; index += 1) {
        const angle = (Math.PI * 2 * index) / steps;
        let candidateX = x + Math.cos(angle) * radius;
        let candidateY = y + Math.sin(angle) * radius;
        if (this.bounds) {
          candidateX = clamp(candidateX, this.bounds.minX, this.bounds.maxX);
          candidateY = clamp(candidateY, this.bounds.minY, this.bounds.maxY);
        }
        if (!this.isBlocked(candidateX, candidateY)) {
          return { x: candidateX, y: candidateY };
        }
      }
    }

    return { x, y };
  }
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
