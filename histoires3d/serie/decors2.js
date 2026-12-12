// Décors extérieurs et de survie : toits inondés, forêt, téléphérique, montagne, centre commercial, parking, mer, bunker, désert, grotte.
import { THREE, V, scene, toile, tex, matC, matLum, bloc, pivot, stat, BOX, lumiere, hash, clamp, lerp, lisse, NA, NN, C, lueur, RoundedBoxGeometry, ambiance } from "../moteur3d/moteur.js";
import { DECORS, ALIAS, AMB, mur, texSol, matTex, piece, val, vacille, texCache, L } from "./decors.js";
import { G, dyn, MAT, table, chaise, porte, fenetre, texPanneau, texte, objet, Animal } from "./objets.js";

AMB.orage = ambiance({ haut: 0x2a3038, mil: 0x4a5460, hor: 0x6a7480, soleil: 0x8090a0, sd: [.2, .95, -.3], nuages: 1, brume: 0x56606a, bp: [25, 170], hemi: [0xb8c4d4, 0x3a3a40, 1.5], cle: [0xd0d8e8, 1.5], contre: [0x90a0b8, 1.0], expo: 1.2 });
AMB.neige = ambiance({ haut: 0x6a7a90, mil: 0xa8b4c4, hor: 0xd8e0e8, soleil: 0xe8f0ff, sd: [.2, .95, -.3], nuages: 1, brume: 0xc0c8d4, bp: [15, 120], hemi: [0xe0e8f8, 0x6a6a7a, 1.3], cle: [0xe8f0ff, 1.2], contre: [0xb0c0d8, .8], expo: 1.05 });
AMB.aube = ambiance({ haut: 0x3a5a9a, mil: 0xd8a8a8, hor: 0xffd0a0, soleil: 0xffe0b0, sd: [.5, .12, -1], nuages: .4, brume: 0xe0c0b0, bp: [40, 250], hemi: [0xffe0d0, 0x6a5a5a, 1.3], cle: [0xffd8b0, 2.2], contre: [0xffa080, 1.2], expo: 1.05 });
AMB.desertJour = ambiance({ haut: 0x2a70d8, mil: 0x90c0f0, hor: 0xf8e8c8, soleil: 0xfff0c0, sd: [.2, .7, -1], nuages: .1, brume: 0xf0dcb0, bp: [60, 300], hemi: [0xfff0d8, 0xb08a5a, 1.5], cle: [0xfff0d0, 3.0], contre: [0xffd0a0, .8], expo: 1.0 });
AMB.grotte = ambiance({ haut: 0, mil: 0x050606, hor: 0x0a0c0c, soleil: 0, nuages: 0, brume: 0x060808, bp: [6, 40], hemi: [0x506070, 0x101010, .6], cle: [0x8090a0, .45], contre: [0x405060, .3], expo: 1.6 });
AMB.mall = ambiance({ haut: 0x3a4a5a, mil: 0x8a9aaa, hor: 0xc8d0d8, soleil: 0xffffff, sd: [.2, .95, -.3], nuages: 0, brume: 0xb0b8c0, bp: [30, 160], hemi: [0xf0f4ff, 0x7a7a80, 1.4], cle: [0xfff8f0, 1.4], contre: [0xd0e0ff, .6], expo: 1.0 });

// ---------- eau animée ----------
function eau(O, w, d, coul = 0x3a6a8a, seg = 48, opa = .92) {
  const geo = new THREE.PlaneGeometry(w, d, seg, seg); geo.rotateX(-Math.PI / 2);
  const m = new THREE.MeshStandardMaterial({ color: coul, roughness: .42, metalness: .15, transparent: opa < 1, opacity: opa });
  const mesh = new THREE.Mesh(geo, m); mesh.position.set(O.x, 0, O.z); mesh.receiveShadow = true; scene.add(mesh);
  const P0 = geo.attributes.position.array.slice();
  return { mesh, maj(t, h, amp = .08, freq = .6) { mesh.position.y = h; const p = geo.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const x = P0[i], z = P0[i + 2]; p[i + 1] = Math.sin(x * freq + t * 1.3) * amp + Math.sin(z * freq * 1.3 - t * 1.1) * amp * .8 + Math.sin((x + z) * freq * 2.1 + t * 2.3) * amp * .3; } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); } };
}
function arbre(x, z, k = 1, coul = "#2f6a2a", sapin = false) {
  stat(new THREE.CylinderGeometry(.18 * k, .26 * k, 2.6 * k, 7), MAT.boisF, x, 1.3 * k, z);
  if (sapin) for (let i = 0; i < 3; i++) stat(new THREE.ConeGeometry((1.5 - i * .4) * k, 1.8 * k, 7), matC(coul, .85), x, (2.4 + i * 1.1) * k, z);
  else for (let i = 0; i < 4; i++) stat(new RoundedBoxGeometry(1.8 * k, 1.5 * k, 1.8 * k, 2, .35 * k), matC(coul, .85), x + (hash(i + x) - .5) * k, (3 + hash(i * 3 + z) * 1.2) * k, z + (hash(i * 7 + x) - .5) * k, hash(i) * 2, hash(i + 1) * 2, 0);
}
function immeubleSimple(x, z, w, h, d, coul, nuit) {
  const t = tex(toile(128, 256, (g) => { g.fillStyle = coul; g.fillRect(0, 0, 128, 256); for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) { g.fillStyle = nuit && hash(i * 7 + j * 13 + x) > .7 ? "#ffd890" : "#3a4a5a"; g.fillRect(8 + i * 30, 10 + j * 31, 20, 20); } }));
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 6, h / 12);
  const m = new THREE.Mesh(BOX(w, h, d), [new THREE.MeshStandardMaterial({ map: t, roughness: .9 }), new THREE.MeshStandardMaterial({ map: t, roughness: .9 }), matC("#4a4a50", .9), matC("#4a4a50", .9), new THREE.MeshStandardMaterial({ map: t, roughness: .9 }), new THREE.MeshStandardMaterial({ map: t, roughness: .9 })]);
  m.position.set(x, h / 2, z); m.castShadow = m.receiveShadow = true; scene.add(m);
}

