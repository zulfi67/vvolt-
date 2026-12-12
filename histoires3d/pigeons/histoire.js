// « Le pouvoir le plus nul » : Léo parle aux pigeons… et sauve la ville avec dix mille d'entre eux.
import {
  THREE, V, clamp, lerp, lisse, expoOut, doux, hash, hv, R, choix, C, motT, PL, scene, camera, toile, tex, matC, matLum, bloc, pivot, DYN,
  ambiance, regleAmbiance, Perso, camion, NA, NN, VIOLET, OR, BLEU, lueur, feu, aura, etincelles, poussiere, vent, eclair,
  explosionCubes, anneau, plan, orbite, sousPlan, IMPACTS, etat, lumiere, demarrer, poseRayon, RoundedBoxGeometry,
} from "../moteur3d/moteur.js";
import { construireVille, affiche, VILLE } from "../moteur3d/ville.js";

const JOUR = ambiance({ haut: 0x2a6ad8, mil: 0x80b8f0, hor: 0xe0f0ff, soleil: 0xfff4d0, sd: [.3, .55, -1], nuages: .5, brume: 0xb0cce8, bp: [50, 260], hemi: [0xd8e8ff, 0x7a6a5a, 1.45], cle: [0xfff4e0, 2.6], contre: [0xd0e0ff, .8], expo: 1.0 });
const HYPNO = ambiance({ haut: 0x2a0a4a, mil: 0x8a3ab0, hor: 0xff8ad8, soleil: 0xff60ff, sd: [0, .3, -1], nuages: .7, brume: 0x7a4a9a, bp: [40, 220], hemi: [0xe0b0ff, 0x3a2a4a, 1.15], cle: [0xffd0ff, 2.0], contre: [0xc060ff, 1.6], expo: 1.05 });
const GRIS = ambiance({ haut: 0x4a4a54, mil: 0x7a7a84, hor: 0xa8a8b0, soleil: 0xd0d0d8, sd: [0, .3, -1], nuages: 1, brume: 0x8a8a92, bp: [30, 180], hemi: [0xc8c8d8, 0x4a4a4a, 1.25], cle: [0xe8e8f0, 1.6], contre: [0xb0b0c0, 1.0], expo: 1.05 });
const SOLEIL = ambiance({ haut: 0x3a62c0, mil: 0xf0b080, hor: 0xffe0b0, soleil: 0xfff0c0, sd: [-.4, .2, -1], nuages: .4, brume: 0xe8c0a0, bp: [50, 260], hemi: [0xffe8d0, 0x6a5a4a, 1.4], cle: [0xffe0b0, 2.5], contre: [0xffb080, 1.3] });

// ---------- décor ----------
const NOMS0 = [["ÉCLAIRA", 98], ["MAX FORCE", 95], ["FANTÔME", 91], ["TORNADE", 88], ["MAGMA", 84], ["GIVRE", 80], ["BOUCLIER", 77], ["LÉO", 12]];
const NOMS1 = [["LÉO", 100], ["ÉCLAIRA", 98], ["MAX FORCE", 95], ["FANTÔME", 91], ["TORNADE", 88], ["MAGMA", 84], ["GIVRE", 80], ["BOUCLIER", 77]];
function texTableau(noms) {
  return tex(toile(512, 768, (g, w, h) => {
    g.fillStyle = "#1a2a4a"; g.fillRect(0, 0, w, h); g.strokeStyle = "#ffd84a"; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = "#ffd84a"; g.font = "900 62px Lilita, sans-serif"; g.textAlign = "center"; g.fillText("CLASSEMENT", w / 2, 92);
    noms.forEach(([n, s], i) => {
      const y = 160 + i * 74, leo = n === "LÉO";
      g.fillStyle = leo ? (i === 0 ? "#ffd84a" : "#ff4a3a") : "rgba(255,255,255,.08)"; g.fillRect(30, y - 46, w - 60, 62);
      g.fillStyle = leo ? "#1a1a1a" : "#fff"; g.font = "900 46px Lilita, sans-serif"; g.textAlign = "left"; g.fillText(`${i + 1}. ${n}`, 50, y); g.textAlign = "right"; g.fillText(s, w - 50, y);
    });
  }));
}
construireVille({ nuit: false, zMin: -60, zMax: 40, enseignes: ["CAFÉ", "PIZZA", "HÉROS", "CAPES", "GYM", "SUSHI", "MASQUES", "FLEURS", "SPORT", "BOULANGERIE"] });
const PLC = VILLE.place;
// banderole de l'école
const banniere = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.6), new THREE.MeshStandardMaterial({ map: tex(toile(1024, 190, (g, w, h) => { g.fillStyle = "#c8302a"; g.fillRect(0, 0, w, h); g.strokeStyle = "#ffd84a"; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = "#fff"; g.font = "900 120px Lilita, sans-serif"; g.textAlign = "center"; g.fillText("ÉCOLE DES HÉROS", w / 2, 140); })), side: THREE.DoubleSide }));
banniere.position.set(0, 12, PLC.z - 26); scene.add(banniere);
// tableau
const TAB = V(-9, 0, PLC.z + 4);
const tabMat0 = new THREE.MeshStandardMaterial({ map: texTableau(NOMS0), emissive: 0xffffff, emissiveMap: texTableau(NOMS0), emissiveIntensity: .35 });
const tabMat1 = new THREE.MeshStandardMaterial({ map: texTableau(NOMS1), emissive: 0xffffff, emissiveMap: texTableau(NOMS1), emissiveIntensity: .35 });
const tableau = (() => { const g = new THREE.Group(); scene.add(g); bloc(g, 4.4, 6.4, .3, matC("#3a2a1a", .7), 0, 4.2, -.1); for (const x of [-1.8, 1.8]) bloc(g, .25, 1.4, .25, matC("#3a2a1a", .7), x, .7, -.1);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(4, 6), tabMat0); p.position.set(0, 4.2, .07); g.add(p); g.panneau = p; g.position.copy(TAB); g.rotation.y = Math.PI / 2 - .3; return g; })();
// podium
const podium = (() => { const g = new THREE.Group(); scene.add(g); DYN.push({ g }); const m = [matC("#ffd84a", .4, .3), matC("#c8c8d0", .4, .3), matC("#c87a3a", .4, .3)];
  bloc(g, 1.4, 1.2, 1.4, m[0], 0, .6, 0, .05); bloc(g, 1.4, .8, 1.4, m[1], -1.45, .4, 0, .05); bloc(g, 1.4, .5, 1.4, m[2], 1.45, .25, 0, .05); return g; })();

