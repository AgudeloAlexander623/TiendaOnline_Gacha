export const GRAVITY = 1500;

export function applyPhysics(entity, dt, groundY, boundsWidth) {
  entity.x += entity.vx * dt;
  entity.vy += GRAVITY * dt;
  entity.y += entity.vy * dt;

  if (entity.y > groundY - entity.h) {
    entity.y = groundY - entity.h;
    entity.vy = 0;
    entity.grounded = true;
  } else {
    entity.grounded = false;
  }

  entity.x = Math.max(16, Math.min(boundsWidth - entity.w - 16, entity.x));
}

export function overlapsAABB(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}