// market.js - Вторая часть игры (анимации дуэлей, дворец, рассвет, утренний рынок)

function createLimo() {
  const g = new THREE.Group();
  const blackMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.2, metalness: 0.8 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x111a24, roughness: 0.1, metalness: 0.9 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xdddddd, roughness: 0.2, metalness: 0.9 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.9, 6.8), blackMat);
  body.position.y = 0.75;
  g.add(body);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.65, 4.4), blackMat);
  cabin.position.set(0, 1.45, -0.2);
  g.add(cabin);

  const winL = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.45, 4.1), glassMat);
  winL.position.set(0, 1.45, -0.2);
  g.add(winL);

  const grill = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.45, 0.1), chromeMat);
  grill.position.set(0, 0.75, 3.41);
  g.add(grill);

  const headMat = new THREE.MeshBasicMaterial({ color: 0xffffcc });
  [-0.75, 0.75].forEach(x => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.2, 0.1), headMat);
    hl.position.set(x, 0.8, 3.41);
    g.add(hl);
  });

  const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.3, 16);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x181818, roughness: 0.8 });
  [[-1.1, 2.2], [1.1, 2.2], [-1.1, -2.2], [1.1, -2.2]].forEach(pos => {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.position.set(pos[0], 0.42, pos[1]);
    g.add(w);
  });

  return g;
}

function createDeer() {
  const g = new THREE.Group();
  const fur = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.8 });
  const hornMat = new THREE.MeshStandardMaterial({ color: 0xd8c39e, roughness: 0.5 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.65, 1.3), fur);
  body.position.y = 0.85;
  g.add(body);

  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.6, 0.35), fur);
  neck.position.set(0, 1.25, 0.55);
  neck.rotation.x = -0.3;
  g.add(neck);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.52), fur);
  head.position.set(0, 1.52, 0.72);
  g.add(head);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff2222 }));
  nose.position.set(0, 1.5, 0.98);
  g.add(nose);

  [-0.14, 0.14].forEach(x => {
    const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.55), hornMat);
    horn.position.set(x, 1.85, 0.62);
    horn.rotation.z = x < 0 ? 0.3 : -0.3;
    g.add(horn);
  });

  g.userData.legs = [];
  [[-0.2, 0.45], [0.2, 0.45], [-0.2, -0.45], [0.2, -0.45]].forEach(p => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.65, 0.14), fur);
    leg.position.set(p[0], 0.32, p[1]);
    g.add(leg);
    g.userData.legs.push(leg);
  });

  return g;
}

function createGnome() {
  const g = new THREE.Group();
  const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 0.8, 12), new THREE.MeshStandardMaterial({ color: 0x1d4ed8 }));
  coat.position.y = 0.55;
  g.add(coat);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), new THREE.MeshStandardMaterial({ color: 0xffccaa }));
  head.position.y = 1.1;
  g.add(head);

  const beard = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.55, 10), new THREE.MeshStandardMaterial({ color: 0xffffff }));
  beard.rotation.x = Math.PI;
  beard.position.set(0, 0.85, 0.16);
  g.add(beard);

  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.65, 12), new THREE.MeshStandardMaterial({ color: 0xdc2626 }));
  hat.position.y = 1.55;
  g.add(hat);

  return g;
}

function createKolobok() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 16), new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 }));
  body.position.y = 0.42;
  g.add(body);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
  [-0.14, 0.14].forEach(x => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), eyeMat);
    e.position.set(x, 0.52, 0.36);
    g.add(e);
  });
  return g;
}

function spawnPriceDrop(x, z, text) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fde047';
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 246, 118);
  ctx.fillStyle = '#b91c1c';
  ctx.font = 'bold 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(text || 'КУРИЦА 9825 ₽', 128, 72);

  const tex = new THREE.CanvasTexture(c);
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.1, 0.15), new THREE.MeshBasicMaterial({ map: tex }));
  mesh.position.set(x, 14, z);
  scene.add(mesh);
  fxList.push({ mesh, vy: -14, life: 2.2 });
}

