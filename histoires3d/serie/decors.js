// Décors de la série 3D. Chaque décor est construit une seule fois, loin des autres (origine O),
// et fournit : emplacements (slots), plans larges (cams), boîte de la caméra (box), ambiance et mise à jour par image.
import { THREE, V, scene, toile, tex, matC, matLum, bloc, pivot, stat, BOX, ambiance, lumiere, hash, clamp, lerp, lisse, NA, C, lueur, RoundedBoxGeometry } from "../moteur3d/moteur.js";
import { G, dyn, MAT, lit, armoire, table, chaise, canape, lampe, etagere, tele, cadre, plante, porte, fenetre, texPanneau, texte, objet } from "./objets.js";

// ---------- ambiances ----------
export const AMB = {
  nuitInt: ambiance({ haut: 0x05060c, mil: 0x0a0c16, hor: 0x10121c, soleil: 0x203050, etoiles: 0, nuages: 0, brume: 0x0a0c14, bp: [30, 200], hemi: [0x8090c0, 0x2a2020, .55], cle: [0x9ab0e0, .7], contre: [0x6070a0, .3], expo: 1.25 }),
  jourInt: ambiance({ haut: 0x6a9ad8, mil: 0xb0d0f0, hor: 0xf0e8d8, soleil: 0xfff0d0, nuages: 0, brume: 0xd8d0c8, bp: [40, 200], hemi: [0xfff4e8, 0x8a7060, 1.35], cle: [0xfff0d8, 1.6], contre: [0xd0e0ff, .5], expo: 1.05 }),
  soirInt: ambiance({ haut: 0x1a1428, mil: 0x2a2030, hor: 0x3a2a2a, soleil: 0xffb070, nuages: 0, brume: 0x1a1418, bp: [30, 200], hemi: [0xffd0a0, 0x3a2a20, .9], cle: [0xffc080, 1.0], contre: [0xff9060, .4], expo: 1.15 }),
  jourExt: ambiance({ haut: 0x2a6ad8, mil: 0x80b8f0, hor: 0xe0f0ff, soleil: 0xfff4d0, sd: [.3, .55, -1], nuages: .5, brume: 0xb0cce8, bp: [50, 260], hemi: [0xd8e8ff, 0x7a6a5a, 1.45], cle: [0xfff4e0, 2.6], contre: [0xd0e0ff, .8], expo: 1.0 }),
  soirExt: ambiance({ haut: 0x2a2a6a, mil: 0xc07080, hor: 0xffb070, soleil: 0xffc080, sd: [-.3, .08, -1], nuages: .5, brume: 0xc08070, bp: [40, 240], hemi: [0xffc8a0, 0x4a3040, 1.2], cle: [0xffb070, 2.0], contre: [0xff8050, 1.4], expo: 1.05 }),
  nuitExt: ambiance({ haut: 0x02040c, mil: 0x0a1230, hor: 0x1a2448, soleil: 0x6080c0, etoiles: 1, nuages: .15, brume: 0x0c1428, bp: [14, 110], hemi: [0x6070b0, 0x141018, .6], cle: [0x8aa0f0, .7], contre: [0x6a80ff, .7], expo: 1.25 }),
  brumeNuit: ambiance({ haut: 0x0a0e18, mil: 0x1a2230, hor: 0x2a3240, soleil: 0x5a6a80, etoiles: .2, nuages: .6, brume: 0x2a3240, bp: [4, 45], hemi: [0x7080a0, 0x141018, .7], cle: [0x8aa0d0, .6], contre: [0x6a80b0, .6], expo: 1.25 }),
  noir: ambiance({ haut: 0x000000, mil: 0x000000, hor: 0x000000, soleil: 0x000000, nuages: 0, brume: 0x000000, bp: [6, 30], hemi: [0x404050, 0x101010, .25], cle: [0xfff0e0, .9], contre: [0x8090b0, .4], expo: 1.2 }),
};

// ---------- outils ----------
const DS = THREE.DoubleSide;
export function mur(geo, mat, x, y, z, ry = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; scene.add(m); return m; }
export function texSol(type, c1, c2) {
  return tex(toile(256, 256, (g, w, h) => {
    g.fillStyle = c1; g.fillRect(0, 0, w, h);
    if (type === "parquet") { for (let j = 0; j < 8; j++) for (let i = 0; i < 3; i++) { g.fillStyle = `rgba(${hash(i * 7 + j) > .5 ? "0,0,0" : "255,255,255"},${.04 + hash(i + j * 9) * .06})`; g.fillRect(((j % 2) * .5 + i) * w / 3 % w, j * h / 8, w / 3 - 2, h / 8 - 2); } g.strokeStyle = "rgba(0,0,0,.25)"; for (let j = 0; j <= 8; j++) { g.beginPath(); g.moveTo(0, j * h / 8); g.lineTo(w, j * h / 8); g.stroke(); } }
    else if (type === "carreaux") { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { g.fillStyle = (i + j) % 2 ? c2 : c1; g.fillRect(i * w / 4, j * h / 4, w / 4, h / 4); } g.strokeStyle = "rgba(0,0,0,.2)"; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.moveTo(0, i * h / 4); g.lineTo(w, i * h / 4); g.stroke(); } }
    else if (type === "moquette") { for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(0,0,0,${hash(i) * .08})`; g.fillRect(hash(i + 1) * w, hash(i + 2) * h, 3, 3); } if (c2) { g.strokeStyle = c2; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(w / 2, h / 2, 30 + i * 30, 0, 7); g.stroke(); } } }
    else if (type === "papier") { g.fillStyle = c2; for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(i * 32 + (j % 2) * 16 + 8, j * 32 + 8, 4, 0, 7); g.fill(); } g.fillStyle = "rgba(0,0,0,.06)"; for (let i = 0; i < 8; i++) g.fillRect(i * 32, 0, 2, h); }
    else if (type === "rayures") { g.fillStyle = c2; for (let i = 0; i < 8; i++) g.fillRect(i * 32, 0, 14, h); }
    else if (type === "beton") { for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${hash(i) > .5 ? "0,0,0" : "255,255,255"},${hash(i + 3) * .07})`; g.fillRect(hash(i + 1) * w, hash(i + 2) * h, 3, 3); } }
    else if (type === "herbe") { for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${hash(i) > .5 ? "20,60,10" : "160,220,90"},${hash(i + 3) * .25})`; g.fillRect(hash(i + 1) * w, hash(i + 2) * h, 2, 5); } }
    else if (type === "terre") { for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${hash(i) > .5 ? "40,25,10" : "200,170,120"},${hash(i + 3) * .2})`; g.fillRect(hash(i + 1) * w, hash(i + 2) * h, 4, 3); } }
  }));
}
export function matTex(t, rep, rough = .85) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); return new THREE.MeshStandardMaterial({ map: t, roughness: rough }); }
// pièce fermée centrée sur O ; les murs ne projettent pas d'ombre (la lumière « clé » passe à travers)
export function piece(O, o) {
  const { w, d, h = 2.7 } = o;
  const sol = matTex(texSol(o.sol || "parquet", o.solC || "#8a6040", o.solC2 || "#6a4a30"), [w / 2, d / 2]);
  const murM = o.murTex ? matTex(texSol(o.murTex, o.mur || "#d8c8b0", o.mur2 || "#c8b8a0"), [w / 1.5, h / 1.5], .9) : matC(o.mur || "#d8ccb8", .9);
  mur(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), sol, O.x, 0, O.z);
  const pl = mur(new THREE.PlaneGeometry(w, d).rotateX(Math.PI / 2), matC(o.plafond || "#ecebe6", .9), O.x, h, O.z);
  for (const [x, z, ry, L] of [[0, -d / 2, 0, w], [0, d / 2, Math.PI, w], [-w / 2, 0, Math.PI / 2, d], [w / 2, 0, -Math.PI / 2, d]]) {
    mur(new THREE.PlaneGeometry(L, h), murM, O.x + x, h / 2, O.z + z, ry);
    if (o.plinthe !== false) { const b = new THREE.Mesh(BOX(L, .12, .03), matC(o.plinthe || "#f0ece4", .6)); b.position.set(O.x + x * (1 - .03 / Math.abs(x || z || 1) * 0), .06, O.z + z); b.rotation.y = ry; b.translateZ(.015); scene.add(b); }
  }
  return pl;
}
export const val = (v, u) => Array.isArray(v) ? lerp(v[0], v[1], lisse(v[2] ?? 0, v[3] ?? 1, u)) : v;
export const vacille = (t, k = 1) => k ? (hash(Math.floor(t * 12)) > .82 ? .15 : 1) * (hash(Math.floor(t * 3.1)) > .9 ? .3 : 1) : 1;
const cacheTex = new Map();
export function texCache(k, f) { if (!cacheTex.has(k)) cacheTex.set(k, f()); return cacheTex.get(k); }
export const L = (O, x, y, z) => V(O.x + x, y, O.z + z);