// ===== toits d'une ville inondée =====
DECORS.toits = (O) => {
  // toit principal (8 x 8) à 6 m de haut, entouré d'autres immeubles
  stat(BOX(8, 6, 8), matC("#c8b8a0", .9), O.x, 3, O.z); stat(BOX(8.2, .2, 8.2), matC("#7a7a80", .9), O.x, 6.1, O.z);
  for (const [x, z, w, d] of [[0, -4, 8.2, .2], [0, 4, 8.2, .2], [-4, 0, .2, 8.2], [4, 0, .2, 8.2]]) stat(BOX(w, .5, d), matC("#9a9aa0", .9), O.x + x, 6.45, O.z + z);
  stat(BOX(1.4, 1.2, 1.4), matC("#8a8a90", .8), O.x - 2.4, 6.8, O.z - 2.4); stat(BOX(1.0, 1.4, 1.0), MAT.metal, O.x + 2.6, 6.9, O.z - 2.6);
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28 + .3, r = 16 + hash(i) * 10; immeubleSimple(O.x + Math.cos(a) * r, O.z + Math.sin(a) * r, 6 + hash(i + 1) * 5, 5 + hash(i + 2) * 14, 6 + hash(i + 3) * 4, ["#c8a888", "#a8b8c8", "#d8c8a8", "#b0a090"][i % 4], false); }
  // clocher au loin
  stat(BOX(3, 16, 3), matC("#b8a890", .9), O.x + 10, 8, O.z - 34); const fl = new THREE.Mesh(new THREE.ConeGeometry(2.4, 5, 4), matC("#5a4a4a", .8)); fl.position.set(O.x + 10, 18.5, O.z - 34); fl.rotation.y = Math.PI / 4; scene.add(fl);
  const cloche = new THREE.Mesh(BOX(1.2, 1.2, .2), matLum(0xffd080, 2.5)); cloche.position.set(O.x + 10, 13.5, O.z - 32.4); scene.add(cloche);
  const E = eau(O, 160, 160, 0x5a5a40, 60, .95);
  const sos = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 2.2).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: texPanneau("SOS", "#f4f0e8", "#c82a2a", 512, 250, 200) })); sos.position.set(O.x + .8, 6.22, O.z + 1.4); scene.add(sos);
  const barque = dyn(G()); bloc(barque, 1.3, .45, 3, matC("#8a5a3a", .7), 0, .2, 0, .15); bloc(barque, 1.1, .1, 2.6, matC("#6a4a2a", .7), 0, .38, 0, .05); bloc(barque, 1.15, .06, .3, MAT.bois, 0, .45, .4, .02);
  const helico = dyn(G()); bloc(helico, 1.6, 1.4, 3.4, matC("#d83a2a", .4), 0, 0, 0, .5); bloc(helico, .3, .3, 3, matC("#d83a2a", .4), 0, .3, -3, .1); const rot = pivot(helico, 0, .9, 0); bloc(rot, 7, .06, .25, MAT.noir, 0, 0, 0, .02); bloc(rot, .25, .06, 7, MAT.noir, 0, 0, 0, .02);
  return {
    slots: { toit: [0, 0, 0, "debout", 6.2], bord: [0, 3.2, 0, "debout", 6.2], coin: [-2.2, 1.5, .8, "debout", 6.2], centre: [.6, -.8, 2.6, "debout", 6.2], assis: [-1.2, -.4, .6, "sol", 5.55], barque: [0, 6.3, 0, "debout", 5.35], barqueAssis: [.2, 7.1, 0, "sol", 4.72] },
    cams: [[[7, 9.5, 11], [0, 6.2, 0]], [[0, 7.8, 6.5], [0, 6.6, 0]], [[-2, 7.2, -3], [4, 4, 14]], [[3.5, 7.6, 11.5], [0, 5.4, 6.6]], [[0, 7, 4], [10, 12, -34]]],
    box: [-60, 60, -60, 60, .6, 40],
    amb: o => o.nuit ? AMB.nuitExt : AMB.orage,
    maj(t, lt, o) {
      const h = val(o.inonde ?? .55, o.__u) * 8; E.maj(t, h - 1.5, o.tempete ? .25 : .1, .35);
      sos.visible = !!o.sos;
      if (o.barque !== undefined) { barque.visible = true; const b = val(o.barque, o.__u); barque.position.set(O.x + lerp(-6, 0, b), h - 1.45 + Math.sin(t * 1.5) * .05, O.z + 6.5 + lerp(4, 0, b)); barque.rotation.set(Math.sin(t) * .03, .4 * (1 - b), Math.sin(t * 1.3) * .04); }
      if (o.helico !== undefined) { helico.visible = true; const u = val(o.helico, o.__u); helico.position.set(O.x + lerp(-40, 40, u), 22, O.z - 15); helico.rotation.y = Math.PI / 2; rot.rotation.y = t * 40; }
      if (o.nuit) { lumiere(V(O.x + 10, 13.5, O.z - 31), 0xffc070, 20, 30); lueur(V(O.x + 10, 13.5, O.z - 32.2), 0xffc070, .8, 4); lumiere(L(O, 2, 9, 6), 0x8aa0e0, 10, 16); }
      if (o.barque !== undefined) lumiere(L(O, 2, h + 2.5, 9), o.nuit ? 0x8aa0e0 : 0xd0d8e8, 8, 10);
    },
  };
};