function spawnCrowdCharge(tx, tz) {
  const startX = player.pos.x - Math.sin(player.yaw) * 4;
  const startZ = player.pos.z - Math.cos(player.yaw) * 4;
  for (let i = 0; i < 6; i++) {
    const p = createHuman(0x3b82f6, false);
    const ox = (i - 2.5) * 1.1;
    p.position.set(startX + ox, 0, startZ);
    p.lookAt(tx, 0, tz);
    scene.add(p);
    fxList.push({
      mesh: p,
      tx: tx + ox * 0.5,
      tz: tz,
      speed: 13,
      life: 1.6,
      anim: true
    });
  }
}

function spawnAllyBan(tx, tz) {
  const ally = createHuman(0x16a34a, false);
  ally.position.set(tx - 1.5, -2.5, tz + 1.2);
  ally.lookAt(tx, 0, tz);
  scene.add(ally);

  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 54px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('БАН', 128, 82);

  const ban = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.2, 0.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c) }));
  ban.position.set(tx, 14, tz);
  scene.add(ban);

  fxList.push({ mesh: ally, rise: true, life: 2.4 });
  fxList.push({ mesh: ban, vy: -16, life: 2.2 });
}

function spawnCageTrap(targetObj) {
  const cage = new THREE.Group();
  const barMat = new THREE.MeshStandardMaterial({ color: 0x52525b, metalness: 0.8, roughness: 0.3 });
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 8), barMat);
    bar.position.set(Math.cos(ang) * 1.1, 1.3, Math.sin(ang) * 1.1);
    cage.add(bar);
  }
  const top = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.12, 16), barMat);
  top.position.y = 2.6;
  cage.add(top);

  cage.position.set(targetObj.position.x, 0, targetObj.position.z);
  scene.add(cage);
  fxList.push({ mesh: cage, life: 10.0 });
}

function playerAct(type) {
  if (!duel.active || !duel.playerTurn) return;
  duel.playerTurn = false;
  duel.turnsCount++;

  if (duel.stage === 1) {
    if (type === 'heal') {
      duel.pHp = Math.min(duel.pMax, duel.pHp + 45);
      showBanner('ВЫ ПОЛЕЧИЛИСЬ (+45 HP)', '#22c55e');
    } else if (type === 'crowd') {
      duel.eHp = Math.max(0, duel.eHp - 45);
      spawnCrowdCharge(boss.position.x, boss.position.z);
      showBanner('МИТИНГ АТАКУЕТ (-45 HP)!', '#3b82f6');
    } else if (type === 'ally') {
      duel.eHp = Math.max(0, duel.eHp - 65);
      playSnd('ally', 0.9);
      spawnAllyBan(boss.position.x, boss.position.z);
      showBanner('СОЮЗНИК ПРИЗВАН! ЗНАК БАН (-65 HP)', '#facc15');
    } else if (type === 'cage' && hasCageSkill) {
      duel.cageTimer = 10;
      spawnCageTrap(boss);
      showBanner('ВРАГ ПОСАЖЕН В КЛЕТКУ НА 10 СЕК!', '#a855f7');
    }
    updateDuelUI();
    if (duel.eHp <= 0) {
      setTimeout(winDuel1, 1000);
      return;
    }
    setTimeout(bossTurn1, 1400);
  } else if (duel.stage === 2) {
    const gObj = guards[duel.guardIdx].mesh;
    if (type === 'heal') {
      duel.pHp = Math.min(duel.pMax, duel.pHp + 75);
      showBanner('ВЫ ПОЛЕЧИЛИСЬ (+75 HP)', '#22c55e');
    } else if (type === 'crowd') {
      duel.eHp = Math.max(0, duel.eHp - 65);
      spawnCrowdCharge(gObj.position.x, gObj.position.z);
      showBanner('ТОЛПА С ПЛАКАТАМИ (-65 HP)!', '#3b82f6');
    } else if (type === 'ally') {
      duel.eHp = Math.max(0, duel.eHp - 85);
      playSnd('ally', 0.9);
      spawnAllyBan(gObj.position.x, gObj.position.z);
      showBanner('БАН ОТ СОЮЗНИКА (-85 HP)!', '#facc15');
    } else if (type === 'cage' && hasCageSkill) {
      duel.cageTimer = 10;
      spawnCageTrap(gObj);
      showBanner('ОХРАННИЦА В КЛЕТКЕ НА 10 СЕК!', '#a855f7');
    } else if (type === 'santa' && duel.turnsCount >= 3) {
      duel.eHp = Math.max(0, duel.eHp - 150);
      playSnd('santa', 0.95);
      spawnSantaUltimate(gObj.position.x, gObj.position.z);
      showBanner('ГИГАЧАД ДЕД МОРОЗ И ОЛЕНИ (-150 HP)!', '#38bdf8');
    }
    updateDuelUI();
    if (duel.eHp <= 0) {
      setTimeout(winGuardStep, 1100);
      return;
    }
    setTimeout(guardTurn2, 1400);
  }
}