// ---------- décors ----------
export const DECORS = {};

// ===== bus de nuit (intérieur) =====
DECORS.bus = (O) => {
  const W = 2.5, Lg = 12, H = 2.3;
  const sol = matTex(texSol("beton", "#3a3a40"), [2, 8]);
  mur(new THREE.PlaneGeometry(W, Lg).rotateX(-Math.PI / 2), sol, O.x, 0, O.z);
  mur(new THREE.PlaneGeometry(W, Lg).rotateX(Math.PI / 2), matC("#d8d4cc", .8), O.x, H, O.z);
  const paroi = matC("#b8b4a8", .7);
  // fenêtres : texture de rue nocturne qui défile
  const texRue = tex(toile(1024, 128, (g, w, h) => { const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#02040a"); d.addColorStop(1, "#0a1224"); g.fillStyle = d; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 14; i++) { const x = hash(i) * w, hh = 30 + hash(i + 4) * 70; g.fillStyle = "#05070e"; g.fillRect(x, h - hh, 60, hh); g.fillStyle = "#ffcf80"; for (let j = 0; j < 6; j++) if (hash(i * 9 + j) > .6) g.fillRect(x + 8 + (j % 3) * 16, h - hh + 8 + Math.floor(j / 3) * 18, 7, 9); }
    for (let i = 0; i < 6; i++) { const x = i * w / 6 + 40, r = g.createRadialGradient(x, 30, 0, x, 30, 40); r.addColorStop(0, "rgba(255,210,140,.95)"); r.addColorStop(1, "rgba(255,210,140,0)"); g.fillStyle = r; g.fillRect(x - 40, 0, 80, 80); } }));
  texRue.wrapS = THREE.RepeatWrapping;
  const vitM = new THREE.MeshBasicMaterial({ map: texRue, color: 0x8090a8 });
  for (const s of [-1, 1]) {
    mur(new THREE.PlaneGeometry(Lg, .85), paroi, O.x + s * W / 2, .42, O.z, -s * Math.PI / 2);
    mur(new THREE.PlaneGeometry(Lg, .4), paroi, O.x + s * W / 2, H - .2, O.z, -s * Math.PI / 2);
    const v = mur(new THREE.PlaneGeometry(Lg, 1.05), vitM, O.x + s * W / 2, 1.38, O.z, -s * Math.PI / 2);
    for (let z = -Lg / 2; z <= Lg / 2; z += 1.5) stat(BOX(.06, 1.1, .08), matC("#2a2a2e", .5), O.x + s * (W / 2 - .03), 1.38, O.z + z);
    stat(BOX(.05, .05, Lg), MAT.metal, O.x + s * .45, 1.95, O.z);    // barres
  }
  mur(new THREE.PlaneGeometry(W, H), paroi, O.x, H / 2, O.z - Lg / 2, 0);
  const av = mur(new THREE.PlaneGeometry(W, 1.1), new THREE.MeshBasicMaterial({ color: 0x0a1020 }), O.x, 1.45, O.z + Lg / 2, Math.PI);
  mur(new THREE.PlaneGeometry(W, .9), paroi, O.x, .45, O.z + Lg / 2, Math.PI);
  // sièges (paires de chaque côté), tous tournés vers l'avant (+z)
  const siegeM = matC("#3a4a6a", .85), SIEGES = [];
  for (let z = -5; z <= 3.6; z += 1.15) for (const x of [-.98, -.5, .5, .98]) {
    bloc(scene, .44, .14, .46, siegeM, O.x + x, .5, O.z + z, .04).castShadow = true;
    const dos = bloc(scene, .44, .62, .1, siegeM, O.x + x, .86, O.z + z - .24, .04); dos.rotation.x = -.1;
    SIEGES.push([x, z]);
  }
  // poste du chauffeur
  bloc(scene, .5, .14, .5, matC("#2a2a2e", .8), O.x - .78, .52, O.z + 5.1, .04); bloc(scene, .5, .7, .1, matC("#2a2a2e", .8), O.x - .78, .92, O.z + 4.85, .04);
  const vol = new THREE.Mesh(new THREE.TorusGeometry(.2, .03, 8, 24), MAT.noir); vol.position.set(O.x - .78, 1.15, O.z + 5.55); vol.rotation.x = -1.1; scene.add(vol);
  bloc(scene, 1.2, .5, .6, matC("#1a1a1e", .6), O.x - .6, .8, O.z + 5.75, .05);
  // néons et compteur
  const neon = matLum(0xe8f0ff, 1.0), neons = [];
  for (let z = -5; z <= 5; z += 2.5) { const n = new THREE.Mesh(BOX(.12, .03, 1.6), neon.clone()); n.position.set(O.x, H - .02, O.z + z); scene.add(n); neons.push(n); }
  const led = new THREE.Mesh(new THREE.PlaneGeometry(.9, .22), new THREE.MeshBasicMaterial({ map: texPanneau("1 / 40", "#080808", "#ffb020"), toneMapped: false }));
  led.position.set(O.x + .45, 2.08, O.z + 5.9); led.rotation.y = Math.PI; scene.add(led);
  const dest = new THREE.Mesh(new THREE.PlaneGeometry(1.0, .18), new THREE.MeshBasicMaterial({ map: texPanneau("LIGNE 13", "#080808", "#ff8020"), toneMapped: false }));
  dest.position.set(O.x - .55, 2.08, O.z + 5.9); dest.rotation.y = Math.PI; scene.add(dest);
  return {
    sieges: SIEGES,
    slots: { place: [.98, -.4, 0, "assis", -.08], voisin: [.5, -.4, 0, "assis", -.08], allee: [0, .4, Math.PI, "debout"], chauffeur: [-.78, 5.1, 0, "assis", -.06], arriere: [.98, -2.7, 0, "assis", -.08], porte: [1.0, 2.4, -Math.PI / 2, "debout"] },
    cams: [[[0, 1.65, -5.6], [.3, 1.2, 3]], [[-.1, 1.55, 2.4], [.9, 1.1, -.4]], [[0, 1.85, 5.3], [0, 1.0, -3]], [[0, 1.5, -2.2], [1.0, 1.25, 2.4]]],
    box: [-1.1, 1.1, -5.7, 5.7, .5, 2.1],
    amb: o => o.nuit === 0 ? AMB.jourInt : AMB.nuitInt,
    maj(t, lt, o) {
      texRue.offset.x = (t * .35) % 1;
      const k = vacille(t, o.vacille); neons.forEach((n, i) => n.material.color.setScalar((o.nuit === 0 ? .9 : 1.05) * (o.vacille && i % 2 ? k : 1)));
      if (o.compteur) led.material.map = texCache("cpt" + o.compteur, () => texPanneau(o.compteur, "#080808", o.compteur.startsWith("40") ? "#ff3020" : "#ffb020"));
      if (o.ligne) dest.material.map = texCache("dst" + o.ligne, () => texPanneau(o.ligne, "#080808", "#ff3020", 512, 92, 60));
      lumiere(L(O, 0, 2.1, 1.5), 0xdde8ff, 3 * k, 7); lumiere(L(O, 0, 2.1, -3), 0xdde8ff, 2.4 * k, 7);
      lumiere(L(O, 1.6, 1.6, (t * 9) % 14 - 7), 0xffc070, 2.5, 4);
    },
  };
};