// ===== forêt =====
DECORS.foret = (O) => {
  stat(BOX(140, .1, 140), matTex(texSol("herbe", "#3a5a2a"), [30, 30]), O.x, -.05, O.z);
  const pos = [];
  for (let i = 0; i < 120; i++) { const a = hash(i) * 6.28, r = 3.5 + hash(i + 50) * 40; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x) < 1.6 && z > -14 && z < 6) continue; arbre(O.x + x, O.z + z, .9 + hash(i + 9) * .7, ["#2f5a2a", "#3a6a2a", "#2a4a24"][i % 3], i % 3 === 0); pos.push([x, z]); }
  for (let i = 0; i < 60; i++) stat(new THREE.SphereGeometry(.4 + hash(i) * .4, 7, 5), matC("#2a5a24", .9), O.x + (hash(i + 3) - .5) * 30, .2, O.z + (hash(i + 7) - .5) * 30);
  // croix gravées sur des troncs proches
  const croix = [[1.9, -2], [-2.1, -5], [2.2, -8], [-1.8, 1.2], [2.0, -11]].map(([x, z], i) => { stat(new THREE.CylinderGeometry(.25, .3, 4, 8), MAT.boisF, O.x + x, 2, O.z + z); const c = new THREE.Mesh(new THREE.PlaneGeometry(.4, .4), new THREE.MeshStandardMaterial({ map: tex(toile(64, 64, (g) => { g.clearRect(0, 0, 64, 64); g.strokeStyle = i > 1 ? "#4a6a2a" : "#e8d8b0"; g.lineWidth = 9; g.beginPath(); g.moveTo(10, 10); g.lineTo(54, 54); g.moveTo(54, 10); g.lineTo(10, 54); g.stroke(); })), transparent: true })); c.position.set(O.x + x - Math.sign(x) * .26, 1.5, O.z + z); c.rotation.y = x > 0 ? -Math.PI / 2 : Math.PI / 2; scene.add(c); return c; });
  const grav = new THREE.Mesh(new THREE.PlaneGeometry(.6, .3), new THREE.MeshStandardMaterial({ map: tex(toile(128, 64, (g) => { g.clearRect(0, 0, 128, 64); texte(g, "BRAVO.", 64, 34, 34, "#e8d8b0"); })), transparent: true })); grav.position.set(O.x + 1.64, 1.6, O.z - 8); grav.rotation.y = -Math.PI / 2; scene.add(grav);
  const E = eau(V(O.x + 4.5, 0, O.z - 4), 3, 40, 0x4a7a8a, 20, .9); E.mesh.rotation.y = 0;
  return {
    slots: { sentier: [0, 0, Math.PI, "debout"], sentier2: [.6, -1.2, Math.PI, "debout"], sentier3: [-.6, -1.8, Math.PI, "debout"], arbre: [1.4, -2, -Math.PI / 2, "debout"], riviere: [3, -4, Math.PI / 2, "debout"], loin: [0, -12, 0, "debout"] },
    cams: [[[2.5, 1.7, 5], [0, 1.2, -3]], [[0, 1.4, -6], [0, 1.2, 1]], [[-.4, 1.6, 0], [1.8, 1.5, -2]], [[0, 3.5, 4], [0, 0, -6]], [[1.5, 1.5, 0], [4.5, .3, -8]]],
    box: [-1.4, 1.4, -14, 8, .3, 6],
    amb: o => o.nuit ? AMB.nuitExt : o.soir ? AMB.soirExt : o.brume ? AMB.brumeNuit : AMB.jourExt,
    maj(t, lt, o) { const n = o.croix || 0; croix.forEach((c, i) => c.visible = i < n); grav.visible = !!o.bravo; E.mesh.visible = !!o.riviere; if (o.riviere) E.maj(t, .05, .03, 1.5); if (o.nuit) lumiere(L(O, 0, 3, 2), 0x6080d0, 3, 12); },
  };
};