function bossTurn1() {
  if (!duel.active || duel.stage !== 1) return;

  if (duel.eHp < duel.eMax * 0.8 && Math.random() < 0.4) {
    duel.eHp = Math.min(duel.eMax, duel.eHp + 35);
    showBanner('БОСС ИСПОЛЬЗОВАЛ БОТОКС-ХИЛ (+35 HP)!', '#f43f5e');
    updateDuelUI();
    duel.playerTurn = true;
    return;
  }

  const r = Math.random();
  if (r < 0.34) {
    duel.pHp = Math.max(0, duel.pHp - 28);
    spawnPriceDrop(player.pos.x, player.pos.z - 2, 'КУРИЦА 9825 ₽ АКЦИЯ');
    showBanner('АТАКА: ДВИЖУХА ЦЕННИКОВ (-28 HP)!', '#ef4444');
  } else if (r < 0.68) {
    duel.pHp = Math.max(0, duel.pHp - 32);
    for (let i = 0; i < 3; i++) {
      const off = createHuman(0x1f2937, false);
      off.position.set(boss.position.x + (i - 1) * 1.5, 0, boss.position.z + 1);
      scene.add(off);
      fxList.push({ mesh: off, tx: player.pos.x, tz: player.pos.z, speed: 11, jump: true, life: 1.5 });
    }
    showBanner('ДВИЖЕНИЕ ЧИНОВНИКОВ (-32 HP)!', '#ef4444');
  } else {
    duel.pHp = Math.max(0, duel.pHp - 36);
    playSnd('boss_zastoy', 0.95);
    showBanner('МЕЖПРОСТРАНСТВЕННЫЙ ЗАСТОЙ (-36 HP)!', '#dc2626');
  }

  updateDuelUI();
  if (duel.pHp <= 0) {
    gameOver('ВЫ СТАЛИ НИЩИМ БЕЗ ДЕНЕГ!');
    return;
  }
  duel.playerTurn = true;
}

function winDuel1() {
  duel.active = false;
  stopSnd('fight_boss');
  document.getElementById('duelUI').style.display = 'none';
  showBanner('ПОБЕДА! ПРИЕХАЛ ЧЁРНЫЙ ЛИМУЗИН!', '#22c55e');

  const limo = createLimo();
  limo.position.set(boss.position.x + 16, 0, boss.position.z - 2);
  limo.rotation.y = -Math.PI / 2;
  scene.add(limo);

  let step = 0;
  const iv = setInterval(() => {
    step += 0.05;
    if (step < 1.2) {
      limo.position.x -= 0.55;
    } else if (step < 1.8) {
      boss.visible = false;
    } else if (step < 3.5) {
      limo.position.x -= 0.7;
    } else {
      clearInterval(iv);
      scene.remove(limo);
      startPhaseCoins();
    }
  }, 40);
}