// ===== insert sur fond sombre =====
DECORS.fond = (O) => {
  const t = mur(new THREE.PlaneGeometry(4, 4).rotateX(-Math.PI / 2), matTex(texSol("parquet", "#3a2618", "#2a1a10"), [2, 2], .6), O.x, .9, O.z);
  const fondM = new THREE.MeshBasicMaterial({ color: 0x050508 }); const f = mur(new THREE.PlaneGeometry(30, 20), fondM, O.x, 3, O.z - 3);
  return {
    slots: { centre: [0, 0, 0, "debout"], objet: [0, .9, 0] },
    cams: [[[0, 1.55, .9], [0, 1.0, 0]]], box: [-3, 3, -2.5, 3, .95, 4],
    amb: () => AMB.noir,
    maj(t, lt, o) { fondM.color.set(o.couleur || "#050508").multiplyScalar(1.4); lumiere(L(O, .3, 2.4, .8), o.lum || 0xfff0d8, 5.5, 5); lumiere(L(O, -1.2, 1.4, -1), o.lum2 || 0x6080c0, 3, 4); },
  };
};
DECORS.noir = (O) => ({ slots: { centre: [0, 0, 0] }, cams: [[[0, 1.6, 4], [0, 1.6, 0]]], box: [-9, 9, -9, 9, 0, 9], amb: () => AMB.noir, maj() {}, vide: true });

// ===== chambre (enfant ou adulte) =====
DECORS.chambre = (O, o0 = {}) => {
  const enf = o0.enfant !== false;
  const pl = piece(O, { w: 5, d: 5, h: 2.7, sol: "parquet", solC: "#9a6a44", murTex: enf ? "papier" : "rayures", mur: enf ? "#a8c0d8" : "#d8c8b0", mur2: enf ? "#c8d8e8" : "#e4d6c0" });
  const litG = lit(O.x - 1.4, O.z - 1.2, 0, o0.drap || "#5a6ab0", 1.25, 2.2);
  const drap = litG.children[2];
  const arm = armoire(O.x + 1.35, O.z - 2.2, 0, enf ? "#e8e2d8" : "#8a5a34");
  table(O.x - .35, O.z - 2.15, .5, .45, "#e8e2d8", .55);
  const lampeChevet = lampe(O.x - .35, .82, O.z - 2.15, 0xffc880, false);
  fenetre(O.x - 2.48, 1.5, O.z + .6, Math.PI / 2, 1.2, 1.2, "nuit");
  cadre(O.x + 2.47, 1.6, O.z + .3, -Math.PI / 2, .8, .6, ["#f0a040", "#4080c0"]);
  stat(new THREE.CylinderGeometry(1.1, 1.1, .02, 32), matC(enf ? "#e86a6a" : "#7a6a5a", .95), O.x + .2, .01, O.z + .4);
  if (enf) { for (let i = 0; i < 3; i++) bloc(scene, .25, .25, .25, matC(["#e83a3a", "#3a8ae8", "#f0c020"][i], .6), O.x + 1.6 + i * .2, .12 + (i === 1 ? .25 : 0), O.z + 1.8 - (i === 1 ? .1 : 0), .03); }
  porte(O.x + .9, O.z + 2.49, Math.PI, "#f0ece4");
  // main grise sous le lit et yeux dans l'armoire
  const main = dyn(G()); const peauG = matC("#8a8a90", .6); bloc(main, .14, .07, .3, peauG, 0, 0, 0, .03); for (let i = 0; i < 4; i++) bloc(main, .03, .03, .12, peauG, -.045 + i * .03, 0, .19, .01);
  const yeux = dyn(G()); for (const x of [-.12, .12]) { const e = new THREE.Mesh(new THREE.PlaneGeometry(.1, .05), matLum(0xffe040, 2.4)); e.position.x = x; yeux.add(e); }
  let berceau = null;
  if (o0.berceau) { berceau = dyn(G()); const bm = matC("#e8e2d8", .6); bloc(berceau, .9, .1, .55, bm, 0, .5, 0, .03); for (const s of [-1, 1]) { bloc(berceau, .9, .4, .04, bm, 0, .75, s * .27, .02); bloc(berceau, .04, .5, .55, bm, s * .45, .7, 0, .02); } const cb = new THREE.Mesh(new THREE.TorusGeometry(.45, .03, 6, 24, Math.PI), bm); cb.position.y = .35; berceau.add(cb); }
  return {
    slots: { lit: [-1.4, -.4, 0, "assis", .02], litCouche: [-1.4, -.3, 0, "couche", .8], litAssis: [-1.4, -1.5, 0, "assis", .02], bord: [-.6, -.8, Math.PI / 2, "assis"], centre: [.2, .5, 0, "debout"], porte: [.9, 1.9, Math.PI, "debout"], placard: [1.35, -1.1, Math.PI, "debout"], sol: [-.2, .9, .4, "sol"], fenetre: [-1.8, .6, -Math.PI / 2, "debout"] },
    cams: [[[1.9, 1.75, 2.1], [-.9, .9, -1.2]], [[-.2, 1.4, 2.2], [-.6, .9, -1.5]], [[-2.2, 1.2, 2.2], [1.2, 1.2, -2]], [[.3, .35, .7], [-1.1, .25, -.6]]],
    box: [-2.35, 2.35, -2.35, 2.35, .2, 2.5],
    amb: o => o.nuit ? AMB.nuitInt : AMB.jourInt,
    maj(t, lt, o) {
      if (o.drap) drap.material = matC(o.drap, .85);
      const ouv = val(o.placard || 0, o.__u); arm.pg.rotation.y = -ouv * 1.6; arm.pd.rotation.y = ouv * 1.2;
      const ms = val(o.mainSousLit, o.__u); main.visible = ms !== undefined && ms > 0; if (main.visible) { const k = Math.min(1, ms) * (Array.isArray(o.mainSousLit) ? 1 : clamp(lt / 1.5)); main.position.set(O.x - .7 + k * .25, .06, O.z - .2 + k * .1); main.rotation.set(0, Math.PI / 2 + .2, Math.sin(t * 30) * .05 * (ms > 1 ? 1 : 0)); }
      yeux.visible = !!o.yeuxPlacard; if (yeux.visible) { yeux.position.set(O.x + 1.35, 1.65, O.z - 2.0); yeux.scale.y = hash(Math.floor(t * 2)) > .93 ? .1 : 1; }
      if (berceau) { berceau.visible = true; berceau.position.set(O.x + .9, 0, O.z - .9); berceau.rotation.z = Math.sin(t * 2.2) * .12 * (o.berce ?? 1); }
      if (o.nuit) { lumiere(L(O, -.35, 1.0, -2.0), 0xffb060, (o.lampe ?? 1) * 4 * vacille(t, o.vacille), 5); lumiere(L(O, -2.2, 1.6, .6), 0x7090ff, 2.5, 5); if (ouv > .3) lumiere(L(O, 1.35, 1.4, -1.8), o.yeuxPlacard ? 0x401010 : 0x203040, 1.5, 3); }
      else { lumiere(L(O, -2.2, 1.8, .6), 0xfff0d0, 6, 7); lumiere(L(O, 0, 2.5, 0), 0xfff4e0, 3, 7); }
    },
  };
};