// ---------- personnages ----------
const leo = new Perso({ face: "garcon", peau: 0xf2c8a0, haut: 0x4a9a4a, bas: 0x3a4a6a, type: "sweat", coiffure: "meche", cheveux: 0x6a3a1a, taille: .95 });
const HEROS = [
  new Perso({ face: "fille", peau: 0xf6d2b0, haut: 0xe85aa8, bas: 0xe85aa8, chaus: 0xffffff, bottes: true, brillant: true, type: "plain", cape: 0xffffff, embleme: { symbole: "★", fond: "#ffffff", coul: "#e85aa8", ceinture: "#ffffff" }, masque: "#a02a6a", coiffure: "queue", cheveux: 0xf0d060 }), // Éclaira : vole
  new Perso({ face: "garcon", peau: 0xd8a073, haut: 0x31b1b9, bas: 0x31b1b9, chaus: 0x1a6a70, bottes: true, type: "plain", embleme: { symbole: "?", fond: "#1a6a70", coul: "#ffffff" }, coiffure: "court", cheveux: 0x1a1a1b, masque: "#0a4a50" }), // Fantôme : invisible
  new Perso({ face: "moustache", peau: 0xc98e62, haut: 0xd8302a, bas: 0x2a2a3a, chaus: 0xffd84a, gants: 0xffd84a, bottes: true, brillant: true, type: "plain", embleme: { symbole: "F", fond: "#ffd84a", coul: "#d8302a" }, coiffure: "gomina", cheveux: 0x2a1a12, taille: 1.25 }), // Max Force
  new Perso({ face: "fille", peau: 0x8d5a3a, haut: 0x6a3ad8, bas: 0x6a3ad8, bottes: true, chaus: 0xffffff, type: "plain", cape: 0x3a1a8a, masque: "#2a1a6a", coiffure: "chignons", cheveux: 0x1a1010 }),
  new Perso({ face: "garcon", peau: 0xf2c8a0, haut: 0xf08a2a, bas: 0x2a2a2a, bottes: true, chaus: 0x2a2a2a, type: "plain", embleme: { symbole: "🔥", fond: "#2a2a2a", coul: "#ff8a2a" }, coiffure: "pics", cheveux: 0xd84a1a, masque: "#7a2a0a" }),
  new Perso({ face: "fille", peau: 0xf6d2b0, haut: 0x9ad8ff, bas: 0xffffff, bottes: true, chaus: 0x9ad8ff, type: "plain", cape: 0x5ab0f0, coiffure: "long", cheveux: 0xe8f4ff }),
  new Perso({ face: "garcon", peau: 0xb07850, haut: 0x3a8a3a, bas: 0x3a8a3a, bottes: true, chaus: 0xffd84a, gants: 0xffd84a, type: "plain", embleme: { symbole: "B", fond: "#ffd84a", coul: "#3a8a3a" }, coiffure: "casque", cheveux2: 0xc0c0c8 }),
  new Perso({ face: "garcon", peau: 0xf6d2b0, haut: 0x2a2a6a, bas: 0x2a2a6a, bottes: true, chaus: 0xc8302a, type: "plain", cape: 0xc8302a, masque: "#c8302a", coiffure: "meche", cheveux: 0x1a1a1a }),
  new Perso({ face: "fille", peau: 0xd8a072, haut: 0x2a9a8a, bas: 0x2a2a2a, type: "plain", cape: 0x1a5a50, coiffure: "couettes", cheveux: 0x4a2a1a }),
  new Perso({ face: "garcon", peau: 0x5a3a28, haut: 0xe8c020, bas: 0x2a2a2a, bottes: true, chaus: 0x2a2a2a, type: "plain", embleme: { symbole: "⚡", fond: "#2a2a2a", coul: "#e8c020" }, coiffure: "court", cheveux: 0x1a1010 }),
];
const [eclaira, fantome, force] = HEROS;
function opacite(p, a) { p.g.traverse(o => { if (o.isMesh) { const ms = Array.isArray(o.material) ? o.material : [o.material]; for (const m of ms) { m.transparent = a < 1 || m === p.visMat; m.opacity = a; m.depthWrite = a > .5; } } }); }
// Docteur Hypno : blouse, casque de verre géant à spirale
const texSpirale = tex(toile(256, 256, (g) => { g.fillStyle = "#fff"; g.fillRect(0, 0, 256, 256); g.strokeStyle = "#7a1ad8"; g.lineWidth = 16; g.beginPath(); for (let a = 0; a < 40; a += .05) { const r = a * 3.1; g.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g.stroke(); }));
let spirale, casque;
const docteur = new Perso({ face: "moustache", peau: 0xe8d0b8, haut: 0xf2f2f2, bas: 0x2a2a3a, type: "blouse", coiffure: "court", cheveux: 0xd8d8d8, gants: 0x2a8a3a, taille: 1.1, accessoire: (p) => {
  casque = new THREE.Group(); p.tp.add(casque); casque.position.y = .4;
  const verre = new THREE.Mesh(new THREE.SphereGeometry(1.15, 40, 24), new THREE.MeshPhysicalMaterial({ color: 0xcfe8ff, transparent: true, opacity: .28, roughness: .05, metalness: 0, depthWrite: false, side: THREE.DoubleSide }));
  verre.renderOrder = 5; casque.add(verre);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(.75, .85, .3, 24), matC("#6a6a78", .3, .7)); col.position.y = -.85; casque.add(col);
  const cerveau = new THREE.Mesh(new THREE.SphereGeometry(.35, 16, 12), new THREE.MeshStandardMaterial({ color: 0xff8ab0, emissive: 0xc02a6a, emissiveIntensity: .5, roughness: .6 })); cerveau.position.set(0, .55, -.1); cerveau.scale.set(1.2, .8, 1); casque.add(cerveau);
  spirale = new THREE.Mesh(new THREE.CircleGeometry(.5, 40), new THREE.MeshBasicMaterial({ map: texSpirale, toneMapped: false })); spirale.position.set(0, .45, 1.1); casque.add(spirale);
  for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .9, 8), matC("#888", .3, .8)); a.position.set(s * .7, 1.1, 0); a.rotation.z = -s * .5; casque.add(a); const b = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), matLum(0xd060ff, 2)); b.position.set(s * .93, 1.5, 0); casque.add(b); }
} });
// soucoupe
const soucoupe = (() => { const g = new THREE.Group(); scene.add(g); DYN.push({ g }); const m = matC("#9aa0b0", .25, .8);
  const d = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 2.4, .7, 40), m); g.add(d); const b = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 1.2, .5, 40), matC("#5a5a6a", .3, .7)); b.position.y = -.55; g.add(b);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, l = new THREE.Mesh(new THREE.SphereGeometry(.16, 10, 8), matLum(i % 2 ? 0xd060ff : 0x60f0ff, 2.5)); l.position.set(Math.cos(a) * 3.3, -.1, Math.sin(a) * 3.3); g.add(l); }
  return g; })();
