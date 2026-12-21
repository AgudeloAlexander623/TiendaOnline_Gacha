// Sprites pixel-art procedurales dibujados sobre una grilla discreta
const PALETTE = {
  '.': null,
  'k': '#0b0910',
  'a': '#3a3547',
  's': '#8f87a3',
  'n': '#ff2e63',
  'g': '#e5b84b',
  'c': '#2ec4b6',
  'r': '#b51d38',
  'w': '#f3eef8'
};

const PLAYER_FRAME = [
  '....kkkk....',
  '...ksssk....',
  '..ksnnsk....',
  '..kaaaak....',
  '.kkaaagak...',
  '.kaakkkak...',
  '..kaaaak....',
  '..kackak....',
  '...k..k.....',
  '..kk..kk....'
];

const HOLLOW_FRAME = [
  '....kkkk....',
  '...kaaaak...',
  '..kakkak....',
  '...kaaaak...',
  '..k.aa.k....',
  '....kk......',
  '...k..k.....'
];

const BOSS_FRAME = [
  '......kkkkkk......',
  '....kkgssssgkk....',
  '...kssknnnnkssk...',
  '..kssssssssssssk..',
  '.kssgkaaaaaagkssk.',
  '.kss.kaaaaaak.ssk.',
  '..k..kaakkkak..k..',
  '....kaaaaaaaak....',
  '...kaaak..kaaak...',
  '..kkk........kkk..'
];

export function drawPixelMatrix(ctx, matrix, x, y, scale, flip = false, tintFlash = false) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ch = matrix[r][c];
      const color = PALETTE[ch];
      if (!color) continue;
      const drawX = flip ? x + (cols - 1 - c) * scale : x + c * scale;
      const drawY = y + r * scale;
      ctx.fillStyle = tintFlash ? '#ffffff' : color;
      ctx.fillRect(Math.floor(drawX), Math.floor(drawY), scale, scale);
    }
  }
}

export const SPRITES = {
  player: PLAYER_FRAME,
  hollow: HOLLOW_FRAME,
  boss: BOSS_FRAME
};