// ===== escalier qui descend =====
DECORS.escalier = (O) => {
  const murM = matC("#6a6460", .95), marche = matC("#7a6a5a", .8), Hm = .2, P = .3;
  // trois volées identiques qui descendent vers -z, avec paliers
  for (let v = 0; v < 3; v++) {
    const y0 = -v * 2.4, z0 = -v * 5;
    for (let i = 0; i < 12; i++) stat(BOX(1.4, Hm, P), marche, O.x, y0 - i * Hm - Hm / 2, O.z + z0 - i * P);
    stat(BOX(1.4, .2, 1.4), marche, O.x, y0 - 12 * Hm - .1 + .0, O.z + z0 - 12 * P - .55);
    stat(BOX(.06, .06, 4), MAT.boisF, O.x + .6, y0 - 1.2 + .9, O.z + z0 - 1.8, -Math.atan(Hm / P) * 0 + Math.atan2(2.4, 3.6), 0, 0);
  }
  const mm = new THREE.Mesh(BOX(.2, 12, 18), murM); mm.position.set(O.x - .8, -2.5, O.z - 6); mm.receiveShadow = true; scene.add(mm);
  const md = mm.clone(); md.position.x = O.x + .8; scene.add(md);
  stat(BOX(1.6, .2, 2), marche, O.x, -.1, O.z + 1);
  mur(new THREE.PlaneGeometry(1.6, 4), murM, O.x, 1.5, O.z + 2);
  const ampoules = [0, 1, 2].map(v => { const a = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), matLum(0xffd890, 2)); a.position.set(O.x, -v * 2.4 + 2.2, O.z - v * 5 - 1.5); scene.add(a); return a; });
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(.4, .3), new THREE.MeshStandardMaterial({ map: texPanneau("13", "#c8b890", "#1a1a1a", 256, 192, 140) })); plaque.position.set(O.x + .69, -2.4 + 1.5 - 2.4 + 1.2, O.z - 5 - 3.6 - .2); plaque.rotation.y = -Math.PI / 2; scene.add(plaque);
  return {
    slots: { haut: [0, .8, Math.PI, "debout"], milieu: [0, -1.5, Math.PI, "debout", -1.0], bas: [0, -4.1, Math.PI, "debout", -2.4], palier: [0, -4.2, 0, "debout", -2.4] },
    cams: [[[.35, 1.9, 1.6], [0, -1.8, -4]], [[.3, -2.0, -4.5], [0, .2, 0]], [[-.4, -3.4, -6.8], [.2, -2.2, -3.8]], [[0, 1.3, -1], [0, -3, -6]]],
    box: [-.6, .6, -16, 1.8, -8, 3],
    amb: () => AMB.nuitInt,
    maj(t, lt, o) { const k = Math.max(.42, o.lum ?? .6) * vacille(t, 1); ampoules.forEach((a, v) => { a.material.color.setScalar(2 * k); lumiere(V(a.position.x + Math.sin(t * 1.3 + v) * .05, a.position.y - .1, a.position.z), 0xffc070, 6 * k, 6); }); },
  };
};

// ===== cuisine =====
DECORS.cuisine = (O) => {
  piece(O, { w: 5, d: 4.5, h: 2.6, sol: "carreaux", solC: "#d8d4cc", solC2: "#8a8680", mur: "#e8e0c8" });
  const meuble = matC("#f2efe8", .5), plan = matC("#3a3a3e", .3);
  for (let i = 0; i < 6; i++) { bloc(scene, .6, .86, .6, meuble, O.x - 1.9 + i * .62, .43, O.z - 1.95, .02); bloc(scene, .6, .62, .35, meuble, O.x - 1.9 + i * .62, 1.95, O.z - 2.06, .02); }
  stat(BOX(3.8, .05, .66), plan, O.x - .35, .88, O.z - 1.93);
  bloc(scene, .8, 1.9, .7, matC("#d8dce0", .3, .3), O.x + 2.0, .95, O.z - 1.85, .04);
  table(O.x + .3, O.z + .5, 1.3, .8, "#c08a5a"); chaise(O.x - .5, O.z + .5, Math.PI / 2); chaise(O.x + 1.1, O.z + .5, -Math.PI / 2);
  const suspension = new THREE.Mesh(new THREE.ConeGeometry(.28, .22, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0x2a2a2a, side: DS })); suspension.position.set(O.x + .3, 2.0, O.z + .5); scene.add(suspension);
  const amp = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), matLum(0xffe0a0, 2.5)); amp.position.set(O.x + .3, 1.92, O.z + .5); scene.add(amp);
  fenetre(O.x - .4, 1.55, O.z - 2.22, 0, 1.0, .7, "nuit");
  porte(O.x + 2.49, O.z + 1.2, -Math.PI / 2, "#f0ece4");
  return {
    slots: { plan: [-.5, -1.3, Math.PI, "debout"], table: [.3, 1.3, Math.PI, "debout"], porte: [1.9, 1.2, -Math.PI / 2, "debout"], centre: [.3, -.3, 0, "debout"], frigo: [1.9, -1.1, Math.PI, "debout"] },
    cams: [[[2.0, 1.7, 1.9], [-.6, 1.1, -1.4]], [[-1.9, 1.4, 1.9], [.6, 1.1, -.8]], [[.3, 1.5, -1.6], [.8, 1.2, 1.6]]],
    box: [-2.3, 2.3, -1.5, 2.1, .3, 2.4],
    amb: o => o.jour ? AMB.jourInt : AMB.nuitInt,
    maj(t, lt, o) { const k = (o.lum ?? 1) * vacille(t, o.vacille); amp.material.color.setScalar(2.5 * k); lumiere(L(O, .3, 1.8, .5), 0xffd8a0, 9 * k, 6); lumiere(L(O, -.4, 1.5, -1.9), 0x6080d0, 1.5, 4); },
  };
};

