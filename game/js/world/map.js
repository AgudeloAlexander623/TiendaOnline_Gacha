import { Enemy } from '../entities/enemy.js';
import { Boss } from '../entities/boss.js';
import { Altar } from './altar.js';

export const ROOMS = [
  { id: 0, title: 'UMBRAL DE NECRO-CITY', hasAltar: true, exit: true },
  { id: 1, title: 'SALA 2: PRÓLOGO (DESARMADOS)', hasAltar: false, exit: true },
  { id: 2, title: 'SALA 3: ARCONTE DE CENIZA', hasAltar: false, exit: false }
];

export function createRoomEntities(roomIndex, groundY) {
  if (roomIndex === 0) {
    return { altar: new Altar(220, groundY), enemies: [] };
  }
  if (roomIndex === 1) {
    return {
      altar: null,
      enemies: [
        new Enemy({ id: 'h1', name: 'Penitente Desarmado', x: 460, y: groundY - 28, unarmed: true }),
        new Enemy({ id: 'h2', name: 'Penitente Desarmado', x: 690, y: groundY - 28, unarmed: true })
      ]
    };
  }
  return {
    altar: null,
    enemies: [new Boss({ x: 660, y: groundY - 60 })]
  };
}

export function drawRoomBackground(ctx, width, height, groundY, roomIndex, profileNames) {
  ctx.fillStyle = '#09070e';
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#151021';
  for (let i = 0; i < 12; i++) {
    const h = 110 + ((i * 53) % 160);
    ctx.fillRect(i * 85, groundY - h, 62, h);
    ctx.fillStyle = i % 3 === 0 ? '#ff2e6355' : '#2ec4b633';
    ctx.fillRect(i * 85 + 26, groundY - h + 18, 8, 40);
    ctx.fillStyle = '#151021';
  }

  ctx.fillStyle = '#241c2e';
  ctx.fillRect(0, groundY, width, height - groundY);
  ctx.fillStyle = '#e5b84b';
  ctx.fillRect(0, groundY, width, 3);

  ctx.fillStyle = '#cbbdd9';
  ctx.font = '13px monospace';
  if (roomIndex === 0) {
    ctx.fillText(`Mover: ${profileNames.left}/${profileNames.right} | Saltar: ${profileNames.jump} | Dash: ${profileNames.dash} | Altar: ${profileNames.interact}`, 32, 40);
  } else if (roomIndex === 1) {
    ctx.fillText(`Prólogo (Desarmados): Atacar ${profileNames.attack} | Parry/Bloqueo ${profileNames.parry} | Curar ${profileNames.heal}`, 32, 40);
  } else {
    ctx.fillText(`¡PARRY en el destello rojo! (${profileNames.parry}) — El Arconte mata en 1-2 golpes`, 32, 40);
  }

  if (ROOMS[roomIndex].exit) {
    ctx.fillStyle = '#2ec4b6';
    ctx.fillRect(width - 18, groundY - 70, 8, 70);
  }
}