function startPhaseCoins() {
  phase = 'coins';
  coinsCollected = 0;
  document.getElementById('moneyHud').style.display = 'block';
  document.getElementById('moneyCount').innerText = money;
  showBanner('С НЕБА ПАДАЮТ 5-РУБЛЁВЫЕ КУПЮРЫ! СОБЕРИ 20 ШТ. К ДВОРЦУ!', '#facc15');

  const baseX = player.pos.x;
  const baseZ = player.pos.z;
  const billMat = new THREE.MeshBasicMaterial({ color: 0x4ade80, side: THREE.DoubleSide });

  for (let i = 0; i < 20; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.45), billMat);
    const cx = baseX + Math.sin(i * 0.35) * 3;
    const cz = baseZ - (i + 1) * 3.8;
    m.position.set(cx, 0.6, cz);
    m.rotation.x = -Math.PI / 4;
    scene.add(m);
    coins.push({ mesh: m, taken: false });
  }

  const endZ = baseZ - 21 * 3.8 - 6;
  palaceGroup = new THREE.Group();
  palaceGroup.position.set(baseX, 0, endZ);

  const pMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, side: THREE.DoubleSide });
  new THREE.TextureLoader().load('palace.png', tex => {
    pMat.map = tex;
    pMat.color.setHex(0xffffff);
    pMat.needsUpdate = true;
  });

  palaceMesh = new THREE.Mesh(new THREE.PlaneGeometry(24, 14), pMat);
  palaceMesh.position.y = 7;
  palaceGroup.add(palaceMesh);
  scene.add(palaceGroup);

  const phrases = ['ПУТИН, ПУТИН, ПУТИН!', 'СТРАНА ПРОЦВЕТАЕТ!', 'ДОЛОЙ ЕВРОПУ!'];
  for (let i = 0; i < 3; i++) {
    const gm = createHuman(0x9333ea, false);
    gm.position.set(baseX + (i - 1) * 3.2, 0, endZ + 4.5);
    scene.add(gm);
    guards.push({ mesh: gm, defeated: false, phraseTimer: i * 1.7, phrases });
  }
}

function updateCoinsAndGuards(dt) {
  coins.forEach(c => {
    if (c.taken) return;
    c.mesh.rotation.y += dt * 2.5;
    if (Math.hypot(player.pos.x - c.mesh.position.x, player.pos.z - c.mesh.position.z) < 2.2) {
      c.taken = true;
      c.mesh.visible = false;
      coinsCollected++;
      money += 5;
      document.getElementById('moneyCount').innerText = money;
      showBanner('ПОДОБРАНО 5 ₽ (' + coinsCollected + '/20)', '#4ade80');
    }
  });

  guards.forEach((g, idx) => {
    if (g.defeated) return;
    g.mesh.lookAt(player.pos.x, 0, player.pos.z);
    g.phraseTimer += dt;
    if (g.phraseTimer >= 5) {
      g.phraseTimer = 0;
      const txt = g.phrases[Math.floor(Math.random() * g.phrases.length)];
      if (Math.hypot(player.pos.x - g.mesh.position.x, player.pos.z - g.mesh.position.z) < 35) {
        showBanner('ОХРАННИЦА: «' + txt + '»', '#e879f9');
      }
    }
    if (!duel.active && Math.hypot(player.pos.x - g.mesh.position.x, player.pos.z - g.mesh.position.z) < 6.5) {
      startDuel2(idx);
    }
  });
}

function startDuel2(idx) {
  duel.active = true;
  duel.stage = 2;
  duel.guardIdx = idx;
  duel.playerTurn = true;
  duel.turnsCount = 0;
  duel.cageTimer = 0;
  duel.pMax = 200;
  duel.pHp = 200;
  duel.eMax = 210;
  duel.eHp = 210;

  document.getElementById('enemyTitle').innerText = 'ОХРАННИЦА ДВОРЦА №' + (idx + 1);
  document.getElementById('duelUI').style.display = 'block';
  document.getElementById('btnSanta').style.display = 'inline-block';
  document.getElementById('btnSanta').disabled = true;
  document.getElementById('btnCage').style.display = hasCageSkill ? 'inline-block' : 'none';
  updateDuelUI();
  showBanner('БОЙ С ОХРАННИЦЕЙ №' + (idx + 1) + '!', '#e879f9');
}

