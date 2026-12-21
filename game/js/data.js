export const CLASSES = {
  penitent: {
    id: 'penitent',
    name: 'Cyber-Penitente',
    desc: 'Equilibrado: espada ritual con circuitos, buen parry.',
    stats: { VIT: 14, NRG: 12, STR: 13, AGI: 10, TEC: 9, SYN: 8 },
    weapon: { name: 'Hoja Reliquia +1', type: 'blade', baseDmg: 18, scaling: { STR: 0.75, AGI: 0.35 } },
    items: ['Cáliz de Ceniza', 'Cable Aislante']
  },
  inquisitor: {
    id: 'inquisitor',
    name: 'Tec-Inquisidor',
    desc: 'Especialista en balística y armas tecnológicas.',
    stats: { VIT: 12, NRG: 11, STR: 9, AGI: 10, TEC: 15, SYN: 9 },
    weapon: { name: 'Cañón de Pulso +1', type: 'tech', baseDmg: 20, scaling: { TEC: 1.05, AGI: 0.2 } },
    items: ['Cartucho Perforante', 'Filtro Óptico']
  },
  heretic: {
    id: 'heretic',
    name: 'Neo-Hereje',
    desc: 'Magia de código y reliquias de alto daño arcano.',
    stats: { VIT: 10, NRG: 13, STR: 7, AGI: 10, TEC: 8, SYN: 16 },
    weapon: { name: 'Grimorio HEX +1', type: 'magic', baseDmg: 21, scaling: { SYN: 1.15 } },
    items: ['Fragmento Corrupto', 'Núcleo de Éter']
  },
  vagabond: {
    id: 'vagabond',
    name: 'Chatarra-Errante',
    desc: 'Alta energía y agilidad para dash y combos rápidos.',
    stats: { VIT: 11, NRG: 15, STR: 11, AGI: 15, TEC: 10, SYN: 8 },
    weapon: { name: 'Cuchilla de Chatarra +1', type: 'blade', baseDmg: 16, scaling: { AGI: 0.85, STR: 0.45 } },
    items: ['Resorte Reforzado', 'Grasa Táctica']
  }
};

export const CONTROL_PROFILES = {
ctrl1: {
    label: 'Control-1',
    left: 'KeyA',
    right: 'KeyD',
    up: 'KeyW',
    jump: 'KeyK',
    attack: 'KeyJ',
    parry: 'KeyL',
    dash: 'KeyH',
    heal: 'KeyE',
    interact: 'KeyU',
    inventory: 'KeyI',
    names: { left: 'A', right: 'D', up: 'W', jump: 'K', attack: 'J', parry: 'L', dash: 'H', heal: 'E', interact: 'U', inventory: 'I' }
  },
  ctrl2: {
    label: 'Control-2',
    left: 'ArrowLeft',
    right: 'ArrowRight',
    up: 'ArrowUp',
    jump: 'Space',
    attack: 'KeyZ',
    parry: 'KeyX',
    dash: 'KeyV',
    heal: 'KeyF',
    interact: 'KeyG',
    inventory: 'KeyI',
    names: { left: '←', right: '→', up: '↑', jump: 'ESPACIO', attack: 'Z', parry: 'X', dash: 'V', heal: 'F', interact: 'G', inventory: 'I' }
  }
};

export function computeWeaponDamage(stats, weapon, level = 1) {
  let bonus = 0;
  for (const [stat, coeff] of Object.entries(weapon.scaling)) {
    bonus += (stats[stat] || 0) * coeff;
  }
  return Math.round((weapon.baseDmg + (level - 1) * 4 + bonus));
}