// ===== boutique (brocante, horloger, bocaux, tatoueur) =====
DECORS.boutique = (O, o0 = {}) => {
  const type = o0.type || "brocante";
  piece(O, { w: 6, d: 5, h: 2.9, sol: "parquet", solC: "#6a4a30", murTex: "rayures", mur: type === "tatoueur" ? "#2a2a30" : "#7a5a4a", mur2: type === "tatoueur" ? "#222228" : "#6a4a3a" });
  // comptoir
  bloc(scene, 2.6, 1.0, .7, MAT.boisF, O.x, .5, O.z - .8, .03); stat(BOX(2.7, .05, .8), MAT.bois, O.x, 1.02, O.z - .8);
  for (const x of [-2.6, 2.6]) etagere(O.x + x, O.z, x < 0 ? Math.PI / 2 : -Math.PI / 2, 2.4, 2.3, type !== "bocaux");
  etagere(O.x, O.z - 2.3, 0, 3.2, 2.4, type === "brocante");
  const extra = [];
  if (type === "horloger") for (let i = 0; i < 9; i++) { const c = objet("montre", { k: 2 + hash(i) * 1.5 }); c.userData = { x: -1.6 + (i % 5) * .8, y: 1.6 + Math.floor(i / 5) * .7 }; extra.push(c); }
  if (type === "bocaux") for (let i = 0; i < 18; i++) { const b = objet("bocal", { lueur: [0x8ad8ff, 0xffa060, 0xb080ff, 0x80ffb0][i % 4] }); b.userData = { x: -1.3 + (i % 6) * .5, y: .5 + Math.floor(i / 6) * .78, z: -2.2 }; extra.push(b); }
  if (type === "brocante") { for (let i = 0; i < 5; i++) bloc(scene, .3, .3 + hash(i) * .3, .3, matC(["#a07040", "#5a7a8a", "#c8b070", "#7a3a3a", "#d8d0c0"][i], .6), O.x - 1.0 + i * .45, 1.2, O.z - .85, .05); cadre(O.x - 1.5, 1.9, O.z - 2.45, 0, .7, .5, ["#806040", "#304050"]); }
  if (type === "tatoueur") { bloc(scene, .7, .5, 1.8, matC("#1a1a1a", .5), O.x + 1.4, .5, O.z + 1.2, .08); for (let i = 0; i < 4; i++) cadre(O.x - 2.9 + .02, 1.3 + (i % 2) * .7, O.z - 1 + Math.floor(i / 2) * 1.2, Math.PI / 2, .5, .6, ["#c02a2a", "#101010"]); }
  const cloche = objet("cloche", { k: 1 }); cloche.userData = { x: .8, y: 1.12, z: -.8 };
  const lp = [-1.2, 1.2].map(x => { const s = new THREE.Mesh(new THREE.SphereGeometry(.1, 10, 8), matLum(0xffd090, 2)); s.position.set(O.x + x, 2.5, O.z); scene.add(s); return s; });
  porte(O.x + 1.6, O.z + 2.49, Math.PI, "#3a5a4a");
  return {
    slots: { derriere: [0, -1.5, 0, "debout"], client: [0, .2, Math.PI, "debout"], entree: [1.6, 1.8, Math.PI, "debout"], etagere: [-1.6, -1.6, Math.PI, "debout"] },
    cams: [[[2.2, 1.7, 2.1], [-.3, 1.2, -1.2]], [[-1.8, 1.5, 1.6], [.4, 1.2, -1.2]], [[0, 1.6, -2.0], [0, 1.3, 1.5]]],
    box: [-2.2, 2.2, -2.0, 2.2, .3, 2.6],
    amb: () => AMB.soirInt,
    maj(t, lt, o) {
      for (const e of extra) { e.visible = true; e.position.set(O.x + e.userData.x, e.userData.y, O.z + (e.userData.z ?? -2.42)); if (e.aig) { e.aig[0].rotation.z = -t * .1 - e.userData.x; e.aig[1].rotation.z = -t * 2 - e.userData.y; } }
      cloche.visible = true; cloche.position.set(O.x + .8, 1.12, O.z - .8);
      lumiere(L(O, -1.2, 2.4, 0), 0xffc880, 7, 7); lumiere(L(O, 1.2, 2.4, 0), 0xffc880, 7, 7);
      if (type === "bocaux") lumiere(L(O, 0, 1.4, -1.8), 0x80c0ff, 4, 4);
    },
  };
};

