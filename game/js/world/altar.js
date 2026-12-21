export class Altar {
  constructor(x, groundY) {
    this.x = x;
    this.y = groundY - 48;
    this.w = 24;
    this.h = 48;
  }

  nearPlayer(player) {
    return Math.abs((player.x + player.w / 2) - (this.x + this.w / 2)) < 58;
  }

  draw(ctx) {
    ctx.fillStyle = '#3a3547';
    ctx.fillRect(this.x, this.y, this.w, this.h);
    ctx.fillStyle = '#ff2e63';
    ctx.fillRect(this.x + 8, this.y - 10, 8, 10);
  }
}