// ===== téléphérique : cabine (intérieur) =====
DECORS.telepherique = (O) => {
  const W = 2.6, D = 2.2, H = 2.3;
  mur(new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2), matC("#3a3a40", .8), O.x, 0, O.z);
  mur(new THREE.PlaneGeometry(W, D).rotateX(Math.PI / 2), matC("#c8c8cc", .6), O.x, H, O.z);
  const paroi = matC("#c83a2a", .5);
  const neigeT = tex(toile(512, 256, (g, w, h) => { const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#6a7888"); d.addColorStop(1, "#c8d0d8"); g.fillStyle = d; g.fillRect(0, 0, w, h); g.fillStyle = "#e8eef4"; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 32) g.lineTo(x, h * .55 + Math.sin(x * .05) * 30 + hash(x) * 30); g.lineTo(w, h); g.fill(); }));
  neigeT.wrapS = THREE.RepeatWrapping;
  const vitM = new THREE.MeshBasicMaterial({ map: neigeT, color: 0xc0c8d0 });
  for (const [x, z, ry, Lg] of [[0, -D / 2, 0, W], [0, D / 2, Math.PI, W], [-W / 2, 0, Math.PI / 2, D], [W / 2, 0, -Math.PI / 2, D]]) {
    mur(new THREE.PlaneGeometry(Lg, .9), paroi, O.x + x, .45, O.z + z, ry); mur(new THREE.PlaneGeometry(Lg, .25), paroi, O.x + x, H - .12, O.z + z, ry);
    mur(new THREE.PlaneGeometry(Lg, 1.15), vitM, O.x + x * 1.01, 1.47, O.z + z * 1.01, ry);
  }
  for (const s of [-1, 1]) { bloc(scene, .5, .45, D - .3, matC("#2a2a30", .7), O.x + s * (W / 2 - .3), .22, O.z, .05); stat(BOX(.04, .04, D), MAT.metal, O.x + s * .5, 2.0, O.z); }
  const givre = new THREE.Mesh(new THREE.PlaneGeometry(W, 1.15), new THREE.MeshBasicMaterial({ map: tex(toile(256, 128, (g) => { const r = g.createRadialGradient(128, 64, 30, 128, 64, 140); r.addColorStop(0, "rgba(255,255,255,0)"); r.addColorStop(1, "rgba(235,245,255,.85)"); g.fillStyle = r; g.fillRect(0, 0, 256, 128); })), transparent: true, depthWrite: false })); givre.position.set(O.x, 1.47, O.z - D / 2 + .02); scene.add(givre);
  return {
    slots: { banc1: [-1.0, -.45, Math.PI / 2, "assis", -.2], banc2: [-1.0, .45, Math.PI / 2, "assis", -.2], banc3: [1.0, -.45, -Math.PI / 2, "assis", -.2], banc4: [1.0, .45, -Math.PI / 2, "assis", -.2], centre: [0, 0, 0, "debout"], vitre: [0, -.6, Math.PI, "debout"], dos1: [-.18, 0, -Math.PI / 2, "sol"], dos2: [.18, 0, Math.PI / 2, "sol"] },
    cams: [[[0, 1.8, 1.0], [0, 1.0, -.6]], [[-.9, 1.7, -.9], [.6, 1.0, .6]], [[.9, 1.4, .9], [-.6, 1.1, -.4]]],
    box: [-2.6, 2.6, -2.4, 2.4, .5, 2.4],
    amb: o => o.aube ? AMB.aube : AMB.neige,
    maj(t, lt, o) { neigeT.offset.x = Math.sin(t * .2) * .02; givre.visible = !!o.givre; const k = o.lampe ? 1 : 0; if (k) lumiere(L(O, 0, 1.9, 0), 0xfff0d0, 2.5, 4); lumiere(L(O, 0, 2.1, 0), 0xd0e0ff, o.lampe ? 1 : 2.5, 4); },
  };
};

// ===== montagne : la cabine suspendue dans la tempête =====
DECORS.montagne = (O) => {
  for (let i = 0; i < 9; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(14 + hash(i) * 10, 22 + hash(i + 3) * 16, 6), matC(i % 2 ? "#e8eef4" : "#d0d8e0", .9)); c.position.set(O.x + (i - 4) * 18, -6, O.z - 40 - hash(i + 5) * 30); c.castShadow = true; scene.add(c); }
  for (let i = 0; i < 40; i++) { const x = (hash(i) - .5) * 80, z = -10 - hash(i + 9) * 30; stat(new THREE.ConeGeometry(1.2, 4, 6), matC("#2a4a3a", .9), O.x + x, -18 + 2, O.z + z); }
  stat(BOX(200, .2, 200), matC("#e8eef4", .95), O.x, -18, O.z - 20);
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 200, 6), MAT.noir); cable.rotation.z = Math.PI / 2 - .12; cable.position.set(O.x, 9, O.z); scene.add(cable);
  stat(BOX(1.2, 30, 1.2), MAT.metal, O.x + 30, -3, O.z); stat(BOX(6, .6, .6), MAT.metal, O.x + 30, 12.5, O.z);
  const cab = new THREE.Group(); scene.add(cab); cab.position.set(O.x, 4.6, O.z); bloc(cab, 2.6, 2.3, 2.2, matC("#c83a2a", .5), 0, 0, 0, .15);
  const v = new THREE.Mesh(BOX(2.62, 1.0, 2.22), new THREE.MeshStandardMaterial({ color: 0x8aa0b8, roughness: .1, metalness: .3 })); v.position.y = .25; cab.add(v);
  stat(BOX(.1, 3.2, .1), MAT.metal, O.x, 7.5, O.z); bloc(cab, .6, .3, .6, MAT.metal, 0, 1.3, 0, .05);
  const helico = dyn(G()); bloc(helico, 1.6, 1.4, 3.4, matC("#d83a2a", .4), 0, 0, 0, .5); bloc(helico, .3, .3, 3, matC("#d83a2a", .4), 0, .3, -3, .1); const rot = pivot(helico, 0, .9, 0); bloc(rot, 7, .06, .25, MAT.noir, 0, 0, 0, .02);
  return {
    cabine: cab,
    slots: { cabine: [0, 0, 0] },
    cams: [[[-6, 3, 12], [0, 5, 0]], [[0, 1, 7], [0, 5.5, 0]], [[8, 6, 6], [0, 4.5, 0]]],
    box: [-80, 80, -80, 80, -15, 40],
    amb: o => o.aube ? AMB.aube : AMB.neige,
    maj(t, lt, o) { cab.rotation.z = Math.sin(t * 1.4) * (o.tempete ? .06 : .015); cab.position.y = 4.6 + Math.sin(t * 1.1) * .03; if (o.helico !== undefined) { helico.visible = true; const u = val(o.helico, o.__u); helico.position.set(O.x + lerp(-30, -4, u), 8 + lerp(4, 0, u), O.z - 3); helico.rotation.y = Math.PI / 2; rot.rotation.y = t * 40; } },
  };
};

