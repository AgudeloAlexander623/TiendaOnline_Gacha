import { SPRITES, drawPixelMatrix } from '../sprites.js';

export class Enemy {
  constructor({ id, name, x, y, hp = 30, dmg = 0, unarmed = true, shardReward = 35, drop = 'Resto de Penitente' }) {
    this.id = id;
    this.name = name;
    this.x = x;
    this.y = y;
    this.w = 32;
    this.h = 28;
    this.hp = hp;
    this.maxHp = hp;
    this.dmg = dmg;
    this.unarmed = unarmed;
    this.shardReward = shardReward;
    this.drop = drop;
    this.hurtFlash = 0;
    this.dead = false;
  }

  update(dt, player) {
    if (this.dead) return;
    if (this.hurtFlash > 0) this.hurtFlash -= dt;

    if (this.unarmed) {
      const dir = player.x < this.x ? -1 : 1;
      this.x += dir * 38 * dt;
    }
  }

  draw(ctx, player) {
    if (this.dead) return;
    drawPixelMatrix(ctx, SPRITES.hollow, this.x, this.y, 3, player.x < this.x, this.hurtFlash > 0);
    ctx.fillStyle = '#1b1424';
    ctx.fillRect(this.x, this.y - 10, this.w, 5);
    ctx.fillStyle = '#c92a42';
    ctx.fillRect(this.x, this.y - 10, this.w * Math.max(0, this.hp / this.maxHp), 5);
  }
}