function guardTurn2() {
  if (!duel.active || duel.stage !== 2) return;
  const gObj = guards[duel.guardIdx].mesh;

  if (duel.eHp < duel.eMax * 0.4 && Math.random() < 0.25) {
    duel.eHp = Math.min(duel.eMax, duel.eHp + 35);
    showBanner('ОХРАННИЦА ВЫПИЛА ВАЛЕРЬЯНКИ (+35 HP)!', '#f43f5e');
    updateDuelUI();
    duel.playerTurn = true;
    return;
  }

  const r = Math.random();
  if (r < 0.34) {
    duel.pHp = Math.max(0, duel.pHp - 34);
    fxList.push({ mesh: gObj, tx: player.pos.x, tz: player.pos.z, speed: 12, bounceBack: true, ox: gObj.position.x, oz: gObj.position.z, life: 1.0 });
    showBanner('УДАР ЧУГУННОЙ АВОСЬКОЙ (-34 HP)!', '#ef4444');
  } else if (r < 0.68) {
    duel.pHp = Math.max(0, duel.pHp - 40);
    spawnPriceDrop(player.pos.x, player.pos.z - 1.5, 'ЗАЛП ГРЕЧКОЙ 999 ₽');
    showBanner('ЗАЛП ГРЕЧКОЙ И САХАРОМ (-40 HP)!', '#ef4444');
  } else {
    duel.pHp = Math.max(0, duel.pHp - 45);
    spawnPriceDrop(player.pos.x, player.pos.z - 1.5, 'ДОЛОЙ ЕВРОПУ!');
    showBanner('ХОРОВОД «ДОЛОЙ ЕВРОПУ!» (-45 HP)!', '#dc2626');
  }

  updateDuelUI();
  if (duel.pHp <= 0) {
    gameOver('ОХРАННИЦЫ ДВОРЦА ОДОЛЕЛИ ВАС!');
    return;
  }
  duel.playerTurn = true;
}

function spawnSantaUltimate(tx, tz) {
  const ice = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 2.6), new THREE.MeshStandardMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.75 }));
  ice.position.set(tx, 12, tz + 3);
  scene.add(ice);
  fxList.push({ mesh: ice, vy: -15, melt: true, life: 1.6 });

  const santa = createHuman(0xdc2626, true);
  santa.scale.set(1.35, 1.35, 1.35);
  santa.position.set(tx, 0, tz + 3);
  scene.add(santa);
  fxList.push({ mesh: santa, life: 2.5 });

  for (let i = 0; i < 4; i++) {
    const deer = createDeer();
    deer.position.set(tx + (i - 1.5) * 1.4, 0, tz + 6);
    deer.lookAt(tx, 0, tz - 4);
    scene.add(deer);
    fxList.push({ mesh: deer, tx: tx + (i - 1.5) * 1.4, tz: tz - 5, speed: 15, anim: true, life: 1.5 });
  }
}

function winGuardStep() {
  duel.active = false;
  document.getElementById('duelUI').style.display = 'none';
  guards[duel.guardIdx].defeated = true;
  guards[duel.guardIdx].mesh.rotation.x = -Math.PI / 2;
  money += 100;
  document.getElementById('moneyCount').innerText = money;
  showBanner('ОХРАННИЦА ПОБЕЖДЕНА! НАГРАДА +100 ₽', '#22c55e');

  if (guards.every(g => g.defeated)) {
    setTimeout(triggerCardboardFallAndFinale, 1200);
  }
}

function triggerCardboardFallAndFinale() {
  phase = 'finale';
  playSnd('calm_bg', 0.45);
  showBanner('ВСЕ ОХРАННИЦЫ ПОБЕЖДЕНЫ! ДВОРЕЦ ПАДАЕТ...', '#facc15');

  let fall = 0;
  const fallIv = setInterval(() => {
    fall += 0.06;
    if (palaceGroup) palaceGroup.rotation.x = Math.min(Math.PI / 2, fall);
    if (fall >= Math.PI / 2) {
      clearInterval(fallIv);
      startGnomeFinale();
    }
  }, 30);
}