// ===== maison de banlieue (jardin le jour, porche la nuit) =====
DECORS.maison = (O) => {
  stat(BOX(80, .1, 80), matTex(texSol("herbe", "#5a9a3a"), [20, 20]), O.x, -.05, O.z);
  stat(BOX(1.6, .02, 8), matC("#b8b0a0", .9), O.x, .01, O.z + 4);
  stat(BOX(40, .05, 6), matC("#4a4a50", .9), O.x, .0, O.z + 11);
  // maison
  const facade = matC("#e8dcc8", .85), toit = matC("#8a3a2a", .7);
  stat(BOX(9, 5.4, 7), facade, O.x, 2.7, O.z - 3.5);
  const t1 = new THREE.Mesh(new THREE.CylinderGeometry(.01, 5.4, 2.6, 4, 1), toit); t1.rotation.y = Math.PI / 4; t1.scale.set(1.25, 1, .95); t1.position.set(O.x, 6.7, O.z - 3.5); t1.castShadow = true; scene.add(t1);
  const p = porte(O.x, O.z + .01, 0, "#7a2a2a", 1.0, 2.2);
  for (const x of [-2.8, 2.8]) { fenetre(O.x + x, 1.6, O.z + .02, 0, 1.2, 1.1, "jour").vitre.material.color.set(0x6688aa); fenetre(O.x + x, 4.0, O.z + .02, 0, 1.2, 1.0, "jour").vitre.material.color.set(0x6688aa); }
  stat(BOX(1.6, .12, 1.2), matC("#a8a098", .9), O.x, .06, O.z + .6);
  const paillasson = mur(new THREE.PlaneGeometry(.9, .55).rotateX(-Math.PI / 2), matC("#8a6a3a", 1), O.x, .125, O.z + .7);
  const appl = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), matLum(0xffd890, 2)); appl.position.set(O.x + .8, 2.4, O.z + .1); scene.add(appl);
  // barrière, arbre, poubelles
  for (let x = -12; x <= 12; x += .5) if (Math.abs(x) > .9) stat(BOX(.08, .8, .06), MAT.blanc, O.x + x, .4, O.z + 8);
  stat(BOX(24, .06, .06), MAT.blanc, O.x, .7, O.z + 8);
  stat(new THREE.CylinderGeometry(.22, .3, 3, 8), MAT.bois, O.x - 6, 1.5, O.z + 3);
  for (let i = 0; i < 5; i++) stat(new RoundedBoxGeometry(2.2, 1.8, 2.2, 2, .4), matC("#3a7a2a", .8), O.x - 6 + (hash(i) - .5) * 1.4, 3.6 + hash(i + 3) * 1.3, O.z + 3 + (hash(i + 7) - .5) * 1.4, hash(i) * 2, hash(i + 1) * 2, 0);
  for (const x of [3.6, 4.4]) { bloc(scene, .6, .9, .6, matC(x < 4 ? "#2a6a3a" : "#3a3a40", .6), O.x + x, .45, O.z + 1.2, .05); bloc(scene, .64, .06, .64, MAT.noir, O.x + x, .92, O.z + 1.2, .02); }
  for (let i = 0; i < 6; i++) stat(new RoundedBoxGeometry(5, 3 + hash(i) * 2, 5, 2, .3), matC(["#d8c8b0", "#c8a890", "#b0c0c8"][i % 3], .85), O.x + (i - 2.5) * 12, 2, O.z - 20);
  return {
    slots: { porte: [0, 1.2, Math.PI, "debout"], allee: [0, 4, Math.PI, "debout"], poubelle: [3.4, 2.2, Math.PI * .8, "debout"], pelouse: [-2.2, 3.5, Math.PI * .85, "debout"], seuil: [0, .6, 0, "debout"], paillasson: [0, .7, 0] },
    cams: [[[3.5, 1.7, 9.5], [0, 2.2, 0]], [[0, 1.3, 4.2], [0, 1.1, 0]], [[-4.5, 1.6, 6], [1.5, 1.2, 1.2]], [[0, .9, 2.4], [0, .3, .6]]],
    box: [-20, 20, .4, 20, .3, 12],
    amb: o => o.nuit ? AMB.nuitExt : o.soir ? AMB.soirExt : AMB.jourExt,
    maj(t, lt, o) { appl.material.color.setScalar(o.nuit ? 2 : .4); if (o.nuit) { lumiere(L(O, .8, 2.3, .5), 0xffc070, 8 * vacille(t, o.vacille), 7); } },
  };
};

// ===== ascenseur avec miroir (la pièce reflétée est construite derrière le miroir) =====
DECORS.ascenseur = (O) => {
  const W = 1.7, D = 1.7, H = 2.4, MZ = -D / 2;
  const metal = matC("#a8acb4", .35, .7), solM = matC("#3a3a40", .8);
  for (const s of [1, -1]) {   // s=1 : cabine réelle (z > MZ) ; s=-1 : reflet
    const zc = MZ + s * D / 2;
    mur(new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2), solM, O.x, 0, O.z + zc);
    mur(new THREE.PlaneGeometry(W, D).rotateX(Math.PI / 2), matC("#d8d8d8", .6), O.x, H, O.z + zc);
    for (const x of [-1, 1]) mur(new THREE.PlaneGeometry(D, H), metal, O.x + x * W / 2, H / 2, O.z + zc, -x * Math.PI / 2);
    mur(new THREE.PlaneGeometry(W, H), metal, O.x, H / 2, O.z + MZ + s * D, s > 0 ? Math.PI : 0);
    stat(BOX(.04, .04, D - .2), MAT.metal, O.x - W / 2 + .06, .95, O.z + zc); stat(BOX(.04, .04, D - .2), MAT.metal, O.x + W / 2 - .06, .95, O.z + zc);
    for (const x of [-.42, .42]) stat(BOX(.8, 2.1, .02), matC("#c0c4cc", .3, .8), O.x + x, 1.05, O.z + MZ + s * (D - .02));
    stat(BOX(.6, .06, .6), matLum(0xf0f4ff, 1.4), O.x, H - .03, O.z + zc);
  }
  // vitre du miroir : légère teinte
  const vitre = new THREE.Mesh(new THREE.PlaneGeometry(W - .1, H - .3), new THREE.MeshPhysicalMaterial({ color: 0xc8d8e8, transparent: true, opacity: .08, roughness: 0, metalness: .2 })); vitre.position.set(O.x, H / 2, O.z + MZ); scene.add(vitre);
  stat(BOX(W, .06, .05), MAT.metal, O.x, .14, O.z + MZ); stat(BOX(W, .06, .05), MAT.metal, O.x, H - .14, O.z + MZ);
  const ecran = new THREE.Mesh(new THREE.PlaneGeometry(.3, .2), new THREE.MeshBasicMaterial({ map: texPanneau("0", "#080808", "#ff3020", 256, 170, 140), toneMapped: false }));
  ecran.position.set(O.x, 2.25, O.z + MZ + D - .01); ecran.rotation.y = Math.PI; scene.add(ecran);
  const ecranR = ecran.clone(); ecranR.position.z = O.z + MZ - D + .01; ecranR.rotation.y = 0; ecranR.scale.x = -1; scene.add(ecranR);
  return {
    miroirZ: MZ,
    slots: { centre: [0, .1, Math.PI, "debout"], devant: [0, -.3, Math.PI, "debout"], porte: [0, .55, 0, "debout"] },
    cams: [[[.55, 1.75, .78], [-.15, 1.4, -1.6]], [[-.6, 1.5, .8], [.2, 1.3, -1.4]], [[0, 2.2, .82], [0, .8, -1.2]]],
    box: [-.75, .75, -.6, .8, .5, 2.3],
    amb: () => AMB.nuitInt,
    maj(t, lt, o) {
      if (o.etage !== undefined) { const m = texCache("et" + o.etage, () => texPanneau(String(o.etage), "#080808", "#ff3020", 256, 170, 140)); ecran.material.map = m; ecranR.material.map = m; }
      const k = vacille(t, o.vacille); lumiere(L(O, 0, 2.2, .1), 0xe8f0ff, 5 * k, 5); lumiere(L(O, 0, 2.2, MZ - D / 2), 0xe8f0ff, 5 * k, 5);
    },
  };
};

