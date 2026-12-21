import { CONTROL_PROFILES } from '../data.js';

export class Input {
  constructor() {
    this.profileKey = 'ctrl1';
    this.pressed = new Set();
    this.justPressed = new Set();

    window.addEventListener('keydown', (e) => {
      if (['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp'].includes(e.code)) e.preventDefault();
      if (!this.pressed.has(e.code)) this.justPressed.add(e.code);
      this.pressed.add(e.code);
    });

    window.addEventListener('keyup', (e) => {
      this.pressed.delete(e.code);
    });
  }

  setProfile(key) {
    if (CONTROL_PROFILES[key]) this.profileKey = key;
  }

  getProfile() {
    return CONTROL_PROFILES[this.profileKey];
  }

  isDown(action) {
    return this.pressed.has(this.getProfile()[action]);
  }

  wasPressed(action) {
    return this.justPressed.has(this.getProfile()[action]);
  }

  clearFrame() {
    this.justPressed.clear();
  }
}