// ===== centre commercial =====
DECORS.mall = (O) => {
  const W = 14, D = 30, H = 8;
  mur(new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2), matTex(texSol("carreaux", "#e0dcd4", "#c8c4bc"), [7, 15], .3), O.x, 0, O.z);
  mur(new THREE.PlaneGeometry(W, D).rotateX(Math.PI / 2), matC("#e8e8ec", .6), O.x, H, O.z);
  stat(BOX(4, .3, 22), matC("#d8d8dc", .5), O.x - 5, 4, O.z); stat(BOX(4, .3, 22), matC("#d8d8dc", .5), O.x + 5, 4, O.z);
  for (const s of [-1, 1]) stat(BOX(.05, 1, 22), new THREE.MeshPhysicalMaterial({ color: 0xd8f0ff, transparent: true, opacity: .3 }), O.x + s * 3, 4.65, O.z);
  const ENS = ["SPORT", "MODE", "JOUETS", "SUPÉRETTE", "LIVRES", "CAFÉ", "CINÉ", "OPTIQUE"];
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (const y of [0, 4.15]) {
    const z = O.z - 9 + i * 6, x = O.x + s * 7, k = (i + (s > 0 ? 4 : 0) + (y ? 2 : 0)) % ENS.length;
    mur(new THREE.PlaneGeometry(5.6, 3.5), new THREE.MeshStandardMaterial({ color: 0x9ab0c0, roughness: .05, metalness: .4, emissive: 0x405060, emissiveIntensity: .4 }), x, y + 1.9, z, -s * Math.PI / 2);
    const e = new THREE.Mesh(new THREE.PlaneGeometry(3.6, .6), new THREE.MeshBasicMaterial({ map: texPanneau(ENS[k], "#1a1a20", ["#ffd84a", "#ff6a8a", "#6ad8ff", "#8aff8a"][k % 4], 512, 90, 64), toneMapped: false })); e.position.set(x - s * .02, y + 3.85, z); e.rotation.y = -s * Math.PI / 2; scene.add(e);
  }
  // escalator
  const esc = new THREE.Mesh(BOX(1.4, .3, 9), matC("#8a8a90", .4, .6)); esc.position.set(O.x + 1, 2, O.z - 2); esc.rotation.x = -.46; esc.castShadow = true; scene.add(esc);
  for (const s of [-1, 1]) { const r = new THREE.Mesh(BOX(.12, 1.0, 9.2), matC("#e8e8ec", .3)); r.position.set(O.x + 1 + s * .76, 2.6, O.z - 2); r.rotation.x = -.46; scene.add(r); }
  const marches = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(BOX(1.3, .05, .6), matC("#5a5a60", .4, .6)); scene.add(m); marches.push(m); }
  for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(BOX(2, .08, 2), matLum(0xfff8f0, 1.3)); p.position.set(O.x + (i % 2 ? 2 : -2), H - .05, O.z - 12 + i * 5); scene.add(p); }
  // portes vitrées sur le brouillard
  mur(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ color: 0xc8ccd0, transparent: true, opacity: .8, depthWrite: false }), O.x, H / 2, O.z - D / 2, 0); mur(new THREE.PlaneGeometry(60, 30), new THREE.MeshBasicMaterial({ color: 0xc8ccd0 }), O.x, 10, O.z - D / 2 - 8, 0); stat(BOX(40, .1, 10), matC("#8a8a90", .9), O.x, -.05, O.z - D / 2 - 4); mur(new THREE.PlaneGeometry(W, H), matC("#d8d8dc", .8), O.x, H / 2, O.z + D / 2, Math.PI);
  for (let i = -3; i <= 3; i++) stat(BOX(.1, 3.2, .1), MAT.noir, O.x + i * 1.6, 1.6, O.z - D / 2 + .05);
  for (let i = 0; i < 6; i++) { plante2(O.x + (i % 2 ? 3.5 : -3.5), O.z - 10 + i * 4); }
  function plante2(x, z) { stat(BOX(.9, .6, .9), matC("#6a5a4a", .8), x, .3, z); stat(new THREE.SphereGeometry(.7, 8, 6), matC("#3a7a3a", .8), x, 1.1, z); }
  return {
    slots: { centre: [0, 2, Math.PI, "debout"], escalator: [1, 1.5, Math.PI, "debout"], vitrine: [-5.2, -3, Math.PI / 2, "debout"], portes: [0, -12.5, Math.PI, "debout"], dehors: [0, -17, 0, "debout"], banc: [-3, 4, 0, "sol"] },
    cams: [[[4, 3.5, 12], [-1, 1.5, -6]], [[-3, 1.6, 6], [1, 1.6, -3]], [[0, 1.6, -9], [0, 1.6, -16]], [[5, 6.5, 6], [-2, 1, -4]]],
    box: [-6.5, 6.5, -14.5, 14.5, .3, 7.5],
    amb: () => AMB.mall,
    maj(t, lt, o) { marches.forEach((m, i) => { const u = ((i / 14) + t * .05) % 1; m.position.set(O.x + 1, .05 + u * 4.1, O.z + 2.1 - u * 8.3); }); if (o.ombre) {} },
  };
};

// ===== parking de nuit dans le brouillard =====
DECORS.parking = (O) => {
  stat(BOX(120, .1, 120), matTex(texSol("beton", "#3a3a40"), [30, 30]), O.x, -.05, O.z);
  const bl = matC("#e8e8e8", .6); for (let i = -6; i <= 6; i++) for (const z of [-6, 6]) stat(BOX(.12, .02, 4.5), bl, O.x + i * 2.6, .01, O.z + z);
  for (let i = 0; i < 8; i++) { const x = (i % 4 - 1.5) * 9, z = i < 4 ? -9 : 9; stat(new THREE.CylinderGeometry(.08, .1, 6, 6), MAT.metal, O.x + x, 3, O.z + z); stat(BOX(.8, .15, .4), matLum(0xffe0a0, 1.6), O.x + x, 6, O.z + z); }
  for (let i = 0; i < 6; i++) { const v = G(); bloc(v, 1.9, .7, 4.2, matC(["#5a6a7a", "#7a3a3a", "#3a4a3a"][i % 3], .4, .3), 0, .6, 0, .12); bloc(v, 1.7, .6, 2.2, matC("#2a3a4a", .2, .3), 0, 1.2, -.2, .1); v.position.set(O.x + (i - 2.5) * 2.6, 0, O.z - 6.5); }
  return {
    slots: { a: [-6, 2, Math.PI / 2, "debout"], b: [6, 2, -Math.PI / 2, "debout"], centre: [0, 2, 0, "debout"], a2: [-.7, 2, Math.PI / 2, "debout"], b2: [.7, 2, -Math.PI / 2, "debout"] },
    cams: [[[0, 1.8, 10], [0, 1.2, 0]], [[-8, 1.5, 4], [6, 1.3, 1]], [[0, 7, 9], [0, 0, 0]]],
    box: [-50, 50, -50, 50, .3, 20],
    amb: () => AMB.brumeNuit,
    maj(t, lt, o) { for (let i = 0; i < 8; i++) lumiere(L(O, (i % 4 - 1.5) * 9, 5.8, i < 4 ? -9 : 9), 0xffd8a0, 10, 16); },
  };
};