// pigeons instanciés (corps + deux ailes)
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
function geoPigeonOk() {
  const parts = [];
  const add = (w, h, d, x, y, z, c) => { const g = new THREE.BoxGeometry(w, h, d).toNonIndexed(); g.translate(x, y, z); const col = new Float32Array(g.attributes.position.count * 3); const cc = C(c); for (let i = 0; i < col.length; i += 3) { col[i] = cc.r; col[i + 1] = cc.g; col[i + 2] = cc.b; } g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.deleteAttribute("uv"); parts.push(g); };
  add(.26, .24, .42, 0, .22, 0, 0x8a8e9a); add(.22, .1, .18, 0, .3, -.27, 0x6a6e7a);
  add(.17, .17, .17, 0, .42, .2, 0x7a7e8a); add(.18, .08, .08, 0, .34, .2, 0x4a8a6a); add(.06, .05, .09, 0, .41, .32, 0xe8b070);
  add(.045, .045, .02, .085, .45, .27, 0xff7a2a); add(.045, .045, .02, -.085, .45, .27, 0xff7a2a);
  add(.04, .12, .04, .06, .05, 0, 0xe86a6a); add(.04, .12, .04, -.06, .05, 0, 0xe86a6a);
  return mergeGeometries(parts);
}
const matPig = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .75 });
const NP = 2600;
const pigCorps = new THREE.InstancedMesh(geoPigeonOk(), matPig, NP), aileGeo = new THREE.BoxGeometry(.32, .03, .26).translate(.16, 0, 0);
const pigAG = new THREE.InstancedMesh(aileGeo, matC("#7a7e8a", .8), NP), pigAD = new THREE.InstancedMesh(aileGeo, matC("#7a7e8a", .8), NP);
for (const m of [pigCorps, pigAG, pigAD]) { m.frustumCulled = false; m.count = 0; m.castShadow = true; scene.add(m); }
let npg = 0; const _o = new THREE.Object3D(), _w = new THREE.Object3D(), _mm = new THREE.Matrix4();
function pigeon(x, y, z, ry, flap, k = 1, pitch = 0) {
  if (npg >= NP) return; const dx = x - camera.position.x, dy = y - camera.position.y, dz = z - camera.position.z; if (dx * dx + dy * dy + dz * dz < 6) return; k *= .78; _o.position.set(x, y, z); _o.rotation.set(pitch, ry, 0, "YXZ"); _o.scale.setScalar(k); _o.updateMatrix(); pigCorps.setMatrixAt(npg, _o.matrix);
  const a = flap === null ? .1 : Math.sin(flap) * .9;
  _w.position.set(.12, .3, 0); _w.rotation.set(0, 0, flap === null ? -.2 : a); _w.scale.set(1, 1, 1); _w.updateMatrix(); _mm.multiplyMatrices(_o.matrix, _w.matrix); pigAD.setMatrixAt(npg, _mm);
  _w.position.set(-.12, .3, 0); _w.rotation.set(0, Math.PI, flap === null ? -.2 : a); _w.updateMatrix(); _mm.multiplyMatrices(_o.matrix, _w.matrix); pigAG.setMatrixAt(npg, _mm);
  npg++;
}
// cadeaux de pigeons (taches blanches)
const taches = new THREE.InstancedMesh(new THREE.SphereGeometry(.09, 8, 6), matC("#f4f4ee", .4), 80); taches.frustumCulled = false; taches.count = 0; scene.add(taches);
const camionF = camion();

