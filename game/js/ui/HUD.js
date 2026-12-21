import { CLASSES } from '../data.js';

export class HUD {
  constructor({ onSelectClass, onStartGame, onChangeProfile }) {
    this.selectedClassId = 'penitent';
    this.bannerTimeout = null;
    this.classGrid = document.getElementById('classGrid');
    this.classModal = document.getElementById('classModal');
    this.invModal = document.getElementById('invModal');
    this.banner = document.getElementById('statusBanner');

    this._renderClasses(onSelectClass);

    document.getElementById('startGameBtn').addEventListener('click', () => {
      this.classModal.classList.add('hidden');
      onStartGame(this.selectedClassId);
    });

    document.getElementById('btnCtrl1').addEventListener('click', () => {
      this._setProfileButtons('ctrl1');
      onChangeProfile('ctrl1');
    });

    document.getElementById('btnCtrl2').addEventListener('click', () => {
      this._setProfileButtons('ctrl2');
      onChangeProfile('ctrl2');
    });
  }

  _setProfileButtons(key) {
    document.getElementById('btnCtrl1').classList.toggle('active', key === 'ctrl1');
    document.getElementById('btnCtrl2').classList.toggle('active', key === 'ctrl2');
  }

  _renderClasses(onSelectClass) {
    this.classGrid.innerHTML = '';
    for (const cls of Object.values(CLASSES)) {
      const card = document.createElement('div');
      card.className = 'class-card' + (cls.id === this.selectedClassId ? ' selected' : '');
      card.innerHTML = `
        <strong>${cls.name}</strong>
        <div>${cls.desc}</div>
        <div style="margin-top:6px;color:#9f93b0">
          VIT ${cls.stats.VIT} · NRG ${cls.stats.NRG} · STR ${cls.stats.STR} · AGI ${cls.stats.AGI} · TEC ${cls.stats.TEC} · SYN ${cls.stats.SYN}
        </div>
      `;
      card.addEventListener('click', () => {
        this.selectedClassId = cls.id;
        this.classGrid.querySelectorAll('.class-card').forEach(el => el.classList.remove('selected'));
        card.classList.add('selected');
        if (onSelectClass) onSelectClass(cls.id);
      });
      this.classGrid.appendChild(card);
    }
  }

  toggleInventory(open, player, shards, runItems) {
    this.invModal.classList.toggle('hidden', !open);
    if (!open) return;
    const dmg = player.getDamage();
    document.getElementById('invContent').innerHTML = `
      <div><strong>Clase:</strong> ${CLASSES[player.classId].name} (Nv. ${player.level})</div>
      <div><strong>Arma:</strong> ${player.weapon.name} (${player.weapon.type.toUpperCase()}) — Daño calc: <strong>${dmg}</strong></div>
      <div><strong>Stats:</strong> VIT ${player.stats.VIT} | NRG ${player.stats.NRG} | STR ${player.stats.STR} | AGI ${player.stats.AGI} | TEC ${player.stats.TEC} | SYN ${player.stats.SYN}</div>
      <div style="margin-top:8px"><strong>Objetos de corrida (se pierden al morir):</strong> ${runItems.length ? runItems.join(', ') : 'Ninguno'}</div>
    `;
  }

  showBanner(text, ms = 1600) {
    this.banner.textContent = text;
    this.banner.classList.remove('hidden');
    clearTimeout(this.bannerTimeout);
    this.bannerTimeout = setTimeout(() => this.banner.classList.add('hidden'), ms);
  }

  sync(player, shards, roomIndex) {
    document.getElementById('hpFill').style.width = `${Math.max(0, (player.hp / player.maxHp) * 100)}%`;
    document.getElementById('hpText').textContent = `${Math.max(0, player.hp)}/${player.maxHp}`;
    document.getElementById('nrgFill').style.width = `${Math.max(0, (player.nrg / player.maxNrg) * 100)}%`;
    document.getElementById('nrgText').textContent = `${Math.round(player.nrg)}/${player.maxNrg}`;

    const guardPct = Math.max(0, (1 - player.guardCooldown / 1.25) * 100);
    document.getElementById('guardFill').style.width = `${guardPct}%`;
    document.getElementById('guardText').textContent = player.guardWindow > 0 ? 'ACTIVA' : (player.guardCooldown > 0 ? 'CD' : 'LISTA');

    document.getElementById('hudClass').textContent = CLASSES[player.classId].name;
    document.getElementById('hudShards').textContent = shards;
    document.getElementById('hudFlasks').textContent = player.flasks;
    document.getElementById('hudRoom').textContent = `${roomIndex + 1}/3`;
  }
}