function startGnomeFinale() {
  const limo = createLimo();
  limo.position.set(player.pos.x + 14, 0, player.pos.z - 8);
  limo.rotation.y = -Math.PI / 2;
  scene.add(limo);

  const gnome = createGnome();
  gnome.position.set(player.pos.x, 0, player.pos.z - 7);
  scene.add(gnome);

  boss.visible = true;
  boss.position.set(player.pos.x, 0.9, player.pos.z - 7);
  boss.lookAt(player.pos.x, 0.9, player.pos.z);

  let t = 0;
  const driveIv = setInterval(() => {
    t += 0.05;
    if (t < 1.1) {
      limo.position.x -= 0.5;
    } else {
      clearInterval(driveIv);
      runFinaleDialogue(gnome, limo);
    }
  }, 40);
}

function runFinaleDialogue(gnome, limo) {
  const box = document.getElementById('dialogBox');
  const spk = document.getElementById('dialogSpeaker');
  const txt = document.getElementById('dialogText');
  box.style.display = 'block';

  spk.innerText = 'В.В. ПУТИН';
  txt.innerText = 'Ебать ты лох. Повёлся!';

  setTimeout(() => {
    spk.innerText = 'ВЫ';
    txt.innerText = 'Где твой дворец, колобок?';
  }, 3200);

  setTimeout(() => {
    spk.innerText = 'В.В. ПУТИН';
    txt.innerText = '...';
    playSnd('final_phrase', 0.95);
  }, 6200);

  setTimeout(() => {
    box.style.display = 'none';
    showBanner('ОН УЕЗЖАЕТ НА САДОВОМ ГНОМЕ! СВОБОДНЫЙ ОБЗОР МЫШЬЮ', '#38bdf8');
    let ride = 0;
    const rideIv = setInterval(() => {
      ride += 0.04;
      gnome.position.x -= 0.25;
      gnome.position.z -= 0.2;
      boss.position.set(gnome.position.x, 0.9, gnome.position.z);
      if (ride > 4.5) {
        clearInterval(rideIv);
        scene.remove(limo);
        startMorningAndMarket();
      }
    }, 40);
  }, 9500);
}

function startMorningAndMarket() {
  phase = 'morning';
  stopSnd('calm_bg');
  playSnd('morning', 0.5);
  showBanner('НАСТУПАЕТ БЫСТРЫЙ РАССВЕТ! ОТКРЫВАЕТСЯ УТРЕННИЙ РЫНОК', '#fde047');

  let sunProg = 0;
  const dawnIv = setInterval(() => {
    sunProg += 0.025;
    const skyCol = new THREE.Color(0x030508).lerp(new THREE.Color(0x7dd3fc), Math.min(1, sunProg));
    scene.background = skyCol;
    scene.fog.color = skyCol;
    scene.fog.density = Math.max(0.008, 0.045 - sunProg * 0.037);
    hemiLight.intensity = 0.22 + sunProg * 1.1;
    sunLight.intensity = sunProg * 1.4;
    if (sunProg >= 1) clearInterval(dawnIv);
  }, 50);

  buildMarket();
}