// ===== mer : voilier, baleine, cargo =====
DECORS.mer = (O) => {
  const E = eau(O, 220, 220, 0x1a4a6a, 70, 1);
  const bat = new THREE.Group(); scene.add(bat);
  const coque = matC("#f4f0e8", .4); bloc(bat, 2.4, .9, 7, coque, 0, .2, 0, .4); const proue = new THREE.Mesh(new THREE.ConeGeometry(1.2, 2.2, 4), coque); proue.rotation.x = Math.PI / 2; proue.rotation.y = Math.PI / 4; proue.scale.set(1, 1, .4); proue.position.set(0, .3, 4.3); bat.add(proue);
  bloc(bat, 2.2, .08, 6.6, matC("#c8a070", .7), 0, .66, 0, .02); bloc(bat, 1.4, .6, 2, coque, 0, .95, -1.2, .1);
  const mat_ = new THREE.Mesh(new THREE.CylinderGeometry(.06, .08, 9, 8), MAT.metal); mat_.position.set(0, 5.2, .6); bat.add(mat_);
  const voile = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([V(0, 1.3, .7), V(0, 9.4, .7), V(0, 1.3, 3.6)]), new THREE.MeshStandardMaterial({ color: 0xf8f4ec, side: THREE.DoubleSide })); voile.geometry.computeVertexNormals(); bat.add(voile);
  const voile2 = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([V(0, 1.3, .5), V(0, 8.6, .5), V(0, 1.3, -2.6)]), new THREE.MeshStandardMaterial({ color: 0xf0e8d8, side: THREE.DoubleSide })); voile2.geometry.computeVertexNormals(); bat.add(voile2);
  const fissure = new THREE.Mesh(new THREE.PlaneGeometry(.2, .8), matC("#1a1a1a", .8)); fissure.position.set(1.21, .2, 1.2); fissure.rotation.y = Math.PI / 2; fissure.rotation.z = .4; bat.add(fissure);
  const baleine = new Animal("baleine"); const cargo = dyn(G()); bloc(cargo, 14, 6, 60, matC("#2a3a5a", .6), 0, 1, 0, .5); bloc(cargo, 13, 4, 10, matC("#e8e8e8", .6), 0, 6, -20, .2);
  for (let i = 0; i < 12; i++) bloc(cargo, 3, 2.5, 6, matC(["#c83a2a", "#3a7ac8", "#e8a020", "#3a9a5a"][i % 4], .6), (i % 3 - 1) * 4, 5.3, -6 + Math.floor(i / 3) * 7, .05);
  const fusee = dyn(G()); bloc(fusee, .3, .3, .3, matLum(0xff3020, 3), 0, 0, 0, .05);
  return {
    bateau: bat,
    slots: { pont: [0, -2.4, Math.PI, "debout", .7], barre: [0, -2.7, Math.PI, "debout", .7], proue: [0, 2.5, 0, "debout", .7], assis: [.3, -2.9, Math.PI, "sol", .05], fissure: [.75, 1.2, Math.PI / 2, "debout", .7] },
    cams: [[[9, 4, 14], [0, 2, 0]], [[3.5, 2.2, -6], [0, 1.4, 1]], [[0, 2.4, -6.5], [0, 1.6, 0]], [[1.5, 1.2, 3], [.8, .6, 1]], [[-14, 6, 18], [8, 3, -30]]],
    box: [-100, 100, -100, 100, .8, 50],
    amb: o => o.nuit ? AMB.nuitExt : o.tempete && val(o.tempete, o.__u) > .35 ? AMB.orage : o.soleil ? AMB.jourExt : AMB.soirExt,
    maj(t, lt, o) {
      const tp = val(o.tempete || 0, o.__u); E.maj(t, 0, .12 + tp * .6, .25);
      bat.visible = o.bateau !== 0; bat.position.set(O.x, Math.sin(t * 1.2) * (.1 + tp * .4), O.z); bat.rotation.set(Math.sin(t * .9) * (.03 + tp * .1), 0, Math.sin(t * 1.1) * (.04 + tp * .15));
      fissure.visible = !!o.fissure;
      if (o.baleine !== undefined) { const u = val(o.baleine, o.__u); baleine.set({ x: O.x + lerp(14, 2.5, u), y: -1.2 + Math.sin(u * 3.1) * 1.2, z: O.z + 2, ry: -Math.PI / 2 }); }
      if (o.cargo !== undefined) { cargo.visible = true; const u = val(o.cargo, o.__u); cargo.position.set(O.x + lerp(-60, 60, u) * (o.cargoDir || 1), 0, O.z - 45); cargo.rotation.y = Math.PI / 2 * (o.cargoDir || 1); }
      if (o.fusee !== undefined) { fusee.visible = true; const u = clamp(lt / 2); fusee.position.set(O.x + .5, .8 + u * 30, O.z - 2); lumiere(fusee.position, 0xff4020, 30, 60); lueur(fusee.position, 0xff3020, 1, 3); }
    },
  };
};