// ===== couloir (immeuble, vieux, hôtel) =====
DECORS.couloir = (O, o0 = {}) => {
  const style = o0.style || "immeuble", W = 2.4, Lg = 18, H = 2.6;
  const S = { immeuble: { sol: "carreaux", solC: "#b8b0a0", solC2: "#a8a090", mur: "#d8d0b8", murTex: null, porte: "#7a5a3a" }, vieux: { sol: "parquet", solC: "#5a3a22", mur: "#6a2a2a", mur2: "#5a2222", murTex: "papier", porte: "#3a2414" }, hotel: { sol: "moquette", solC: "#7a1a2a", solC2: "#c8a040", mur: "#e8d8b8", mur2: "#d8c8a8", murTex: "rayures", porte: "#5a3a22" } }[style];
  const sol = matTex(texSol(S.sol, S.solC, S.solC2), [W / 2, Lg / 2]);
  mur(new THREE.PlaneGeometry(W, Lg).rotateX(-Math.PI / 2), sol, O.x, 0, O.z - Lg / 2 + 2);
  mur(new THREE.PlaneGeometry(W, Lg).rotateX(Math.PI / 2), matC("#e8e4dc", .9), O.x, H, O.z - Lg / 2 + 2);
  const murM = S.murTex ? matTex(texSol(S.murTex, S.mur, S.mur2), [Lg / 1.5, H / 1.5], .9) : matC(S.mur, .9);
  for (const s of [-1, 1]) mur(new THREE.PlaneGeometry(Lg, H), murM, O.x + s * W / 2, H / 2, O.z - Lg / 2 + 2, -s * Math.PI / 2);
  mur(new THREE.PlaneGeometry(W, H), murM, O.x, H / 2, O.z - Lg + 2, 0); mur(new THREE.PlaneGeometry(W, H), murM, O.x, H / 2, O.z + 2, Math.PI);
  const portes = []; const nums = o0.numeros || [];
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const k = i * 2 + (s > 0 ? 1 : 0); const z = O.z - 1 - i * 3.2; portes.push(porte(O.x + s * (W / 2 - .01), z, -s * Math.PI / 2, S.porte, .95, 2.1, nums[k] ?? String((o0.etage || 6) * 100 + k + 1))); }
  porte(O.x, O.z - Lg + 2.02, 0, S.porte, .95, 2.1);
  const bougies = [], plafo = [];
  for (let i = 0; i < 6; i++) { const z = O.z - .4 - i * 3.2;
    if (style === "vieux") for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .16, 8), matC("#f0e8d0", .6)); b.position.set(O.x + s * (W / 2 - .12), 1.7, z + .6); scene.add(b); stat(BOX(.12, .03, .12), matC("#b08a3a", .3, .7), O.x + s * (W / 2 - .1), 1.61, z + .6); bougies.push(V(O.x + s * (W / 2 - .12), 1.84, z + .6)); }
    else { const p = new THREE.Mesh(BOX(.5, .04, .5), matLum(0xfff4e0, 1.5)); p.position.set(O.x, H - .02, z); scene.add(p); plafo.push(p); }
  }
  return {
    portes,
    slots: { debut: [0, .8, Math.PI, "debout"], porte1: [.42, -1.05, Math.PI / 2, "debout"], seuil1: [1.05, -.95, -Math.PI / 2, "debout"], milieu: [0, -6, Math.PI, "debout"], fond: [0, -14, 0, "debout"], porteG: [-.35, -1, -Math.PI / 2, "debout"] },
    cams: [[[.5, 1.65, 1.6], [-.1, 1.2, -10]], [[-.6, 1.4, -4.5], [.4, 1.3, 1]], [[0, 2.2, -13.5], [0, 1, -2]], [[.7, 1.5, -.4], [-.2, 1.4, -4]]],
    box: [-1.0, 1.0, -15.5, 1.7, .3, 2.4],
    amb: () => style === "immeuble" && !o0.nuit ? AMB.soirInt : AMB.nuitInt,
    maj(t, lt, o) {
      const ouvre = o.ouvre; portes.forEach((p, i) => p.battant.rotation.y = ouvre && ouvre[0] === i ? -ouvre[1] * 1.4 * clamp(lt / 1.2) : 0);
      if (style === "vieux" || o.bougies) { bougies.forEach((b, i) => { NA.ajoute(b.x, b.y + Math.sin(t * 13 + i) * .01, b.z, C(0xffb040), .9, .22); NA.ajoute(b.x, b.y + .02, b.z, C(0xfff0c0), 1, .08); }); for (let i = 0; i < 4; i++) lumiere(V(O.x, 1.8, O.z - .4 - i * 3.4 + .6), 0xff9a40, 4 * (.85 + .15 * Math.sin(t * 17 + i * 3)), 5); }
      else { const k = vacille(t, o.vacille); plafo.forEach(p => p.material.color.setScalar(1.5 * k)); for (let i = 0; i < 4; i++) lumiere(V(O.x, 2.3, O.z - .4 - i * 3.2), 0xfff0d8, 4 * k, 5); }
    },
  };
};