function buildMarket() {
  const bx = player.pos.x;
  const bz = player.pos.z - 14;
  const stallColors = [0xf59e0b, 0x3b82f6, 0x8b5cf6, 0xef4444];
  const titles = [
    'ЛАРЁК 1: ПИТОМЕЦ КОЛОБОК (100 ₽)',
    'ЛАРЁК 2: ЗАБИТАЯ ОЧЕРЕДЬ',
    'ЛАРЁК 3: АТАКА «КЛЕТКА» (200 ₽)',
    'ЛАРЁК 4: ПОДОЗРИТЕЛЬНЫЙ ПРИЛАВОК'
  ];

  for (let i = 0; i < 4; i++) {
    const sx = bx + (i - 1.5) * 7.5;
    const sz = bz;
    const st = new THREE.Group();
    st.position.set(sx, 0, sz);

    const counter = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.1, 1.8), new THREE.MeshStandardMaterial({ color: 0x78350f }));
    counter.position.y = 0.55;
    st.add(counter);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.25, 2.4), new THREE.MeshStandardMaterial({ color: stallColors[i] }));
    roof.position.y = 2.8;
    st.add(roof);

    [[-2, -0.9], [2, -0.9], [-2, 0.9], [2, 0.9]].forEach(p => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.8), new THREE.MeshStandardMaterial({ color: 0xd6d3d1 }));
      pole.position.set(p[0], 1.4, p[1]);
      st.add(pole);
    });

    const vendor = createHuman(0x059669, true);
    vendor.position.set(0, 0, -1.3);
    st.add(vendor);

    scene.add(st);
    stalls.push({ id: i + 1, x: sx, z: sz, title: titles[i], group: st, blown: false });

    if (i === 1) {
      for (let q = 0; q < 8; q++) {
        const qp = createHuman(0x64748b, false);
        qp.position.set(sx + (q % 2 - 0.5) * 0.9, 0, sz + 1.6 + Math.floor(q / 2) * 1.1);
        qp.rotation.y = Math.PI;
        scene.add(qp);
      }
    }
  }

  for (let w = 0; w < 10; w++) {
    const wp = createHuman(0x0284c7, false);
    const wx = bx + (Math.random() - 0.5) * 30;
    const wz = bz + 6 + Math.random() * 14;
    wp.position.set(wx, 0, wz);
    scene.add(wp);
    walkers.push({ mesh: wp, dir: Math.random() * Math.PI * 2, timer: 2 + Math.random() * 3 });
  }
}

function updateMarket(dt) {
  walkers.forEach(w => {
    w.timer -= dt;
    if (w.timer <= 0) {
      w.dir = Math.random() * Math.PI * 2;
      w.timer = 2 + Math.random() * 3;
    }
    w.mesh.position.x += Math.sin(w.dir) * 2.2 * dt;
    w.mesh.position.z += Math.cos(w.dir) * 2.2 * dt;
    w.mesh.rotation.y = w.dir;
    const sw = Math.sin(clock.elapsedTime * 7) * 0.4;
    if (w.mesh.userData.legL) {
      w.mesh.userData.legL.rotation.x = sw;
      w.mesh.userData.legR.rotation.x = -sw;
    }
  });

  if (kolobokPet) {
    const targetX = player.pos.x - Math.cos(player.yaw) * 1.6;
    const targetZ = player.pos.z + Math.sin(player.yaw) * 1.6;
    kolobokPet.position.x += (targetX - kolobokPet.position.x) * 4 * dt;
    kolobokPet.position.z += (targetZ - kolobokPet.position.z) * 4 * dt;
    kolobokPet.rotation.x += dt * 5;
  }

  nearStall = null;
  const promptEl = document.getElementById('prompt');
  for (let s of stalls) {
    if (s.blown) continue;
    const d = Math.hypot(player.pos.x - s.x, player.pos.z - s.z);
    if (s.id === 4 && d < 4.5) {
      s.blown = true;
      triggerDroneExplosion(s);
      continue;
    }
    if (d < 4.2) {
      nearStall = s;
      promptEl.style.display = 'block';
      if (s.id === 1) promptEl.innerText = '[E] Купить питомца Колобка (100 ₽)';
      if (s.id === 2) promptEl.innerText = 'Очередь забита! Сюда не пройти';
      if (s.id === 3) promptEl.innerText = '[E] Купить атаку «Клетка на 10 сек» (200 ₽)';
      break;
    }
  }
  if (!nearStall && !nearBranch) promptEl.style.display = 'none';
}