// ===== bunker =====
DECORS.bunker = (O) => {
  piece(O, { w: 4, d: 5, h: 2.4, sol: "beton", solC: "#6a6a68", mur: "#8a8a84", plafond: "#7a7a74" });
  const porteG = new THREE.Group(); porteG.position.set(O.x, 0, O.z - 2.48); scene.add(porteG);
  bloc(porteG, 1.4, 2.1, .2, matC("#5a6a5a", .4, .6), 0, 1.05, 0, .05); const vol = new THREE.Mesh(new THREE.TorusGeometry(.32, .05, 8, 24), MAT.metal); vol.position.set(0, 1.1, .14); porteG.add(vol);
  for (let i = 0; i < 4; i++) bloc(porteG, .06, .66, .04, MAT.metal, 0, 1.1, .14, .01).rotation.z = i * Math.PI / 4;
  const cpt = new THREE.Mesh(new THREE.PlaneGeometry(.7, .3), new THREE.MeshBasicMaterial({ map: texPanneau("30 J", "#080808", "#30ff60"), toneMapped: false })); cpt.position.set(O.x + 1.2, 1.9, O.z - 2.47); scene.add(cpt);
  for (const s of [-1, 1]) { bloc(scene, .9, .5, 1.9, matC("#4a5a4a", .7), O.x + s * 1.5, .25, O.z + .6, .05); bloc(scene, .8, .1, 1.8, matC("#8a8aa0", .8), O.x + s * 1.5, .55, O.z + .6, .03); }
  for (let i = 0; i < 12; i++) bloc(scene, .25, .3, .25, matC(["#c83a2a", "#3a7ac8", "#e8c040"][i % 3], .6), O.x - 1.75, .15 + Math.floor(i / 4) * .32, O.z - 1.5 + (i % 4) * .3, .02);
  const amp = new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), matLum(0xfff0c0, 2)); amp.position.set(O.x, 2.3, O.z); scene.add(amp);
  const griffes = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), new THREE.MeshBasicMaterial({ map: tex(toile(128, 128, (g) => { g.clearRect(0, 0, 128, 128); g.strokeStyle = "rgba(200,190,170,.9)"; g.lineWidth = 3; for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(20 + k * 30 + i * 6, 10 + k * 8); g.lineTo(30 + k * 30 + i * 6, 110 - k * 10); g.stroke(); } })), transparent: true })); griffes.position.set(O.x, 1.1, O.z - 2.62); griffes.rotation.y = Math.PI; scene.add(griffes);
  return {
    slots: { porte: [0, -1.6, Math.PI, "debout"], lit1: [-1.5, .6, Math.PI / 2, "assis", -.1], lit2: [1.5, .6, -Math.PI / 2, "assis", -.1], centre: [0, .5, Math.PI, "debout"], dehors: [0, -3.4, 0, "debout"] },
    cams: [[[1.2, 1.7, 2.2], [-.2, 1.1, -2.3]], [[-1.4, 1.5, -1.8], [.8, 1.0, 1.6]], [[0, 1.2, -.6], [0, 1.1, -2.5]]],
    box: [-1.8, 1.8, -2.3, 2.3, .3, 2.2],
    amb: () => AMB.nuitInt,
    maj(t, lt, o) { if (o.compteur) cpt.material.map = texCache("bk" + o.compteur, () => texPanneau(o.compteur, "#080808", o.compteur === "0 J" ? "#ff4030" : "#30ff60")); vol.rotation.z = (o.volant ? val(o.volant, o.__u) : 0) * 3; porteG.rotation.y = o.ouvert ? -1.2 * clamp(lt / 1.5) : 0; griffes.visible = !!o.griffes; const k = vacille(t, o.vacille); lumiere(L(O, 0, 2.2, 0), 0xfff0c0, 6 * k, 6); lumiere(L(O, 1.2, 1.9, -2.2), 0x30ff60, 1.5, 3); },
  };
};

