import { Input } from './core/Input.js';
import { applyPhysics, overlapsAABB } from './core/physics.js';
import { Camera } from './core/camera.js';
import { Player } from './entities/player.js';
import { ROOMS, createRoomEntities, drawRoomBackground } from './world/map.js';
import { HUD } from './ui/HUD.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

const GROUND_Y = 390;

const input = new Input();
const camera = new Camera();
const player = new Player(GROUND_Y);

let gameStarted = false;
let inventoryOpen = false;
let hitstopTimer = 0;
let roomIndex = 0;
let shards = 0;
let runItems = [];
let roomState = createRoomEntities(0, GROUND_Y);

const hud = new HUD({
  onSelectClass: (classId) => {
    runItems = player.applyClass(classId);
  },
  onStartGame: (classId) => {
    runItems = player.applyClass(classId);
    roomIndex = 0;
    shards = 0;
    roomState = createRoomEntities(0, GROUND_Y);
    player.reset(120, GROUND_Y - player.h, true);
    gameStarted = true;
    hud.showBanner(ROOMS[0].title, 1400);
  },
  onChangeProfile: (key) => input.setProfile(key)
});

function respawnAtStart(reason = 'HAS CAÍDO') {
  shards = 0;
  runItems = [];
  roomIndex = 0;
  roomState = createRoomEntities(0, GROUND_Y);
  player.reset(120, GROUND_Y - player.h, true);
  inventoryOpen = false;
  hud.toggleInventory(false, player, shards, runItems);
  hud.showBanner(`${reason} — FRAGMENTOS PERDIDOS`, 2000);
}

function onInteract() {
  if (roomState.altar && roomState.altar.nearPlayer(player)) {
    player.hp = player.maxHp;
    player.nrg = player.maxNrg;
    player.flasks = 3;
    hud.showBanner('ALTAR SINCRONIZADO', 1200);
  }
}

function onBossAttackLand(boss) {
  if (player.invulnTimer > 0) return;

  if (player.parryWindow > 0) {
    hitstopTimer = 0.14;
    camera.shake(0.22, 8);
    boss.hp -= Math.round(player.getDamage() * 1.6);
    boss.hurtFlash = 0.25;
    hud.showBanner('¡PARRY PERFECTO!', 1000);
    return;
  }

  player.hp -= player.guardWindow > 0 ? Math.round(boss.dmg * 0.45) : boss.dmg;
  camera.shake(0.22, 7);

  if (player.hp <= 0) {
    respawnAtStart('EJECUTADO POR EL ARCONTE');
  }
}

function update(dt) {
  if (!gameStarted) return;

  if (hitstopTimer > 0) {
    hitstopTimer -= dt;
    input.clearFrame();
    return;
  }

  camera.update(dt);

  if (input.wasPressed('inventory')) {
    inventoryOpen = !inventoryOpen;
    hud.toggleInventory(inventoryOpen, player, shards, runItems);
  }

  if (!inventoryOpen) {
    player.update(dt, input, () => hud.showBanner('CÁLIZ CONSUMIDO', 900), onInteract);
    applyPhysics(player, dt, GROUND_Y, canvas.width);

    if (player.state === 'ATTACK' && !player.hasHitThisSwing && player.stateTimer < 0.16) {
      const hb = player.getAttackHitbox();
      const dmg = player.getDamage();
      for (const enemy of roomState.enemies) {
        if (!enemy.dead && overlapsAABB(hb, enemy)) {
          enemy.hp -= dmg;
          enemy.hurtFlash = 0.12;
          player.hasHitThisSwing = true;
          hitstopTimer = 0.055;
          camera.shake(0.12, 5);
          if (enemy.hp <= 0) {
            enemy.dead = true;
            shards += enemy.shardReward;
            runItems.push(enemy.drop);
            if (enemy.id === 'boss') hud.showBanner('ARCONTE DERROTADO — FIN DEL PROTOTIPO', 3500);
          }
          break;
        }
      }
    }

    for (const enemy of roomState.enemies) {
      if (enemy.id === 'boss') {
        enemy.update(dt, player, onBossAttackLand);
      } else {
        enemy.update(dt, player);
      }
    }

    if (ROOMS[roomIndex].exit && player.x > canvas.width - 50) {
      roomIndex += 1;
      roomState = createRoomEntities(roomIndex, GROUND_Y);
      player.x = 60;
      hud.showBanner(ROOMS[roomIndex].title, 1600);
    }
  }

  input.clearFrame();
  hud.sync(player, shards, roomIndex);
}

function draw() {
  camera.apply(ctx);
  drawRoomBackground(ctx, canvas.width, canvas.height, GROUND_Y, roomIndex, input.getProfile().names);
  if (roomState.altar) roomState.altar.draw(ctx);
  for (const enemy of roomState.enemies) enemy.draw(ctx, player);
  player.draw(ctx);
  camera.restore(ctx);
}

let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);