function interactWithStall(s) {
  if (s.id === 1) {
    if (kolobokPet) {
      showBanner('ПИТОМЕЦ КОЛОБОК УЖЕ С ВАМИ!', '#facc15');
    } else if (money >= 100) {
      money -= 100;
      document.getElementById('moneyCount').innerText = money;
      kolobokPet = createKolobok();
      kolobokPet.position.set(player.pos.x + 1.5, 0, player.pos.z);
      scene.add(kolobokPet);
      showBanner('ВЫ КУПИЛИ ПИТОМЦА КОЛОБКА!', '#22c55e');
    } else {
      showBanner('НЕДОСТАТОЧНО ДЕНЕГ (НУЖНО 100 ₽)!', '#ef4444');
    }
  } else if (s.id === 2) {
    showBanner('ОЧЕРЕДЬ ЗАБИТА! ПРОЙТИ НЕВОЗМОЖНО!', '#f97316');
  } else if (s.id === 3) {
    if (hasCageSkill) {
      showBanner('АТАКА «КЛЕТКА» УЖЕ КУПЛЕНА!', '#a855f7');
    } else if (money >= 200) {
      money -= 200;
      document.getElementById('moneyCount').innerText = money;
      hasCageSkill = true;
      showBanner('КУПЛЕНА АТАКА «ВОЗМЕЗДИЕ: КЛЕТКА НА 10 СЕК»!', '#a855f7');
    } else {
      showBanner('НЕДОСТАТОЧНО ДЕНЕГ (НУЖНО 200 ₽)!', '#ef4444');
    }
  }
}

function triggerDroneExplosion(stall) {
  showBanner('ВНИМАНИЕ! ПРИЛЕТЕЛ ДРОН!', '#ef4444');
  const drone = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.25, 0.9), new THREE.MeshStandardMaterial({ color: 0x18181b }));
  drone.position.set(stall.x, 12, stall.z);
  scene.add(drone);

  const dIv = setInterval(() => {
    drone.position.y -= 0.65;
    drone.rotation.y += 0.4;
    if (drone.position.y <= 1.5) {
      clearInterval(dIv);
      scene.remove(drone);
      scene.remove(stall.group);
      const boom = new THREE.Mesh(new THREE.SphereGeometry(3.2, 16, 16), new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.9 }));
      boom.position.set(stall.x, 1.5, stall.z);
      scene.add(boom);
      fxList.push({ mesh: boom, melt: true, life: 1.0 });
      showBanner('БАБАХ! ДРОН ВЗОРВАЛ ЧЕТВЁРТЫЙ ЛАРЁК!', '#f97316');
    }
  }, 30);
}

function updateFxAndTimers(dt) {
  if (duel.active && duel.cageTimer > 0) {
    duel.cageTimer -= dt;
    duel.eHp = Math.max(0, duel.eHp - 12 * dt);
    updateDuelUI();
    if (duel.eHp <= 0) {
      duel.cageTimer = 0;
      if (duel.stage === 1) winDuel1();
      else winGuardStep();
    }
  }

  for (let i = fxList.length - 1; i >= 0; i--) {
    const f = fxList[i];
    f.life -= dt;
    if (f.vy) {
      f.mesh.position.y += f.vy * dt;
      if (f.mesh.position.y < 1.2 && !f.melt) f.mesh.position.y = 1.2;
    }
    if (f.rise) {
      f.mesh.position.y = Math.min(0, f.mesh.position.y + 4.5 * dt);
    }
    if (f.tx !== undefined) {
      const dx = f.tx - f.mesh.position.x;
      const dz = f.tz - f.mesh.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.6) {
        f.mesh.position.x += (dx / dist) * f.speed * dt;
        f.mesh.position.z += (dz / dist) * f.speed * dt;
      } else if (f.bounceBack) {
        f.tx = f.ox;
        f.tz = f.oz;
        f.bounceBack = false;
      }
      if (f.jump) f.mesh.position.y = Math.abs(Math.sin(clock.elapsedTime * 10)) * 1.4;
      if (f.anim && f.mesh.userData.legs) {
        const sw = Math.sin(clock.elapsedTime * 14) * 0.6;
        f.mesh.userData.legs.forEach((l, idx) => l.rotation.x = idx % 2 === 0 ? sw : -sw);
      }
    }
    if (f.melt) {
      f.mesh.scale.multiplyScalar(0.96);
    }
    if (f.life <= 0) {
      scene.remove(f.mesh);
      fxList.splice(i, 1);
    }
  }
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, clock.getDelta());

  if (gameRunning) {
    updateMovement(dt);
    updateBossChase(dt);
    if (phase === 'coins' || phase === 'duel2') updateCoinsAndGuards(dt);
    if (phase === 'morning') updateMarket(dt);
    updateFxAndTimers(dt);
  }

  renderer.render(scene, camera);
}

initWorld();
animate();