// ===== désert =====
DECORS.desert = (O) => {
  const sable = matTex(texSol("terre", "#d8b47a"), [30, 30], .95);
  const geo = new THREE.PlaneGeometry(240, 240, 80, 80); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position.array;
  for (let i = 0; i < p.length; i += 3) { const x = p[i], z = p[i + 2], d = Math.hypot(x, z); p[i + 1] = d < 10 ? 0 : (Math.sin(x * .08) * Math.cos(z * .06) * 3 + Math.sin(x * .03 + z * .05) * 4) * clamp((d - 10) / 20); }
  geo.computeVertexNormals(); const sol = new THREE.Mesh(geo, sable); sol.position.set(O.x, 0, O.z); sol.receiveShadow = true; scene.add(sol);
  const route = mur(new THREE.PlaneGeometry(6, 240).rotateX(-Math.PI / 2), matC("#3a3a3e", .9), O.x + 8, .02, O.z); route.visible = false;
  for (let i = 0; i < 14; i++) stat(new THREE.DodecahedronGeometry(.4 + hash(i) * .8), matC("#a08060", .9), O.x + (hash(i + 3) - .5) * 40, .2, O.z + (hash(i + 7) - .5) * 40);
  for (let i = 0; i < 6; i++) { const x = (hash(i + 11) - .5) * 30, z = (hash(i + 13) - .5) * 30; stat(new THREE.CylinderGeometry(.25, .3, 2.4, 8), matC("#4a8a4a", .7), O.x + x, 1.2, O.z + z); stat(new THREE.CylinderGeometry(.15, .15, 1, 8), matC("#4a8a4a", .7), O.x + x + .4, 1.4, O.z + z, 0, 0, -.6); }
  const quatre = new THREE.Group(); scene.add(quatre); bloc(quatre, 2, 1.0, 4.4, matC("#c8b080", .5, .2), 0, .9, 0, .15); bloc(quatre, 1.8, .8, 2.4, matC("#c8b080", .5, .2), 0, 1.7, -.4, .12); bloc(quatre, 1.82, .5, 2.2, matC("#2a3a4a", .1, .3), 0, 1.75, -.4, .05);
  for (const [x, z] of [[-1, 1.4], [1, 1.4], [-1, -1.4], [1, -1.4]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .35, 14), MAT.noir); r.rotation.z = Math.PI / 2; r.position.set(x, .45, z); quatre.add(r); }
  const capot = pivot(quatre, 0, 1.4, 2.2); bloc(capot, 1.9, .06, 1.2, matC("#c8b080", .5, .2), 0, 0, -.6, .02); quatre.position.set(O.x - 2, 0, O.z - 1.5); quatre.rotation.y = .4;
  const camion = dyn(G()); bloc(camion, 2.4, 2.4, 2.4, matC("#3a6ac8", .4), 0, 1.6, 3.5, .15); bloc(camion, 2.5, 3, 7, matC("#e8e8e8", .5), 0, 2, -1.5, .08); for (const z of [3.6, -3]) for (const x of [-1.1, 1.1]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .4, 12), MAT.noir); r.rotation.z = Math.PI / 2; r.position.set(x, .5, z); camion.add(r); }
  return {
    slots: { voiture: [0, 1.2, Math.PI * .8, "debout"], voiture2: [1.4, .4, -Math.PI * .6, "debout"], marche: [0, 0, Math.PI, "debout"], marche2: [.9, .6, Math.PI, "debout"], sol: [0, 0, Math.PI / 2, "sol"], route: [6, 0, Math.PI / 2, "debout"] },
    cams: [[[5, 2, 8], [-1, 1, -1]], [[0, 1.5, -6], [0, 1.2, 2]], [[3, 1.6, 3], [0, 1.4, 0]], [[-10, 4, 14], [4, 1, -6]]],
    box: [-100, 100, -100, 100, .3, 40],
    amb: o => o.nuit ? AMB.nuitExt : o.aube ? AMB.aube : AMB.desertJour,
    maj(t, lt, o) { route.visible = !!o.route; capot.rotation.x = o.capot ? -1.1 : 0; quatre.visible = o.voiture !== 0; if (o.camion !== undefined) { camion.visible = true; const u = val(o.camion, o.__u); camion.position.set(O.x + 8, 0, O.z + lerp(-60, 0, doux2(u))); } if (o.fumee) for (let i = 0; i < 40; i++) { const u = (t * .4 + i / 40) % 1; NN.ajoute(O.x - 2 + Math.sin(.4) * 2.2 + Math.sin(i) * .3 * u, 1.6 + u * 3, O.z - 1.5 + Math.cos(.4) * 2.2, C(0x8a8a8a), (1 - u) * .4, 1 + u * 2); } if (o.nuit) lumiere(L(O, 0, 6, 0), 0x8090e0, 3, 30); },
  };
};
const doux2 = u => .5 - .5 * Math.cos(Math.PI * clamp(u));

// ===== grotte =====
DECORS.grotte = (O) => {
  const roche = matC("#4a4440", .95);
  for (let i = 0; i < 80; i++) { const a = hash(i) * 6.28, r = 5.2 + hash(i + 7) * 1.4, z = (hash(i + 3) - .5) * 28; const b = new THREE.Mesh(new THREE.DodecahedronGeometry(1.6 + hash(i + 1) * 1.2, 0), roche); b.position.set(O.x + Math.cos(a) * r, 1.8 + Math.sin(a) * r * .75, O.z + z); b.rotation.set(hash(i) * 3, hash(i + 2) * 3, 0); b.castShadow = b.receiveShadow = true; scene.add(b); }
  stat(BOX(10, .2, 30), matC("#3a3430", .95), O.x, -.1, O.z);
  for (let i = 0; i < 18; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(.12 + hash(i) * .12, .6 + hash(i + 1) * .8, 6), matC("#6a6050", .8)); s.rotation.x = Math.PI; s.position.set(O.x + (hash(i + 4) - .5) * 5, 4.6 - hash(i + 5) * .4, O.z + (hash(i + 6) - .5) * 20); scene.add(s); }
  const E = eau(O, 10, 30, 0x1a3a40, 30, .85);
  const jour = new THREE.Mesh(new THREE.CircleGeometry(1.6, 24), matLum(0xfff4d8, 2.4)); jour.position.set(O.x, 1.4, O.z - 13); scene.add(jour);
  return {
    slots: { a: [-.6, 1, Math.PI, "debout"], b: [.6, 2, Math.PI, "debout"], c: [0, 3, Math.PI, "debout"], siphon: [0, -2, Math.PI, "debout"], loin: [0, -9, 0, "debout"] },
    cams: [[[1.2, 1.6, 5], [-.2, 1.2, -2]], [[-.8, 1.3, -2.5], [.3, 1.3, 2]], [[0, .9, 1], [0, .6, -6]], [[0, .2, 2], [0, .4, -8]]],
    box: [-2.6, 2.6, -12, 12, .3, 3.6],
    amb: o => AMB.grotte,
    maj(t, lt, o) {
      const h = val(o.eau ?? .2, o.__u) * 1.6; E.maj(t, h - .1, .03, 1.2); jour.visible = !!o.jour;
      const k = Math.max(o.lum ?? 1, .6); lumiere(L(O, -1.6, 3.4, 3.2), 0xfff0c0, 9 * k * vacille(t, o.vacille), 10); lumiere(L(O, 1.6, 3.2, -2.4), 0xffe0b0, 6 * k, 9);
      if (o.jour) lumiere(L(O, 0, 1.6, -11), 0xfff4d8, 20, 20);
    },
  };
};

Object.assign(ALIAS, { ville: ["toits", {}], centreCommercial: ["mall", {}], montagneG: ["montagne", {}] });