// ---------- outils ----------
const pc = (x, y, z) => V(x, y, z), PT = (...a) => motT(...a);
function hypnoFace(p, on) { return on ? "hypno" : null; }
const DOC = pc(0, 7.4, PLC.z - 6); // position de la soucoupe
// la foule de héros sur la place
function posHeros(i) { const a = (i / HEROS.length) * Math.PI * 1.3 + Math.PI * .85, r = 7.5 + (i % 3) * 1.4; return pc(Math.cos(a) * r, 0, PLC.z + 6 + Math.sin(a) * r * .5); }
function nueeCiel(t, centre, n, r, h, vit = 1, k = 1, graine = 0, rmin = null) {
  for (let i = 0; i < n; i++) {
    const a = hv(i, graine) * 6.283 + t * vit * (.6 + hv(i, graine + 1) * .5), rr = rmin === null ? r * (.3 + .7 * hv(i, graine + 2)) : rmin + (r - rmin) * hv(i, graine + 2), y = centre.y + (hv(i, graine + 3) - .5) * h + Math.sin(t * 2 + i) * .4;
    const x = centre.x + Math.cos(a) * rr, z = centre.z + Math.sin(a) * rr;
    pigeon(x, y, z, -a + (vit > 0 ? 0 : Math.PI), t * 22 + i, k, -.1);
  }
}
// ---------- scènes ----------
const S = {};
S.ville = {
  cam: (lt, d, u) => plan(u, pc(-6, 24, 34), pc(-3, 14, 22), pc(0, 8, -10), pc(0, 6, -6), doux, 54, 50),
  run(t, lt, d) {
    regleAmbiance(JOUR);
    eclaira.set({ x: lerp(-14, 12, lt / d), y: 10 + Math.sin(lt) * .5, z: 6, ry: Math.PI / 2, rx: 1.3, jambes: [.1, -.1], bg: [-.2, -.2], bd: [-3, .1], expr: "joie", cape: 1.4 });
    force.set({ x: 3, z: -6, ry: -.3, bg: [-3.0, -.3], bd: [-3.0, .3], expr: "fier" }); camionF.visible = true; camionF.position.set(3, 3.4, -6.6); camionF.rotation.set(0, Math.PI / 2, 0); camionF.scale.setScalar(.5);
    HEROS.slice(3).forEach((p, i) => p.set({ x: (i % 2 ? 6.6 : -6.6), z: 6 - i * 4, ry: i % 2 ? -Math.PI / 2 : Math.PI / 2, marche: t * 5 + i, amp: .5, expr: "joie" }));
    for (let i = 0; i < 14; i++) pigeon(-6 + (i % 7) * .6, .2, 10 + Math.floor(i / 7) * .7, i, null, 1);
  },
};
const tVol = () => PT("Voler", "pouvoirs", .1), tInv = () => PT("invisible", "pouvoirs", .4), tCam = () => PT("camions", "pouvoirs", .75);
S.pouvoirs = {
  cam: (lt, d, u, t) => {
    const c1 = tInv() - PL.pouvoirs.a - .25, c2 = tCam() - PL.pouvoirs.a - .25;
    if (lt < c1) { const x = lerp(5, -4, lt / c1); return { p: pc(x + .2, 9.9, 9.2), l: pc(x - 1.1, 10.3, 4), fov: 46 }; }
    if (lt < c2) return plan((lt - c1) / (c2 - c1), pc(-4.0, 1.9, 9.8), pc(-4.2, 1.85, 9.3), pc(-6.6, 1.4, 5), pc(-6.6, 1.4, 5), doux, 46, 42);
    return plan((lt - c2) / (d - c2), pc(1.6, .8, 2.6), pc(1.4, .6, 2.2), pc(0, 3.6, -3), pc(0, 4.2, -3), expoOut, 52, 56);
  },
  run(t, lt, d) {
    regleAmbiance(JOUR);
    const c1 = tInv() - PL.pouvoirs.a - .25, c2 = tCam() - PL.pouvoirs.a - .25;
    if (lt < c1) { const u = lt / c1, p = pc(lerp(5, -4, u), 10, 4); eclaira.set({ x: p.x, y: p.y, z: p.z, ry: -Math.PI / 2, rx: 1.35, jambes: [.1, -.1], bg: [-.2, -.2], bd: [-3, .1], expr: "joie", cape: 1.5 }); vent(t, p, .5, 1.5, 30); }
    else if (lt < c2) { const u = (lt - c1) / (c2 - c1), a = 1 - lisse(.25, .85, u);
      fantome.set({ x: -6.6, z: 5, ry: .5, bg: [0, -.4], bd: [-1.3, .4], expr: "moque" }); opacite(fantome, Math.max(.03, a)); if (a < .05) fantome.g.visible = false;
      for (let i = 0; i < 40 * (1 - a) * a * 4; i++) NA.ajoute(-6.6 + (hv(i, 3) - .5), hv(i, 4) * 2.2, 5 + (hv(i, 5) - .5) * .6, C(0x9ff0ff), .4, .12); }
    else { const k = lisse(0, .9, lt - c2); force.set({ x: 0, z: -3, ry: .2, bg: [-3.1 * k, -.3], bd: [-3.1 * k, .3], jambes: [-.2, .2, .15], expr: k < 1 ? "effort" : "fier", tremble: k < 1 ? t * 30 : 0 });
      camionF.visible = true; camionF.scale.setScalar(.62); camionF.position.set(0, lerp(0, 3.0, k), -3.6); camionF.rotation.set(0, Math.PI / 2 + .3, 0);
      if (lt - c2 < .3) poussiere(t, pc(0, 0, -3.6), tCam() - .25, { r: 4, n: 80 }); }
    opacite(fantome, 1);
    if (lt >= c1 && lt < c2) { const a = 1 - lisse(.25, .85, (lt - c1) / (c2 - c1)); opacite(fantome, Math.max(.03, a)); }
  },
};
S.leo = {
  cam: (lt, d, u) => plan(u, pc(4.6, 1.6, 12.2), pc(5.6, 1.45, 13.6), pc(8, 1.3, 15), pc(8, 1.35, 15), doux, 46, 38),
  run(t, lt, d) {
    regleAmbiance(JOUR);
    leo.set({ x: 7.95, y: .02, z: 15, ry: -Math.PI / 2, jambes: [-1.45, -1.35], bg: [-.9, .15], bd: [-1.5, -.1], penche: .05, expr: "neutre", tete: [.05, 0] });
    const h = leo.tete(); pigeon(h.x, h.y + .3 * .95, h.z, -Math.PI / 2 + Math.sin(t * 3) * .3, null, 1.1);
    for (let i = 0; i < 6; i++) pigeon(6.4 + hash(i) * .6, .2, 13.8 + i * .45, -Math.PI / 2 + (hash(i * 3) - .5) * 1.4, null, 1, Math.sin(t * 6 + i) > .6 ? .5 : 0);
  },
};
S.pigeons = {
  cam: (lt, d, u) => plan(u, pc(4.3, 1.7, 12.3), pc(4.6, 1.6, 12.7), pc(7.2, .8, 15), pc(7.2, .85, 15), doux, 50, 46),
  run(t, lt, d) {
    regleAmbiance(JOUR);
    leo.set({ x: 7.95, y: .02, z: 15, ry: -Math.PI / 2, jambes: [-1.45, -1.35], bg: [-.9, .15], bd: [-.9, -.15], penche: .55, tete: [.4, 0], expr: lt % 1 < .5 ? "joie" : "rire" });
    for (let i = 0; i < 7; i++) { const a = (i / 7 - .5) * 2.2, x = 7.0 - Math.cos(a) * .9, z = 15 + Math.sin(a) * 1.0; pigeon(x, .2, z, Math.atan2(7.95 - x, 15 - z), null, 1.15, Math.sin(t * 7 + i * 2) > .5 ? -.35 : .05); }
  },
};
S.ragots = {
  cam: (lt, d, u) => plan(u, pc(6.3, 1.75, 14.0), pc(6.5, 1.7, 14.2), pc(7.9, 1.55, 15.2), pc(7.9, 1.55, 15.2), doux, 44, 40),
  run(t, lt, d) {
    regleAmbiance(JOUR);
    const ex = ["surpris", "rire", "surpris", "joie"][Math.floor(lt / (d / 4)) % 4];
    leo.set({ x: 7.95, y: .02, z: 15, ry: -Math.PI / 2, jambes: [-1.45, -1.35], bg: [-.9, .15], bd: [-.9, -.15], tete: [0, .35], expr: ex });
    leo.g.updateMatrixWorld(true); const h = leo.t.localToWorld(V(.33, .82, 0)); pigeon(h.x, h.y, h.z, -Math.PI / 2 + 1.2, null, 1.1, Math.sin(t * 9) > 0 ? .3 : 0);
  },
};
S.ecole = {
  cam: (lt, d, u) => sousPlan(u, .62,
    v => plan(v, pc(-3.4, 6.2, PLC.z + 8.5), pc(-3.6, 3.2, PLC.z + 8.2), pc(-9, 5.8, PLC.z + 4), pc(-9, 2.8, PLC.z + 4), doux, 46, 46),
    v => plan(v, pc(-8.6, 1.6, PLC.z + 4.6), pc(-8.3, 1.6, PLC.z + 4.8), pc(-5.5, 1.3, PLC.z + 6), pc(-5.5, 1.3, PLC.z + 6), doux, 46, 42)),
  run(t, lt, d) {
    regleAmbiance(JOUR); tableau.panneau.material = tabMat0;
    leo.set({ x: -5.5, z: PLC.z + 6, ry: -2.2, bg: [0, -.05], bd: [0, .05], penche: .1, tete: [.25, 0], expr: "triste" });
    for (let i = 0; i < 3; i++) pigeon(-5.2 + i * .5, .2, PLC.z + 7.2, Math.PI + i, null, 1);
  },
};
S.moque = {
  cam: (lt, d, u) => orbite(u, pc(0, 0, PLC.z + 8), 3.0, 1.4, -.6, .1, 1.2, 54),
  run(t, lt, d) {
    regleAmbiance(JOUR);
    leo.set({ x: 0, z: PLC.z + 8, ry: Math.PI + .3, bg: [0, -.05], bd: [0, .05], penche: .15, tete: [.3, 0], expr: "triste" });
    HEROS.forEach((p, i) => { const a = i / HEROS.length * Math.PI * 2, r = 2.4 + (i % 2) * .5, x = Math.cos(a) * r, z = PLC.z + 8 + Math.sin(a) * r, fl = Math.sin(t * 10 + i) * .5;
      p.set({ x, z, ry: Math.atan2(-x, PLC.z + 8 - z), expr: i % 2 ? "rire" : "moque", bg: i % 3 === 0 ? [-1.5, -.1] : [-.3, -.9 - fl], bd: i % 3 === 0 ? [0, .1] : [-.3, .9 + fl], saut: Math.max(0, Math.sin(t * 8 + i)) * .1 }); });
  },
};
S.hypno = {
  cam: (lt, d, u) => plan(u, pc(2, 1.4, PLC.z + 16), pc(1.4, 1.6, PLC.z + 13), pc(0, 12, PLC.z - 6), pc(0, 8.5, PLC.z - 6), doux, 54, 46),
  run(t, lt, d) {
    regleAmbiance(JOUR, HYPNO, lisse(0, 1.6, lt));
    const k = expoOut(clamp(lt / 2.2)); const sp = DOC.clone().add(V(0, (1 - k) * 22, 0));
    soucoupe.visible = true; soucoupe.position.copy(sp); soucoupe.rotation.y = t * .5;
    docteur.set({ x: sp.x, y: sp.y + .35, z: sp.z, ry: Math.sin(t) * .1, bg: [-2.6, -.4], bd: [-2.6, .4], expr: lt > 2 ? "rire" : "mechant" }); spirale.rotation.z = -t * 6;
    HEROS.forEach((p, i) => { const q = posHeros(i); p.set({ x: q.x, z: q.z, ry: Math.PI + Math.atan2(q.x, -q.z + PLC.z) * .3, tete: [-.4, 0], expr: "surpris" }); });
    lumiere(sp.clone().add(V(0, -1, 0)), 0xd060ff, 20, 30);
  },
};
S.rayon = {
  cam: (lt, d, u) => sousPlan(u, .45,
    v => plan(v, pc(1.8, 9.2, PLC.z - 2.2), pc(1.4, 9.0, PLC.z - 2.8), pc(0, 9.2, PLC.z - 6), pc(0, 9.2, PLC.z - 6), doux, 42, 36),
    v => plan(v, pc(9, 7, PLC.z + 18), pc(8, 5, PLC.z + 17), pc(0, 3, PLC.z + 2), pc(0, 2, PLC.z + 4), doux, 56, 54)),
  run(t, lt, d) {
    regleAmbiance(HYPNO);
    soucoupe.visible = true; soucoupe.position.copy(DOC); soucoupe.rotation.y = t * .5;
    docteur.set({ x: DOC.x, y: DOC.y + .35, z: DOC.z, ry: 0, bg: [-1.6, -.3], bd: [-1.6, .3], expr: "rire" }); spirale.rotation.z = -t * 14;
    const tr = PT("rayon", "rayon", .2) - PL.rayon.a, on = lt > tr;
    const src = docteur.tete().add(V(0, .4, 1.1));
    if (on) { for (let i = 0; i < 5; i++) anneau(src.clone().add(V(0, -i * .2, (lt - tr) * 0)), t, PL.rayon.a + tr + i * .35 + Math.floor((lt - tr) / 1.75) * 1.75, { r: 30, vie: 1.75, rx: -.5, coul: i % 2 ? 0xd060ff : 0x60f0ff }); lueur(src, 0xd060ff, .5, 2); lumiere(src, 0xd060ff, 6, 30); }
    HEROS.forEach((p, i) => { const q = posHeros(i), touche = on && lt > tr + .4 + i * .08;
      p.set({ x: q.x, z: q.z, ry: Math.PI + Math.atan2(q.x, -q.z + PLC.z) * .3, tete: [-.4, 0], expr: touche ? "hypno" : "peur", bg: touche ? [-1.55, -.05] : [-2.4, -.4], bd: touche ? [-1.55, .05] : [-2.4, .4], tremble: touche ? 0 : t * 20 }); });
  },
};
S.zombies = {
  cam: (lt, d, u) => plan(u, pc(1.5, 2.6, PLC.z + 18), pc(1.0, 2.4, PLC.z + 16.5), pc(0, 2.2, PLC.z + 3), pc(0, 3, PLC.z), doux, 52, 52),
  run(t, lt, d) {
    regleAmbiance(HYPNO);
    soucoupe.visible = true; soucoupe.position.copy(DOC); soucoupe.rotation.y = t * .5; docteur.set({ x: DOC.x, y: DOC.y + .35, z: DOC.z, bg: [-2.6, -.4], bd: [-2.6, .4], expr: "rire" }); spirale.rotation.z = -t * 14;
    HEROS.forEach((p, i) => { const q = posHeros(i), dir = DOC.clone().setY(0).sub(q), L = dir.length(), s = Math.min(L - 2, lt * .7); dir.normalize();
      p.set({ x: q.x + dir.x * s, z: q.z + dir.z * s, ry: Math.atan2(dir.x, dir.z), marche: t * 3 + i, amp: .3, bg: [-1.55, -.05], bd: [-1.55, .05], expr: "hypno", roulis: Math.sin(t * 3 + i) * .08, tete: [.1, 0] }); });
    const b = DOC.clone().add(V(0, -1, 0)); poseRayon(b, DOC.clone().setY(0), t, 2.6, 0xc060ff);
    for (let i = 0; i < 12; i++) { const k = i / 12; pigeon(-1 + (i % 4) * .7, .2, PLC.z + 11 + Math.floor(i / 4) * .6, Math.PI * (1 + hash(i)), null, 1); }
  },
};
S.seul = {
  cam: (lt, d, u) => plan(u, pc(0, 13, PLC.z + 22), pc(0, 7, PLC.z + 18), pc(0, 1, PLC.z + 9), pc(0, 1.2, PLC.z + 9), doux, 46, 44),
  run(t, lt, d) {
    regleAmbiance(HYPNO);
    soucoupe.visible = true; soucoupe.position.copy(DOC); soucoupe.rotation.y = t * .5; docteur.set({ x: DOC.x, y: DOC.y + .35, z: DOC.z, bg: [-1, -.4], bd: [-1, .4], expr: "mechant" }); spirale.rotation.z = -t * 6;
    leo.set({ x: 0, z: PLC.z + 9, ry: Math.PI, bg: [0, -.08], bd: [0, .08], expr: "determine" });
    HEROS.forEach((p, i) => { const a = i / HEROS.length * Math.PI * 2; p.set({ x: Math.cos(a) * 2.6, z: DOC.z + Math.sin(a) * 2.6, ry: a + Math.PI, bg: [-1.55, 0], bd: [-1.55, 0], expr: "hypno", roulis: Math.sin(t * 2 + i) * .06 }); });
    pigeon(.6, .2, PLC.z + 9.3, Math.PI, null, 1);
    for (let i = 0; i < 60; i++) { const u = (t * .3 + hash(i)) % 1; NN.ajoute(-10 + u * 20, .3 + hash(i * 3) * 2, PLC.z + 4 + hash(i * 7) * 10, C(0xd0c0e0), .3 * Math.sin(Math.PI * u), .15); }
  },
};
S.rire = {
  cam: (lt, d, u) => plan(u, pc(1.6, 9.4, DOC.z + 4.8), pc(1.2, 9.5, DOC.z + 4.0), pc(0, 9.5, DOC.z), pc(0, 9.6, DOC.z), doux, 44, 38),
  run(t, lt, d) {
    regleAmbiance(HYPNO);
    soucoupe.visible = true; soucoupe.position.copy(DOC); soucoupe.rotation.y = t * .5; spirale.rotation.z = -t * 6;
    const doigt = lt > d * .45;
    docteur.set({ x: DOC.x, y: DOC.y + .35, z: DOC.z, ry: .1, penche: Math.sin(t * 14) * .06 - .1, bg: doigt ? [-.6, -.3] : [-.8, -.6], bd: doigt ? [-1.6, -.1] : [-.8, .6], expr: "rire", tete: [-.15 + Math.sin(t * 14) * .05, 0] });
  },
};
const tSiffle = () => PT("siffle", "siffle", .7);
S.siffle = {
  cam: (lt, d, u) => plan(u, pc(.6, 1.75, PLC.z + 6.2), pc(.4, 1.72, PLC.z + 6.6), pc(0, 1.65, PLC.z + 9), pc(0, 1.65, PLC.z + 9), doux, 44, 38),
  run(t, lt, d) {
    regleAmbiance(HYPNO);
    const ts = tSiffle() - PL.siffle.a, k = lisse(ts - .5, ts, lt);
    leo.set({ x: 0, z: PLC.z + 9, ry: Math.PI, bg: [0, -.08], bd: [-2.75 * k, -.35 * k], expr: k > .5 ? "ferme" : "determine", tete: [-.05, 0] });
    if (lt > ts) { const h = leo.tete().add(V(0, -.15, -.35)); for (let i = 0; i < 3; i++) anneau(h, t, tSiffle() + i * .25, { r: 6, vie: 1.2, rx: 0, coul: 0xffffff }); }
    pigeon(.6, .2, PLC.z + 9.3, Math.PI, lt > ts ? t * 20 : null, 1);
  },
};
S.gris = {
  cam: (lt, d, u) => plan(u, pc(3, 1.6, PLC.z + 12), pc(3, 1.5, PLC.z + 11), pc(2, 6, PLC.z + 40), pc(1.5, 14, PLC.z + 50), doux, 56, 58),
  run(t, lt, d) {
    regleAmbiance(HYPNO, GRIS, lisse(0, 1.2, lt));
    leo.set({ x: 0, z: PLC.z + 9, ry: 0, bg: [0, -.1], bd: [0, .1], tete: [-.4, 0], expr: "determine" });
    const n = Math.floor(lisse(.2, 1.6, lt) * 2400);
    nueeCiel(t * .5, pc(0, 22, PLC.z + 90 - lt * 12), n, 40, 18, .3, 1.4, 1);
    for (let i = 0; i < 3000 * lisse(0, 1.6, lt); i++) NN.ajoute((hash(i) - .5) * 160, 20 + hash(i * 3) * 30, PLC.z + 120 + hash(i * 7) * 80 - lt * 15, C(0x3a3a44), .7, .9);
  },
};
S.dixmille = {
  cam: (lt, d, u) => plan(u, pc(3, 2, PLC.z + 72), pc(2, 2.5, PLC.z + 64), pc(0, 20, PLC.z + 40), pc(0, 24, PLC.z + 30), doux, 60, 58),
  run(t, lt, d) {
    regleAmbiance(GRIS);
    soucoupe.visible = true; soucoupe.position.copy(DOC); soucoupe.rotation.y = t * .5; docteur.set({ x: DOC.x, y: DOC.y + .35, z: DOC.z, bg: [-2.6, -.4], bd: [-2.6, .4], expr: "peur" }); spirale.rotation.z = -t * 6;
    const c = pc(0, 26, PLC.z + 40 - lt * 8);
    nueeCiel(t, c, 2400, 15, 12, .8, 1.5, 3);
    for (let i = 0; i < 3500; i++) { const a = hv(i, 9) * 6.283 + t * .6, r = 8 + hv(i, 10) * 34; NN.ajoute(c.x + Math.cos(a) * r, c.y + (hv(i, 11) - .5) * 20, c.z + Math.sin(a) * r - 10, C(0x4a4a54), .8, .7); }
  },
};
S.attaque = {
  cam: (lt, d, u) => orbite(u, pc(DOC.x, DOC.y, DOC.z), 6.5, 2.2, 2.7, 3.6, 2.6, 50),
  run(t, lt, d) {
    regleAmbiance(GRIS);
    soucoupe.visible = true; soucoupe.position.copy(DOC); soucoupe.rotation.y = t * .5;
    docteur.set({ x: DOC.x, y: DOC.y + .35, z: DOC.z, bg: [-2.8 + Math.sin(t * 14) * .4, -.6], bd: [-2.8 - Math.sin(t * 14) * .4, .6], expr: "peur", tremble: t * 30 }); spirale.rotation.z = -t * 6;
    casque.updateMatrixWorld(true); const cc = casque.getWorldPosition(V(0, 0, 0)), rr = 1.15 * 1.1;
    const n = Math.floor(lisse(0, 2.2, lt) * 160);
    for (let i = 0; i < n; i++) { const th = Math.acos(1 - hash(i * 3) * 1.4), ph = hash(i * 7) * 6.283, nx = Math.sin(th) * Math.cos(ph), ny = Math.cos(th), nz = Math.sin(th) * Math.sin(ph);
      pigeon(cc.x + nx * rr, cc.y + ny * rr - .1, cc.z + nz * rr, ph + Math.PI / 2, Math.sin(t * 9 + i) > .3 ? t * 25 + i : null, 1.1, Math.sin(t * 12 + i) > .4 ? .5 : 0); }
    nueeCiel(t, pc(cc.x, cc.y, cc.z), 90, 3.4, 2.5, 1.6, 1.1, 5, 1.8); nueeCiel(t, pc(cc.x, cc.y, cc.z), 900, 22, 10, 1.0, 1.2, 6, 10);
    for (let i = 0; i < 60; i++) { const u = (t * 2 + hash(i)) % 1; NN.ajoute(cc.x + (hash(i * 3) - .5) * 4, cc.y + 1 - u * 6, cc.z + (hash(i * 5) - .5) * 4, C(0xb0b0b8), (1 - u) * .7, .2); }
  },
};
const tExplose = () => PT("explose", "explose", .25);
S.explose = {
  cam: (lt, d, u, t) => { const te = tExplose() - PL.explose.a;
    return lt < te + .5 ? plan(lt / (te + .5), pc(3, 6, DOC.z + 11), pc(3.2, 6.2, DOC.z + 12), pc(0, 8.8, DOC.z), pc(0, 8.8, DOC.z), doux, 50, 54)
      : plan((lt - te - .5) / (d - te - .5), pc(-3.2, 1.7, PLC.z + 9), pc(-2.8, 1.75, PLC.z + 8.2), pc(-1.6, 1.6, PLC.z + 4.8), pc(-1.6, 1.65, PLC.z + 4.8), doux, 44, 40); },
  run(t, lt, d) {
    const te = tExplose() - PL.explose.a, ap = lt - te;
    regleAmbiance(GRIS, JOUR, lisse(0, 1.5, ap));
    soucoupe.visible = true; soucoupe.position.copy(DOC); soucoupe.rotation.y = t * .5;
    casque.visible = ap < 0;
    docteur.set({ x: DOC.x, y: DOC.y + .35, z: DOC.z, bg: [-2.8, -.6], bd: [-2.8, .6], expr: ap < 0 ? "peur" : "surpris", tremble: t * 30 });
    const cc = docteur.tete().add(V(0, .4, 0));
    if (ap < 0) for (let i = 0; i < 140; i++) { const th = Math.acos(1 - hash(i * 3) * 1.4), ph = hash(i * 7) * 6.283; pigeon(cc.x + Math.sin(th) * Math.cos(ph) * 1.25, cc.y + Math.cos(th) * 1.25, cc.z + Math.sin(th) * Math.sin(ph) * 1.25, ph, t * 25 + i, 1.1); }
    else { explosionCubes(t, cc, tExplose(), { n: 120, v: 8, coul: 0xbfe0ff, taille: .4 }); etincelles(t, cc, tExplose(), { n: 200, cs: VIOLET, v: 10, taille: .25 }); anneau(cc, t, tExplose(), { r: 12, rx: 0, coul: 0xffffff }); etat.flash = Math.max(0, .8 - ap * 2.5);
      nueeCiel(t, cc.clone().add(V(0, 2 + ap * 4, 0)), 900, 6 + ap * 8, 6, 1.2, 1.2, 7); }
    HEROS.forEach((p, i) => { const a = i / HEROS.length * Math.PI * 2; const reveil = ap > .4 + i * .05;
      p.set({ x: Math.cos(a) * 3.4, z: PLC.z + 4.5 + Math.sin(a) * 1.4 + (i % 2) * 2, ry: Math.PI * .1 + (hash(i) - .5), bg: reveil ? [-2.6, -.6] : [-1.55, 0], bd: reveil ? [-.2, .2] : [-1.55, 0], expr: reveil ? "surpris" : "hypno", tete: reveil ? [.2, Math.sin(t * 3 + i) * .4] : [0, 0] }); });
  },
};
IMPACTS.push([0, 0, 1]);
const tCadeaux = () => PT("cadeaux", "cadeaux", .8);
S.cadeaux = {
  cam: (lt, d, u) => plan(u, pc(1.6, 1.3, PLC.z + 5.6), pc(1.2, 1.2, PLC.z + 4.9), pc(0, 1.0, PLC.z + 2.6), pc(0, 1.0, PLC.z + 2.6), doux, 44, 36),
  run(t, lt, d) {
    regleAmbiance(JOUR);
    casque.visible = false;
    docteur.set({ x: 0, y: -.32, z: PLC.z + 2.6, ry: .15, jambes: [-1.5, -1.3, .15], bg: [-.3, -.6], bd: [-.3, .6], penche: -.1, expr: lt > d * .6 ? "degoute" : "fatigue", tete: [-.25, 0] });
    const n = Math.min(70, Math.floor(lt * 26)); docteur.g.updateMatrixWorld(true); taches.count = 0;
    for (let i = 0; i < n; i++) {
      const part = i % 3 === 0 ? docteur.tp : docteur.t, lp = i % 3 === 0 ? V((hash(i) - .5) * .58, .55 + hash(i * 3) * .1, (hash(i * 5) - .5) * .58) : V((hash(i) - .5) * .62, .2 + hash(i * 3) * .62, .17);
      const w = part.localToWorld(lp); _o.position.copy(w); _o.rotation.set(0, 0, 0); _o.scale.set(1 + hash(i * 7), .5, 1 + hash(i * 9)); _o.updateMatrix(); taches.setMatrixAt(taches.count++, _o.matrix);
    }
    taches.instanceMatrix.needsUpdate = true;
    nueeCiel(t, pc(0, 6, PLC.z + 2.6), 300, 7, 3, 1.2, 1.1, 8);
    for (let i = 0; i < 12; i++) { const u = (t * 1.4 + hash(i)) % 1; NN.ajoute((hash(i * 3) - .5) * 1.4, 5 - u * 4.4, PLC.z + 2.6 + (hash(i * 5) - .5) * 1.2, C(0xf4f4ee), 1, .18); }
  },
};
S.premier = {
  cam: (lt, d, u) => sousPlan(u, .45,
    v => plan(v, pc(-3.4, 4.8, PLC.z + 8.5), pc(-3.7, 4.8, PLC.z + 8.0), pc(-9, 4.6, PLC.z + 4), pc(-9, 4.6, PLC.z + 4), doux, 46, 42),
    v => plan(v, pc(0, 2.6, PLC.z + 13), pc(0, 2.9, PLC.z + 11.4), pc(0, 2.4, PLC.z + 7), pc(0, 2.5, PLC.z + 7), doux, 46, 44)),
  run(t, lt, d) {
    regleAmbiance(SOLEIL); tableau.panneau.material = tabMat1; casque.visible = false;
    podium.visible = true; podium.position.set(0, 0, PLC.z + 7);
    leo.set({ x: 0, y: 1.2, z: PLC.z + 7, ry: 0, bg: [-2.9, -.3], bd: [-2.9, .3], expr: "rire", saut: Math.max(0, Math.sin(t * 6)) * .1 });
    HEROS.forEach((p, i) => { const x = (i - 4.5) * 1.2, z = PLC.z + 11 + (i % 2) * 1.2; p.set({ x, z, ry: Math.PI, bg: [-1.35, .1 + Math.abs(Math.sin(t * 15 + i)) * .35], bd: [-1.35, -.1 - Math.abs(Math.sin(t * 15 + i)) * .35], expr: "joie" }); });
    pigeon(.4, 2.9, PLC.z + 7, 0, null, 1);
    if (lt > d * .45) for (let i = 0; i < 160; i++) { const u = ((t * .35 + hash(i)) % 1); NN.ajoute((hash(i * 3) - .5) * 10, 7 - u * 7, PLC.z + 8 + (hash(i * 5) - .5) * 6, C([0xffd84a, 0xff5a8a, 0x5ab4ff, 0x7aff8a][i % 4]), .9, .3); }
  },
};
S.fin = {
  cam: (lt, d, u) => sousPlan(u, .45,
    v => plan(v, pc(1.3, 2.4, 10.5), pc(1.0, 2.15, 9.8), pc(0, 1.9, 7), pc(0, 1.9, 7.4), doux, 42, 40),
    v => plan(v, pc(1.0, 2.15, 9.8), pc(1.5, 7, 15), pc(0, 1.9, 7.4), pc(0, 1.5, 5), doux, 40, 50)),
  run(t, lt, d) {
    regleAmbiance(SOLEIL); casque.visible = false;
    const u = lt / d, z = 6 + lt * .25;
    leo.set({ x: 0, z, ry: 0, marche: u > .25 ? t * 5 : null, amp: .4, expr: u > .2 ? "fier" : "joie", tete: u > .2 && u < .4 ? [0, .5] : [0, 0] });
    const k = lisse(0, .22, u), sh = leo.tp.parent; leo.g.updateMatrixWorld(true);
    const ep = leo.t.localToWorld(V(.33, .82, 0)), st = pc(3, 6, z - 3);
    const p = st.lerp(ep, expoOut(k)); pigeon(p.x, p.y, p.z, -.2, k < 1 ? t * 22 : null, 1);
    HEROS.forEach((h, i) => { const s = i % 2 ? 1 : -1, x = s * (2.6 + Math.floor(i / 2) * .9), zz = z - 1 - Math.floor(i / 2) * 1.6;
      h.set({ x, z: zz, ry: Math.atan2(-x, z - zz), bd: i % 3 === 0 ? [-2.9, .2] : [0, .06], bg: [0, -.06], expr: i % 2 ? "joie" : "fier" }); });
    for (let i = 0; i < 12; i++) pigeon(-4 + (i % 6) * 1.4, .2, z + 3 + Math.floor(i / 6), hash(i) * 6, null, 1);
  },
};
demarrer({
  SCENES: S, proteges: [leo, docteur],
  apres: () => { for (const m of [pigCorps, pigAG, pigAD]) { m.count = npg; m.instanceMatrix.needsUpdate = true; } },
  global: () => { npg = 0; casque && (casque.visible = true); opacite(fantome, 1); taches.count = 0; },
  grands: [
    { txt: "LE POUVOIR<br>LE PLUS NUL", a: .05, b: 2.9 },
    { txt: "DERNIER", a: PT("dernier", "ecole", .5), b: PL.ecole.b - .2, cls: "rouge milieu" },
    { txt: "10 000", a: PT("Dix", "dixmille", .1), b: PL.dixmille.b, cls: "enorme milieu", depart: 3 },
    { txt: "PREMIER", a: PT("premier", "premier", .6), b: PL.premier.b, cls: "milieu" },
    { txt: "LE POUVOIR<br>LE PLUS NUL ?", a: PL.fin.a + 3.2, b: 99 },
  ],
});
