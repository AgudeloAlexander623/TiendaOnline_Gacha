import { SPRITES, drawPixelMatrix } from '../sprites.js';

export class Boss {
  constructor({ id = 'boss', name = 'ARCONTE DE CENIZA', x = 660, y, hp = 260, dmg = 85 }) {
    this.id = id;
    this.name = name;
    this.x = x;
    this.y = y;
    this.w = 72;
    this.h = 60;
    this.hp = hp;
    this.maxHp = hp;
    this.dmg = dmg;
    this.unarmed = false;
    this.shardReward = 500;
    this.drop = 'Núcleo del Arconte';
    this.aiTimer = 1.2;
    this.attackTelegraph = 0;
    this.hasHit = false;
    this.hurtFlash = 0;
    this.dead = false;
  }

  update(dt, player, onAttackLand) {
    if (this.dead) return;
    if (this.hurtFlash > 0) this.hurtFlash -= dt;

    const dist = Math.abs(player.x - this.x);
    if (dist < 140 && this.attackTelegraph <= 0 && this.aiTimer <= 0) {
      this.attackTelegraph = 0.55;
      this.hasHit = false;
    } else {
      this.aiTimer -= dt;
    }

    if (this.attackTelegraph > 0) {
      this.attackTelegraph -= dt;
      if (this.attackTelegraph <= 0.15 && !this.hasHit && dist < 130) {
        this.hasHit = true;
        this.aiTimer = 1.6;
        if (onAttackLand) onAttackLand(this);
      }
    }
  }

  draw(ctx, player) {
    if (this.dead) return;
    drawPixelMatrix(ctx, SPRITES.boss, this.x, this.y, 4, player.x < this.x, this.hurtFlash > 0);

    if (this.attackTelegraph > 0) {
      ctx.fillStyle = '#ff2e63';
      ctx.fillRect(this.x + this.w / 2 - 6, this.y - 18, 12, 12);
    }

    ctx.fillStyle = '#1b1424';
    ctx.fillRect(this.x, this.y - 12, this.w, 6);
    ctx.fillStyle = '#c92a42';
    ctx.fillRect(this.x, this.y - 12, this.w * Math.max(0, this.hp / this.maxHp), 6);
  }
}