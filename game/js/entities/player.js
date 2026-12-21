import { CLASSES, computeWeaponDamage } from '../data.js';
import { SPRITES, drawPixelMatrix } from '../sprites.js';

export class Player {
  constructor(groundY) {
    this.groundY = groundY;
    this.w = 36;
    this.h = 40;
    this.classId = 'penitent';
    this.level = 1;
    this.flasks = 3;
    this.stats = { ...CLASSES.penitent.stats };
    this.weapon = { ...CLASSES.penitent.weapon };
    this.reset(120, groundY - this.h, true);
  }

  applyClass(classId) {
    const cls = CLASSES[classId] || CLASSES.penitent;
    this.classId = cls.id;
    this.stats = { ...cls.stats };
    this.weapon = { ...cls.weapon };
    this.maxHp = 60 + this.stats.VIT * 6;
    this.maxNrg = 60 + this.stats.NRG * 5;
    this.hp = this.maxHp;
    this.nrg = this.maxNrg;
    this.flasks = 3;
    return [...cls.items];
  }

  reset(x, y, fullRestore = true) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    this.grounded = true;
    this.state = 'IDLE';
    this.stateTimer = 0;
    this.attackCooldown = 0;
    this.dashCooldown = 0;
    this.guardWindow = 0;
    this.guardCooldown = 0;
    this.parryWindow = 0;
    this.invulnTimer = 0;
    this.hurtFlash = 0;
    this.hasHitThisSwing = false;

    if (!this.maxHp) {
        this.maxHp = 60 + this.stats.VIT * 6;
        this.maxNrg = 60 + this.stats.NRG * 5;
        }
        if (fullRestore) {
        this.hp = this.maxHp;
        this.nrg = this.maxNrg;
        this.flasks = 3;
        }
    }

    getDamage() {
        return computeWeaponDamage(this.stats, this.weapon, this.level);
    }

    getAttackHitbox() {
        const reach = this.weapon.type === 'magic' ? 95 : 58;
        if (this.attackDir === 'up') {
            const upReach = this.weapon.type === 'magic' ? 88 : 54;
            return {
            x: this.x - 10,
            y: this.y - upReach,
            w: this.w + 20,
            h: upReach
      };
    }
        const x = this.facing === 1 ? this.x + this.w : this.x - reach;
        return { x, y: this.y + 8, w: reach, h: 18 };
    }

  update(dt, input, onHeal, onInteract) {
    if (this.state !== 'ATTACK' && this.state !== 'DASH') {
      this.nrg = Math.min(this.maxNrg, this.nrg + 24 * dt);
    }

    if (this.guardCooldown > 0) this.guardCooldown -= dt;
    if (this.guardWindow > 0) this.guardWindow -= dt;
    if (this.parryWindow > 0) this.parryWindow -= dt;
    if (this.attackCooldown > 0) this.attackCooldown -= dt;
    if (this.dashCooldown > 0) this.dashCooldown -= dt;
    if (this.invulnTimer > 0) this.invulnTimer -= dt;
    if (this.hurtFlash > 0) this.hurtFlash -= dt;

    if (this.state === 'ATTACK' || this.state === 'DASH') {
      this.stateTimer -= dt;
      if (this.stateTimer <= 0) this.state = 'IDLE';
      return;
    }

    let move = 0;
    if (input.isDown('left')) { move -= 1; this.facing = -1; }
    if (input.isDown('right')) { move += 1; this.facing = 1; }
    this.vx = move * 230;
    this.state = this.guardWindow > 0 ? 'GUARD' : (move !== 0 ? 'RUN' : 'IDLE');

    if (input.wasPressed('jump') && this.grounded) {
      this.vy = -560;
    }

    if (input.wasPressed('dash') && this.dashCooldown <= 0 && this.nrg >= 20) {
      this.nrg -= 20;
      this.state = 'DASH';
      this.stateTimer = 0.18;
      this.dashCooldown = 0.55;
      this.invulnTimer = 0.22;
      this.vx = this.facing * 520;
      return;
    }

    if (input.wasPressed('parry') && this.guardCooldown <= 0) {
      this.state = 'GUARD';
      this.guardWindow = 0.55;
      this.parryWindow = 0.22;
      this.guardCooldown = 1.25;
    }

    if (input.wasPressed('attack') && this.attackCooldown <= 0 && this.nrg >= 16) {
      this.nrg -= 16;
      this.state = 'ATTACK';
      this.stateTimer = 0.24;
      this.attackCooldown = 0.36;
      this.hasHitThisSwing = false;
      return;
    }

    if (input.wasPressed('heal') && this.flasks > 0 && this.hp < this.maxHp) {
      this.flasks -= 1;
      this.hp = Math.min(this.maxHp, this.hp + Math.round(this.maxHp * 0.45));
      if (onHeal) onHeal();
    }

    if (input.wasPressed('interact') && onInteract) {
      onInteract();
    }
  }

  draw(ctx) {
    drawPixelMatrix(ctx, SPRITES.player, this.x, this.y, 3, this.facing === -1, this.hurtFlash > 0);

    if (this.guardWindow > 0) {
      ctx.strokeStyle = this.parryWindow > 0 ? '#e5b84b' : '#2ec4b6';
      ctx.lineWidth = 2;
      ctx.strokeRect(this.x - 6, this.y - 4, this.w + 12, this.h + 8);
    }

    if (this.state === 'ATTACK') {
      const hb = this.getAttackHitbox();
      ctx.fillStyle =
        this.weapon.type === 'magic' ? '#9b5de5aa' :
        this.weapon.type === 'tech' ? '#2ec4b6aa' : '#ff2e63aa';
      ctx.fillRect(hb.x, hb.y, hb.w, hb.h);
    }
  }
}