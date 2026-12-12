// Décor de ville moderne : avenue, trottoirs, immeubles éclairés, boutiques, place avec fontaine, ruelle.
import { THREE, scene, stat, figeStatique, BOX, matC, matLum, toile, tex, R, choix, V, hash, instances, poseInst, DYN, bloc, C } from "./moteur.js";

const PAL = ["#e9d9c0", "#d98f6a", "#9fb6c8", "#c9c2b8", "#b07a5a", "#7f8ea8", "#e6c27a", "#8fa58a", "#d8b0b8"];
function texFacade(coul, cols, rangs, nuit, graine, boutique) {
  const w = 256, h = 512;
  const c = toile(w, h, (g) => {
    g.fillStyle = coul; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(0,0,0,.08)"; for (let y = 0; y < h; y += h / rangs) g.fillRect(0, y, w, 3);
    const cw = w / cols, rh = h / rangs;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rangs; j++) {
      if (boutique && j === rangs - 1) continue;
      const x = i * cw + cw * .2, y = j * rh + rh * .22, ww = cw * .6, hh = rh * .56, allume = hash(graine * 13 + i * 7 + j * 31) < (nuit ? .55 : .25);
      g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(x - 3, y - 3, ww + 6, hh + 6);
      if (allume) { const d = g.createLinearGradient(x, y, x, y + hh); d.addColorStop(0, "#ffe7a8"); d.addColorStop(1, "#ffb860"); g.fillStyle = d; }
      else { const d = g.createLinearGradient(x, y, x + ww, y + hh); d.addColorStop(0, "#7d9cbc"); d.addColorStop(.5, "#3b5574"); d.addColorStop(1, "#2a3c55"); g.fillStyle = d; }
      g.fillRect(x, y, ww, hh); g.fillStyle = "rgba(255,255,255,.18)"; g.fillRect(x, y + hh / 2 - 1, ww, 2);
    }
    if (boutique) { const y = (rangs - 1) * rh; g.fillStyle = "#2a2a30"; g.fillRect(0, y, w, rh); g.fillStyle = "#ffd890"; g.fillRect(w * .08, y + rh * .2, w * .55, rh * .7); g.fillStyle = "#5a3a2a"; g.fillRect(w * .7, y + rh * .25, w * .2, rh * .75); }
  });
  const t = tex(c);
  const e = tex(toile(w, h, (g) => {
    g.fillStyle = "#000"; g.fillRect(0, 0, w, h); const cw = w / cols, rh = h / rangs;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rangs; j++) {
      if (boutique && j === rangs - 1) { g.fillStyle = "#c09050"; g.fillRect(w * .08, j * rh + rh * .2, w * .55, rh * .7); continue; }
      if (hash(graine * 13 + i * 7 + j * 31) < (nuit ? .55 : .25)) { g.fillStyle = "#ffcf80"; g.fillRect(i * cw + cw * .2, j * rh + rh * .22, cw * .6, rh * .56); }
    }
  }));
  return { t, e };
}
function texEnseigne(txt, fond, coul) {
  return tex(toile(512, 128, (g, w, h) => { g.fillStyle = fond; g.fillRect(0, 0, w, h); g.strokeStyle = coul; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = coul; g.font = "900 84px Lilita, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, w / 2, h / 2 + 4); }));
}
export function affiche(lignes, fond = "#1a3a8a", coul = "#ffd84a", w = 512, h = 768, dessin) {
  return tex(toile(w, h, (g) => {
    const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, fond); d.addColorStop(1, "#05051a"); g.fillStyle = d; g.fillRect(0, 0, w, h);
    if (dessin) dessin(g, w, h);
    g.textAlign = "center"; g.fillStyle = coul; g.strokeStyle = "#000"; g.lineWidth = 10;
    lignes.forEach(([txt, taille, y]) => { g.font = `900 ${taille}px Lilita, sans-serif`; g.strokeText(txt, w / 2, y); g.fillText(txt, w / 2, y); });
  }));
}

export const VILLE = { pluie: null, lampes: [], fontaine: null };
// opt : { nuit, long (longueur de l'avenue), place: true, affiches: [{tex, x, y, z, ry, w, h}], enseignes: [...], statue: fn }
export function construireVille(opt = {}) {
  const o = Object.assign({ nuit: false, zMin: -60, zMax: 40, place: true, enseignes: ["CAFÉ", "PIZZA", "MODE", "BANQUE", "CINÉMA", "SUSHI", "LIVRES", "FLEURS", "SPORT", "BOULANGERIE"] }, opt);
  // sol
  const asph = tex(toile(256, 256, (g) => { g.fillStyle = "#3d3f47"; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${R() < .5 ? "0,0,0" : "255,255,255"},${R() * .06})`; g.fillRect(R() * 256, R() * 256, 2, 2); } }), [4, 40]);
  const route = new THREE.MeshStandardMaterial({ map: asph, roughness: .85 });
  stat(BOX(10, .1, o.zMax - o.zMin), route, 0, -.05, (o.zMax + o.zMin) / 2);
  const blanc = matC("#f2f2f2", .6), jaune = matC("#f0c020", .6);
  for (let z = o.zMin + 2; z < o.zMax; z += 6) stat(BOX(.18, .02, 3), blanc, 0, .01, z);
  for (const x of [-4.6, 4.6]) stat(BOX(.15, .02, o.zMax - o.zMin), jaune, x, .01, (o.zMax + o.zMin) / 2);
  // passage piéton
  for (let i = 0; i < 8; i++) stat(BOX(.7, .02, 3.2), blanc, -4 + i * 1.15, .012, 18);
  const trot = new THREE.MeshStandardMaterial({ map: tex(toile(128, 128, (g) => { g.fillStyle = "#b8b4ac"; g.fillRect(0, 0, 128, 128); g.strokeStyle = "rgba(0,0,0,.18)"; g.lineWidth = 2; for (let i = 0; i <= 128; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.moveTo(0, i); g.lineTo(128, i); g.stroke(); } }), [2, 40]), roughness: .9 });
  for (const s of [-1, 1]) { stat(BOX(4, .2, o.zMax - o.zMin), trot, s * 7, .1, (o.zMax + o.zMin) / 2); stat(BOX(.25, .22, o.zMax - o.zMin), matC("#8a8680", .8), s * 5.1, .11, (o.zMax + o.zMin) / 2); }
  stat(BOX(400, .1, 400), matC("#55585e", .95), 0, -.12, 0);
  // immeubles des deux côtés
  const facs = []; for (let i = 0; i < 9; i++) facs.push(texFacade(PAL[i], 4, 10, o.nuit, i, true));
  const toits = matC("#4a4a52", .8), corniche = matC("#e8e2d8", .7);
  for (const s of [-1, 1]) {
    let z = o.zMax;
    let k = s > 0 ? 3 : 0;
    while (z > o.zMin) {
      const larg = 7 + R() * 5, haut = 12 + R() * 22, prof = 9, f = facs[(k++) % facs.length];
      const m = new THREE.MeshStandardMaterial({ map: f.t, emissiveMap: f.e, emissive: 0xffffff, emissiveIntensity: o.nuit ? 1.2 : .25, roughness: .85 });
      f.t.repeat.set(1, haut / 30); f.e.repeat.set(1, haut / 30); f.t.wrapT = f.e.wrapT = THREE.RepeatWrapping; f.t.offset.y = f.e.offset.y = 1 - haut / 30;
      const x = s * (9 + prof / 2), zc = z - larg / 2;
      const geo = BOX(prof, haut, larg), mats = [m, m, toits, toits, m, m];
      const b = new THREE.Mesh(geo, mats); b.position.set(x, haut / 2, zc); b.castShadow = b.receiveShadow = true; scene.add(b);
      stat(BOX(.4, .5, larg + .2), corniche, s * 9.05, haut - .3, zc);
      stat(BOX(prof + .3, .3, larg + .3), corniche, x, haut + .15, zc);
      // auvent et enseigne
      const coul = choix(["#c8302a", "#2a7ac8", "#2a9a5a", "#e8a020", "#8a3ac8", "#e05a8a"]);
      const aw = new THREE.MeshStandardMaterial({ map: tex(toile(64, 32, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#f4f0e8" : coul; g.fillRect(i * 8, 0, 8, 32); } })), roughness: .8 });
      stat(BOX(1.6, .08, larg * .7), aw, s * 8.2, 3.2, zc, 0, 0, s * .35);
      const txt = o.enseignes[(k + (s > 0 ? 5 : 0)) % o.enseignes.length];
      const en = new THREE.Mesh(new THREE.PlaneGeometry(larg * .6, larg * .15), new THREE.MeshStandardMaterial({ map: texEnseigne(txt, "#141418", "#fff3c8"), emissive: 0xffffff, emissiveMap: texEnseigne(txt, "#000", "#ffd890"), emissiveIntensity: o.nuit ? 1.6 : .5 }));
      en.position.set(s * 8.96, 4.3, zc); en.rotation.y = -s * Math.PI / 2; scene.add(en);
      // détails de toit
      if (R() < .6) stat(BOX(2, 1.4, 2), matC("#8a8c94", .5, .3), x + (R() - .5) * 3, haut + 1, zc + (R() - .5) * 3);
      if (R() < .4) { stat(new THREE.CylinderGeometry(1, 1, 2, 12), matC("#7a5a3a", .8), x, haut + 2.4, zc); stat(new THREE.ConeGeometry(1.1, .8, 12), matC("#5a3a2a", .8), x, haut + 3.8, zc); }
      z -= larg + .2;
    }
  }
  // gratte-ciel au loin
  const loin = texFacade("#5a6a88", 8, 30, o.nuit, 99, false);
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2, r = 90 + R() * 60, h = 40 + R() * 80;
    const m = new THREE.MeshStandardMaterial({ map: loin.t, emissiveMap: loin.e, emissive: 0xffffff, emissiveIntensity: o.nuit ? 1 : .15, roughness: .6, metalness: .3, color: C(choix(["#cfd8e8", "#a8b8d0", "#e8dcc8", "#9ab0c8"])) });
    const b = new THREE.Mesh(BOX(14 + R() * 10, h, 14 + R() * 10), m); b.position.set(Math.sin(a) * r, h / 2, Math.cos(a) * r - 30); scene.add(b);
  }
  // lampadaires, arbres, feux
  const fonte = matC("#2a2c32", .5, .5), lampe = matLum(0xfff0c0, o.nuit ? 3 : 1.2);
  for (let z = o.zMax - 4; z > o.zMin + 2; z -= 12) for (const s of [-1, 1]) {
    stat(new THREE.CylinderGeometry(.08, .12, 6, 8), fonte, s * 5.6, 3, z); stat(BOX(1.4, .1, .14), fonte, s * 5.0, 6, z); stat(BOX(.5, .14, .3), lampe, s * 4.4, 5.92, z);
    VILLE.lampes.push(V(s * 4.4, 5.8, z));
  }
  const tronc = matC("#6a4a32", .9), feuil = [matC("#4a8a3a", .8), matC("#5a9a42", .8), matC("#3a7a3a", .8)];
  for (let z = o.zMax - 10; z > o.zMin + 2; z -= 12) for (const s of [-1, 1]) {
    stat(BOX(.3, 2.4, .3), tronc, s * 7.6, 1.3, z); const f = choix(feuil);
    stat(BOX(1.8, 1.4, 1.8), f, s * 7.6, 3, z); stat(BOX(1.2, 1, 1.2), f, s * 7.6, 4, z); stat(BOX(.4, .2, 2), matC("#5a4a3a", .9), s * 7.6, .25, z);
  }
  // bancs, poubelles, bouche à incendie
  for (let z = o.zMax - 7; z > o.zMin + 4; z -= 18) for (const s of [-1, 1]) { stat(BOX(.5, .1, 2), matC("#8a5a32", .8), s * 8, .7, z); stat(BOX(.1, .5, 2), matC("#8a5a32", .8), s * 8.25, 1, z); stat(new THREE.CylinderGeometry(.3, .26, .9, 10), matC("#2a6a3a", .6), s * 6, .65, z + 4); }
  for (const s of [-1, 1]) { stat(new THREE.CylinderGeometry(.1, .1, 4.5, 8), fonte, s * 5.5, 2.4, 20); stat(BOX(.36, 1, .3), fonte, s * 5.5, 4.4, 20.2); for (let i = 0; i < 3; i++) stat(new THREE.SphereGeometry(.1, 8, 6), matLum([0xff3030, 0xffb020, 0x30ff60][i], i === 2 ? 2 : .25), s * 5.5, 4.75 - i * .3, 20.37); }
  if (o.place) construirePlace(o);
  for (const a of (o.affiches || [])) { const p = new THREE.Mesh(new THREE.PlaneGeometry(a.w, a.h), new THREE.MeshStandardMaterial({ map: a.tex, emissive: 0xffffff, emissiveMap: a.tex, emissiveIntensity: o.nuit ? .9 : .35, roughness: .5 })); p.position.set(a.x, a.y, a.z); p.rotation.y = a.ry || 0; scene.add(p);
    stat(BOX(a.w + .4, a.h + .4, .2), fonte, a.x - Math.sin(a.ry || 0) * .12, a.y, a.z - Math.cos(a.ry || 0) * .12, 0, a.ry || 0, 0); }
  figeStatique();
}
function construirePlace(o) {
  const zc = o.zMin - 16;
  VILLE.place = V(0, 0, zc);
  const dalle = new THREE.MeshStandardMaterial({ map: tex(toile(256, 256, (g) => { g.fillStyle = "#d8cfc0"; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? "#cfc4b2" : "#e2d9ca"; g.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); } }), [10, 10]), roughness: .9 });
  stat(new THREE.CylinderGeometry(30, 30, .16, 64), dalle, 0, .02, zc);
  const pierre = matC("#c8c0b0", .7);
  stat(new THREE.CylinderGeometry(4.2, 4.4, .8, 40), pierre, 0, .4, zc);
  stat(new THREE.CylinderGeometry(3.8, 3.8, .82, 40), matC("#3a7ab8", .1, .2), 0, .42, zc);
  stat(new THREE.CylinderGeometry(.6, .8, 2.2, 16), pierre, 0, 1.4, zc); stat(new THREE.CylinderGeometry(1.6, 1.2, .3, 24), pierre, 0, 2.5, zc);
  VILLE.fontaine = V(0, 2.7, zc);
  // statue sur socle derrière
  stat(BOX(3, 3, 3), pierre, 0, 1.5, zc - 14);
  const bronze = matC("#7a6a4a", .4, .6);
  stat(BOX(1.2, 1.6, .7), bronze, 0, 4.3, zc - 14); stat(BOX(.9, .9, .9), bronze, 0, 5.6, zc - 14); stat(BOX(.4, 1.5, .4), bronze, .8, 5.3, zc - 14, 0, 0, -2.4);
  stat(BOX(.45, 1.4, .45), bronze, -.3, 2.9 + .4, zc - 14); stat(BOX(.45, 1.4, .45), bronze, .3, 2.9 + .4, zc - 14);
  // immeubles autour de la place
  const f = texFacade("#e8dcc8", 6, 12, o.nuit, 55, true);
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (.25 + i / 8 * 1.5), r = 36, h = 18 + R() * 14;
    const m = new THREE.MeshStandardMaterial({ map: f.t, emissiveMap: f.e, emissive: 0xffffff, emissiveIntensity: o.nuit ? 1.2 : .25, color: C(PAL[i % PAL.length]) });
    const b = new THREE.Mesh(BOX(16, h, 10), m); b.position.set(Math.sin(a) * r, h / 2, zc + Math.cos(a) * r); b.rotation.y = a; b.castShadow = b.receiveShadow = true; scene.add(b);
  }
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; stat(BOX(.3, 2.4, .3), matC("#6a4a32", .9), Math.sin(a) * 18, 1.2, zc + Math.cos(a) * 18); stat(BOX(2, 1.8, 2), matC("#4a8a3a", .8), Math.sin(a) * 18, 3.2, zc + Math.cos(a) * 18); }
}

// une ruelle sombre (décor séparé, centré en c)
export function construireRuelle(c, nuit = true) {
  const mur = new THREE.MeshStandardMaterial({ map: tex(toile(256, 256, (g) => { g.fillStyle = "#6a4a40"; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) for (let i = 0; i < 8; i++) { g.fillStyle = `hsl(12,${25 + hash(i * 9 + j) * 15}%,${26 + hash(i + j * 7) * 10}%)`; g.fillRect(i * 32 + (j % 2) * 16, j * 16, 30, 14); } }), [4, 4]), roughness: .95 });
  for (const s of [-1, 1]) stat(BOX(1, 14, 30), mur, c.x + s * 3.4, 7, c.z);
  stat(BOX(8, 14, 1), mur, c.x, 7, c.z - 15);
  stat(BOX(7, .1, 30), matC("#2e2e34", .9), c.x, .02, c.z);
  // bennes, cartons, tuyaux, escaliers de secours
  stat(BOX(1.6, 1.2, 2.6), matC("#2a6a4a", .5, .3), c.x - 2.2, .6, c.z - 6); stat(BOX(1.7, .1, 2.7), matC("#1a4a3a", .5), c.x - 2.2, 1.25, c.z - 6, 0, 0, .1);
  for (let i = 0; i < 5; i++) stat(BOX(.7, .6, .7), matC("#a8824a", .9), c.x + 2.2 - (i % 2) * .4, .3 + Math.floor(i / 2) * .6, c.z - 2 - i * .5, 0, i * .4, 0);
  for (const s of [-1, 1]) { stat(new THREE.CylinderGeometry(.1, .1, 14, 8), matC("#555", .4, .6), c.x + s * 2.8, 7, c.z - 3 + s * 4); for (let y = 4; y < 13; y += 3) { stat(BOX(1.2, .08, 3), matC("#222", .5, .6), c.x + s * 2.3, y, c.z + s * 2); stat(BOX(.05, .8, 3), matC("#222", .5, .6), c.x + s * 1.75, y + .4, c.z + s * 2); } }
  stat(BOX(.6, .3, .3), matLum(0xffcf80, 2), c.x + 2.8, 4, c.z - 8);
  stat(BOX(1.4, .8, .05), matLum(0xff3a8a, nuit ? 2.2 : 1), c.x - 2.86, 5, c.z + 3, 0, Math.PI / 2, 0);
}

// pluie instanciée : t_monde permet de la figer
export function pluie(n = 1200) {
  const m = instances(new THREE.BoxGeometry(.02, .5, .02), new THREE.MeshBasicMaterial({ color: 0xbfd4ff, transparent: true, opacity: .45 }), n, false);
  VILLE.pluie = m; return m;
}
export function posePluie(tm, centre, r = 14, n = 1200, vit = 18, inclin = .1) {
  const m = VILLE.pluie; if (!m) return;
  for (let i = 0; i < n; i++) {
    const x = centre.x + (hash(i * 3.1) - .5) * 2 * r, z = centre.z + (hash(i * 7.7) - .5) * 2 * r, h = 18;
    const y = ((hash(i * 5.3) * h - tm * vit) % h + h) % h;
    poseInst(m, x + y * inclin, y, z, 1, 0, 0, inclin);
  }
}