// ===== chantier de nuit =====
DECORS.chantier = (O) => {
  stat(BOX(120, .1, 120), matTex(texSol("terre", "#6a5236"), [30, 30]), O.x, -.05, O.z);
  stat(BOX(7, .06, 120), matC("#2a2a2e", .9), O.x + 6, .01, O.z);
  // barrières et cônes
  for (let i = 0; i < 10; i++) { const z = O.z - 8 + i * 2.2; bloc(scene, .1, 1, .1, MAT.blanc, O.x + 2.6, .5, z, .01); const b = bloc(scene, .06, .3, 2, matC(i % 2 ? "#e83a2a" : "#f0f0f0", .6), O.x + 2.6, .85, z + 1.1, .01); }
  for (let i = 0; i < 6; i++) stat(new THREE.ConeGeometry(.18, .5, 10), matC("#f06a1a", .6), O.x - 3 + i * 1.3, .25, O.z + 3.5);
  // pelleteuse
  const pj = matC("#e8b020", .5); bloc(scene, 2.4, 1.4, 3, pj, O.x - 5, 1.2, O.z - 4, .1); bloc(scene, 1.8, 1.4, 1.6, matC("#2a3038", .2, .3), O.x - 5.1, 2.5, O.z - 4.4, .08); bloc(scene, 2.8, .7, 3.6, MAT.noir, O.x - 5, .35, O.z - 4, .2);
  const bras = bloc(scene, .4, .4, 4, pj, O.x - 4.5, 2.8, O.z - 1.4, .05); bras.rotation.x = .5; bloc(scene, 1.0, .8, .8, matC("#5a5a5a", .4, .6), O.x - 4.5, 1.1, O.z + .4, .05);
  // tas de terre, trou
  for (let i = 0; i < 4; i++) stat(new THREE.SphereGeometry(1.4 + hash(i), 10, 8), matC("#5a4228", .95), O.x - 2 + i * 1.8, -.4, O.z - 7 - hash(i) * 2);
  // borne KM 0
  const borne = G(); bloc(borne, .55, .9, .3, matC("#c8c0b0", .9), 0, .45, 0, .06); const dome = new THREE.Mesh(new THREE.CylinderGeometry(.275, .275, .3, 16, 1, false, 0, Math.PI), matC("#c8302a", .7)); dome.rotation.z = Math.PI / 2; dome.rotation.y = Math.PI / 2; dome.position.y = .9; borne.add(dome);
  const tb = new THREE.Mesh(new THREE.PlaneGeometry(.45, .35), new THREE.MeshStandardMaterial({ map: tex(toile(256, 200, (g) => { g.fillStyle = "#e8e0d0"; g.fillRect(0, 0, 256, 200); texte(g, "KM", 128, 60, 70, "#1a1a1a"); texte(g, "0", 128, 145, 100, "#1a1a1a"); })) })); tb.position.set(0, .55, .151); borne.add(tb);
  borne.position.set(O.x, 0, O.z); borne.rotation.y = -.3;
  // projecteurs de chantier
  const proj = [[-7, 4], [4, -6]].map(([x, z]) => { stat(BOX(.12, 4, .12), MAT.metal, O.x + x, 2, O.z + z); const p = new THREE.Mesh(BOX(.6, .4, .1), matLum(0xfff4d0, 2.5)); p.position.set(O.x + x, 4, O.z + z); p.lookAt(O.x, 0, O.z); scene.add(p); return V(O.x + x, 3.8, O.z + z); });
  const lanternes = [];
  for (let i = 0; i < 12; i++) { const l = dyn(G()); const c = new THREE.Mesh(BOX(.16, .22, .16), matLum(0xffb050, 2.2)); l.add(c); bloc(l, .2, .03, .2, MAT.noir, 0, .13, 0, .01); lanternes.push(l); }
  return {
    lanternes,
    slots: { borne: [.9, .6, -Math.PI / 2 - .3, "debout"], chef: [1.8, 2.4, Math.PI * .9, "debout"], ouvrier: [-.9, .9, Math.PI / 2 + .3, "debout"], loin: [-2, -16, 0, "debout"], pres: [-.4, -1.0, .2, "debout"] },
    cams: [[[4.5, 2.2, 7], [0, .8, -2]], [[-2.2, 1.0, 2.6], [0, .7, 0]], [[1, 1.6, 4], [-2, 1.4, -18]], [[0, .6, 1.4], [0, .55, 0]]],
    box: [-30, 30, -30, 30, .3, 15],
    amb: o => o.brume ? AMB.brumeNuit : AMB.nuitExt,
    maj(t, lt, o) {
      for (const p of proj) lumiere(p, 0xfff0d0, (o.eteint ? 0 : 32) * vacille(t, o.vacille), 30);
      const n = o.lanternes || 0;
      lanternes.forEach((l, i) => { l.visible = i < n; if (!l.visible) return; const a = (i / Math.max(1, n)) * 2.2 - 1.1, r = (o.lanternesR ?? 18) - (o.approche || 0) * clamp(lt / 3) * 8; l.position.set(O.x + Math.sin(a) * r, 1.2 + Math.sin(t * 2 + i) * .04, O.z - Math.cos(a) * r); lueur(l.position, 0xffa040, .6, 1.8); });
    },
  };
};

// ===== salon d'une grande maison =====
DECORS.salon = (O) => {
  piece(O, { w: 7, d: 6, h: 2.9, sol: "parquet", solC: "#8a5a3a", murTex: "rayures", mur: "#c8b89a", mur2: "#bcab8c" });
  canape(O.x - .3, O.z - 1.6, 0, "#5a3a4a", 2.4);
  table(O.x - .3, O.z - .3, 1.1, .6, "#4a2e1a", .42);
  tele(O.x - .3, 1.05, O.z + 2.95, Math.PI, 1.4); stat(BOX(1.8, .5, .45), MAT.boisF, O.x - .3, .25, O.z + 2.7);
  const lp = lampe(O.x + 1.4, 1.5, O.z - 2.3, 0xffc070);
  etagere(O.x - 3.45, O.z - .5, Math.PI / 2, 2.2, 2.4);
  fenetre(O.x + .8, 1.6, O.z - 2.98, 0, 1.4, 1.3, "nuit");
  stat(new THREE.CylinderGeometry(1.6, 1.6, .02, 32), matC("#7a3a2a", .95), O.x - .3, .01, O.z - .4);
  const pe = porte(O.x + 3.49, O.z + 1.2, -Math.PI / 2, "#5a3a22", 1.0, 2.2);
  // escalier qui monte
  for (let i = 0; i < 10; i++) stat(BOX(1.0, .2, .3), MAT.bois, O.x + 2.9, .1 + i * .2, O.z - 2.6 + i * .3 * 0 + 0 - .0 + (i * .0), 0, 0, 0, 1, 1 + i * 0, 1);
  for (let i = 0; i < 10; i++) stat(BOX(1.0, .2 * (i + 1), .3), MAT.bois, O.x + 2.9, .1 * (i + 1), O.z - 2.85 + i * .3 - 3 + 3);
  plante(O.x - 2.8, O.z + 2.4, 1.3);
  const ecouteBebe = objet("talkie", { coul: "#e8e8f0" }); ecouteBebe.userData = 1;
  return {
    porte: pe,
    slots: { canape: [-.3, -1.4, 0, "assis"], centre: [.4, .4, 0, "debout"], porte: [2.8, 1.2, -Math.PI / 2, "debout"], entree: [2.6, 1.2, Math.PI / 2, "debout"], escalier: [2.4, -1.5, 0, "debout"], fenetre: [.8, -2.3, Math.PI, "debout"], table: [-.3, -.3, 0] },
    cams: [[[2.4, 1.8, 2.6], [-.8, 1.0, -1.5]], [[-2.8, 1.5, 2.3], [.5, 1.1, -1.4]], [[-.3, 1.3, 1.6], [-.3, .9, -1.6]], [[-1.5, 1.4, -2.3], [2.4, 1.3, 1.4]]],
    box: [-3.2, 3.2, -2.7, 2.7, .3, 2.7],
    amb: o => o.jour ? AMB.jourInt : AMB.nuitInt,
    maj(t, lt, o) {
      const k = (o.lampe ?? 1) * vacille(t, o.vacille); lp.abat.material.emissiveIntensity = .9 * k;
      lumiere(L(O, 1.4, 1.6, -2.1), 0xffb060, 9 * k, 7); lumiere(L(O, -.3, 2.5, .5), 0xffd8a0, 3 * k, 7); lumiere(L(O, .8, 1.6, -2.7), 0x6080d0, 2, 4);
      pe.battant.rotation.y = o.porteOuverte ? -1.3 * clamp(lt / 1.2) : 0;
      if (o.ecouteBebe) { ecouteBebe.visible = true; ecouteBebe.position.set(O.x - .3, .52, O.z - .3); ecouteBebe.rotation.set(-.3, 0, 0); ecouteBebe.voyant.visible = Math.sin(t * 20) > 0; }
    },
  };
};

// correspondances des noms de décors 2D
export const ALIAS = { chambreEnfant: ["chambre", {}], chambreG: ["chambre", { enfant: false }], escalierG: ["escalier", {}], cuisineG: ["cuisine", {}], salonG: ["salon", {}], jardin: ["maison", {}], maisonNuit: ["maison", { nuit: 1 }] };
