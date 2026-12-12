// « Dix secondes » : Maya arrête le temps dix secondes… jusqu'au jour où quelqu'un d'autre bouge dans le temps arrêté.
import {
  THREE, V, clamp, lerp, lisse, expoOut, doux, hash, hv, R, choix, C, motT, PL, scene, camera, toile, tex, matC, matLum, bloc, pivot, DYN,
  ambiance, regleAmbiance, Perso, garderCouleur, camion, bus, voiture, NA, NN, BLEU, lueur, etincelles, poussiere, vent, anneau, plan, orbite, sousPlan, IMPACTS, etat, lumiere, demarrer,
} from "../moteur3d/moteur.js";
import { construireVille, pluie, posePluie, VILLE } from "../moteur3d/ville.js";

const PLUIE = ambiance({ haut: 0x3a4250, mil: 0x6a7480, hor: 0x9aa2aa, soleil: 0xc0c8d0, sd: [0, .3, -1], nuages: 1, brume: 0x7a828c, bp: [25, 160], hemi: [0xc0c8d8, 0x3a3a40, 1.35], cle: [0xe0e8f0, 1.4], contre: [0xa0b0c0, 1.1], expo: 1.1 });
const SOLEIL = ambiance({ haut: 0x2a6ad8, mil: 0x80b8f0, hor: 0xe0f0ff, soleil: 0xfff4d0, sd: [.3, .55, -1], nuages: .4, brume: 0xb0cce8, bp: [50, 260], hemi: [0xd8e8ff, 0x7a6a5a, 1.45], cle: [0xfff4e0, 2.6], contre: [0xd0e0ff, .8] });
const NUIT = ambiance({ haut: 0x04060f, mil: 0x101a38, hor: 0x2a3458, soleil: 0x6080c0, etoiles: 1, nuages: .15, brume: 0x141c34, bp: [18, 120], hemi: [0x7080c0, 0x1a1420, .7], cle: [0x9ab0ff, .6], contre: [0x7a90ff, .8], expo: 1.2 });

construireVille({ nuit: false, zMin: -60, zMax: 40, enseignes: ["CAFÉ", "PIZZA", "MODE", "BANQUE", "CINÉMA", "SUSHI", "LIVRES", "FLEURS", "SPORT", "BOULANGERIE"] });
const PLC = VILLE.place;
pluie(1600);

// ---------- personnages ----------
const maya = new Perso({ face: "fille", peau: 0xe8b890, haut: 0xf2c020, bas: 0x2a3a5a, chaus: 0xd83a3a, bottes: true, type: "manteau", coiffure: "queue", cheveux: 0x2a1a12, taille: .95, lueur: "#7ad8ff" });
garderCouleur(maya);
const homme = new Perso({ face: "garcon", peau: 0xd8c0b0, haut: 0x111116, bas: 0x111116, chaus: 0x050505, gants: 0x0a0a0a, type: "manteau", coiffure: "chapeau", cheveux: 0x222222, cheveux2: 0x0c0c0e, taille: 1.15, lueur: "#9fe8ff" });
function parapluie(coul) { return (p) => { const m = p.bd.main; const t = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.1, 6), matC("#222", .5)); t.position.y = .55; m.add(t);
  const c = new THREE.Mesh(new THREE.ConeGeometry(1.0, .4, 10, 1, true), new THREE.MeshStandardMaterial({ color: coul, roughness: .5, side: THREE.DoubleSide })); c.position.y = 1.15; m.add(c); }; }
const PEAUX = [0xf6d2b0, 0xf2c8a0, 0xd8a070, 0xb07850, 0x8a5a3a, 0x5a3a28], CH = [0x222222, 0x4a2a1a, 0x8a5a2a, 0xe0c060, 0x6a6a6a];
const COIFF = ["court", "meche", "queue", "long", "chignons", "casquette", "gomina", "couettes"], HAUTS = [0xd83a3a, 0x3a8ad8, 0x3aa85a, 0x8a4ac8, 0xf07aa0, 0xe8e8e8, 0x2a2a3a, 0x30b0b0, 0xa86a3a];
const PASSANTS = [];
for (let i = 0; i < 14; i++) { const c = COIFF[i % COIFF.length], f = ["queue", "long", "chignons", "couettes"].includes(c);
  PASSANTS.push(new Perso({ face: f ? "fille" : (i % 5 === 2 ? "moustache" : "garcon"), peau: PEAUX[i % 6], haut: HAUTS[i % HAUTS.length], bas: choix([0x2a3a5a, 0x3a3a3a, 0x5a4a3a]), type: choix(["sweat", "manteau", "costume", "tshirt"]), coiffure: c, cheveux: CH[i % 5], cheveux2: HAUTS[(i + 3) % HAUTS.length], taille: .9 + hash(i) * .18, accessoire: i % 3 === 0 ? parapluie(HAUTS[(i * 2) % HAUTS.length]) : null })); }
const gardien = new Perso({ face: "garcon", peau: 0xd8a070, haut: 0x3aa85a, bas: 0x1a1a1a, type: "tshirt", coiffure: "casquette", cheveux2: 0x1a1a1a, taille: .8 });
const ami = new Perso({ face: "garcon", peau: 0xf2c8a0, haut: 0xd83a3a, bas: 0x1a1a1a, type: "tshirt", coiffure: "meche", cheveux: 0x8a5a2a, taille: .85 });

// ---------- objets ----------
const CAM = camion(), BUS = bus();
const garees = [voiture(0x3a8ad8), voiture(0xf0f0f0), voiture(0xd83a3a), voiture(0x2a2a2e)];
const table = (() => { const g = new THREE.Group(); scene.add(g); DYN.push({ g }); bloc(g, .9, .06, .9, matC("#f0f0f0", .4), 0, .95, 0, .02); bloc(g, .08, .95, .08, matC("#333", .5, .5), 0, .48, 0); bloc(g, .5, .04, .5, matC("#333", .5, .5), 0, .02, 0); return g; })();
const verre = (() => { const g = new THREE.Group(); scene.add(g); DYN.push({ g }); const v = new THREE.Mesh(new THREE.CylinderGeometry(.06, .05, .16, 12), new THREE.MeshPhysicalMaterial({ color: 0xd8f0ff, transparent: true, opacity: .45, roughness: .05 })); g.add(v);
  const j = new THREE.Mesh(new THREE.CylinderGeometry(.055, .045, .1, 12), matC("#f0a020", .3)); j.position.y = -.025; g.add(j); return g; })();
const gouttesJus = new THREE.InstancedMesh(new THREE.SphereGeometry(.025, 6, 4), matC("#f0a020", .3), 30); gouttesJus.frustumCulled = false; scene.add(gouttesJus); gouttesJus.count = 0;
const ballon = (() => { const g = new THREE.Group(); scene.add(g); DYN.push({ g }); const t = tex(toile(128, 64, (x) => { x.fillStyle = "#fff"; x.fillRect(0, 0, 128, 64); x.fillStyle = "#111"; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(10 + i * 22, i % 2 ? 18 : 44, 8, 0, 7); x.fill(); } }));
  const b = new THREE.Mesh(new THREE.SphereGeometry(.16, 20, 14), new THREE.MeshStandardMaterial({ map: t, roughness: .5 })); b.castShadow = true; g.add(b); return g; })();
const but = (() => { const g = new THREE.Group(); scene.add(g); DYN.push({ g }); const m = matC("#f4f4f4", .4); bloc(g, .12, 2.0, .12, m, -2.4, 1, 0); bloc(g, .12, 2.0, .12, m, 2.4, 1, 0); bloc(g, 4.92, .12, .12, m, 0, 2, 0);
  const filet = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 2), new THREE.MeshStandardMaterial({ map: tex(toile(64, 64, (x) => { x.strokeStyle = "#fff"; x.lineWidth = 2; for (let i = 0; i <= 64; i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 64); x.moveTo(0, i); x.lineTo(64, i); x.stroke(); } }), [6, 3]), transparent: true, alphaTest: .3, side: THREE.DoubleSide })); filet.position.set(0, 1, -1); g.add(filet); return g; })();
// éclaboussures de la fontaine
const BUSX = 4.9, ZC = -53, KC = (14 - Math.sqrt(196 - 8 * 13)) / 4;

// ---------- temps du monde ----------
const Tf = motT("fige", "claque", .7), Tr = motT("repart", "repart", .2), Tf2 = PL.lendemain.a + 1.4;
const tw = t => t < Tf ? t : t < Tr ? Tf : Tf + (t - Tr);
function camionEtat(t) {
  const w = tw(t), s = w - Tf; let x = 0, z, ry = Math.PI, choc = 0;
  if (s <= 0) z = ZC - s * 14;
  else { const k = Math.min(s, KC); z = ZC - 14 * k + 2 * k * k; x = -2.2 * lisse(0, KC, s); ry = Math.PI + .22 * Math.sin(Math.PI * clamp(s / KC)); if (s > KC) choc = s - KC; }
  if (t >= Tf && t < Tr) { z += .15 * lisse(PL.c5.a, PL.c5.a + 1.5, t); }
  return { x, z, ry, choc };
}
function busX(t) { const s = tw(t) - Tf; return s <= 0 ? BUSX + s * 1.6 : BUSX + 6 * s + 4 * s * s; }
function poseVehicules(t) {
  const c = camionEtat(t); CAM.visible = true; CAM.position.set(c.x, c.choc > 0 ? Math.sin(Math.min(c.choc, .3) * 10) * .15 : 0, c.z); CAM.rotation.set(c.choc > 0 ? -.05 * Math.exp(-c.choc * 3) : 0, c.ry, 0);
  BUS.visible = true; BUS.position.set(busX(t), 0, -62); BUS.rotation.set(0, Math.PI / 2, 0);
  [[-3.3, -20, 0], [3.3, -30, Math.PI], [-3.3, 6, 0], [3.3, 14, Math.PI]].forEach(([x, z, ry], i) => { const v = garees[i]; v.visible = true; v.position.set(x, 0, z); v.rotation.set(0, ry, 0); });
  return c;
}
function gel(t) { return lisse(Tf - .1, Tf + .35, t) * (1 - lisse(Tr - .05, Tr + .3, t)); }
// passants sur les trottoirs, figés selon le temps du monde
function passants(t, w, zc = -55, n = 14) {
  PASSANTS.slice(0, n).forEach((p, i) => { const s = i % 2 ? 1 : -1, x = s * (6.0 + (i % 3) * .7), v = (i % 4 < 2 ? 1 : -1) * (1.1 + hash(i) * .4), z = zc + ((i * 3.1 + w * v) % 22 + 22) % 22 - 11;
    p.set({ x, z, ry: v > 0 ? 0 : Math.PI, marche: w * 6 + i, amp: .6, bd: p.o.accessoire ? [-.55, .1] : [0, .06], expr: "neutre" }); });
}
const pc = (x, y, z) => V(x, y, z);

// ---------- scènes ----------
const S = {};
S.intro = {
  cam: (lt, d, u) => plan(u, pc(1.5, 1.75, 4.8), pc(.9, 1.7, 3.4), pc(0, 1.6, 0), pc(0, 1.7, 0), doux, 46, 38),
  run(t, lt, d) {
    regleAmbiance(PLUIE);
    const k = lisse(.6, 1.2, lt);
    maya.set({ x: 0, z: 0, ry: .3, bd: [-1.0 - k * 1.5, .2], bg: [-.2, -.06], expr: k > .5 ? "fier" : "neutre", tete: [-.1, 0] });
    etat.gel = lisse(1.1, 1.5, lt) * .9;
    posePluie(lt < 1.2 ? t : 1.2 + (t - lt), pc(0, 0, 0), 9, 1600, 18, .05);
    const g = maya.main("d"); if (lt > 1.2) { lueur(g, 0x9fe8ff, .5, .6); } anneau(g, t, PL.intro.a + 1.2, { r: 12, rx: 0, coul: 0x9fe8ff, vie: 1 });
    passants(t, lt < 1.2 ? t : 1.2, 0, 6);
  },
};
const tVerre = () => motT("verre", "petits", .4) - .5, tFoot = () => motT("foot", "petits", .8) - .45;
S.petits = {
  cam: (lt, d, u, t) => { const cf = tFoot() - PL.petits.a;
    if (lt < cf) return plan(lt / cf, pc(4.9, 1.6, -12.0), pc(5.1, 1.5, -11.7), pc(6.8, 1.15, -9.5), pc(6.8, 1.1, -9.5), doux, 46, 42);
    return plan((lt - cf) / (d - cf), pc(-2.4, 1.2, PLC.z + 13.4), pc(-2.7, 1.2, PLC.z + 13), pc(-5.8, 1.1, PLC.z + 9), pc(-5.8, 1.1, PLC.z + 9), doux, 46, 42); },
  run(t, lt, d) {
    regleAmbiance(SOLEIL);
    const cf = tFoot() - PL.petits.a;
    if (lt < cf) {
      table.visible = true; table.position.set(7, 0, -9.9);
      const fige = lt > .5 && lt < cf - .4, h = lt < .5 ? .25 - lt * lt * 2 : -.25;
      maya.set({ x: 6.2, z: -9.1, ry: 2.3, bd: lt > 1 ? [-1.0, .15] : [0, .06], bg: [0, -.06], expr: "fier", penche: lt > 1 ? .3 : 0 });
      verre.visible = true; const m = maya.main("d");
      if (lt < 1.2) { verre.position.set(7.3, .2 + h + .8, -9.4); verre.rotation.set(0, 0, .9 + lt); } else { verre.position.copy(m).add(V(0, .06, 0)); verre.rotation.set(0, 0, 0); }
      gouttesJus.count = 0; if (lt < 1.2) for (let i = 0; i < 10; i++) { const o = new THREE.Object3D(); o.position.set(7.3 + (hash(i) - .5) * .3, 1.0 + h + hash(i * 3) * .2, -9.4 + (hash(i * 5) - .5) * .2); o.updateMatrix(); gouttesJus.setMatrixAt(gouttesJus.count++, o.matrix); }
      gouttesJus.instanceMatrix.needsUpdate = true;
      etat.gel = fige ? .8 : 0;
    } else {
      const v = lt - cf; but.visible = true; but.position.set(-6, 0, PLC.z + 8); but.rotation.y = 0;
      gardien.set({ x: -6.6, z: PLC.z + 8.6, ry: 0, bg: [-2.6, -.6], bd: [-2.6, .6], jambes: [0, 0, .3], expr: "surpris", saut: .25, roulis: .25 });
      ami.set({ x: -4.4, z: PLC.z + 14, ry: Math.PI + .2, bd: [0, .06], bg: [0, -.06], jambes: [-.6, .3], expr: "determine" });
      const fige = v < 1.4; const bp = fige ? pc(-6.8, 1.6, PLC.z + 9) : pc(-6.8, 1.6, PLC.z + 9).lerp(pc(-5.2, .6, PLC.z + 7.6), lisse(1.4, 1.8, v));
      if (v > .2 && v < 1.4) bp.lerp(pc(-5.4, 1.0, PLC.z + 8.6), lisse(.3, 1.2, v));
      ballon.visible = true; ballon.position.copy(bp); ballon.rotation.set(t, 0, t);
      maya.set({ x: lerp(-4.2, -5.0, lisse(0, .6, v)), z: PLC.z + 9.4, ry: Math.PI + .6, bd: v > .3 && v < 1.3 ? [-2.4, .2] : [0, .06], bg: [0, -.06], marche: v < .6 ? t * 7 : null, expr: v > 1.5 ? "rire" : "fier" });
      etat.gel = fige ? .8 : 0;
      if (v > 1.5) { ami.set({ x: -4.4, z: PLC.z + 14, ry: Math.PI + .2, bg: [-2.8, -.3], bd: [-2.8, .3], expr: "joie", saut: Math.max(0, Math.sin(t * 9)) * .2 }); }
    }
  },
};
S.danger = {
  cam: (lt, d, u) => sousPlan(u, .55,
    v => plan(v, pc(-1.6, 2.0, -60), pc(-1.4, 2.1, -59.4), pc(0, 2, -20), pc(0, 2, -30), doux, 32, 30),
    v => plan(v, pc(6.4, 1.8, -60), pc(6.2, 1.9, -59.4), pc(0, 2.4, -65), pc(0, 2.4, -65), doux, 46, 42)),
  run(t, lt, d) {
    regleAmbiance(PLUIE); poseVehicules(t); posePluie(tw(t), pc(0, 0, -59), 16, 1600, 18, .05);
    passants(t, tw(t));
    lueur(CAM.localToWorld(V(-.85, 1, 5.6)), 0xfff2c0, .7, 3); lueur(CAM.localToWorld(V(.85, 1, 5.6)), 0xfff2c0, .7, 3);
  },
};
S.claque = {
  cam: (lt, d, u) => plan(u, pc(4.2, 1.8, -56.6), pc(4.4, 1.8, -57.0), pc(6.6, 1.9, -59.2), pc(6.6, 1.9, -59.2), doux, 48, 44),
  run(t, lt, d) {
    regleAmbiance(PLUIE); poseVehicules(t); posePluie(tw(t), pc(0, 0, -59), 16, 1600, 18, .05);
    const k = lisse(Tf - .6, Tf - .1, t);
    maya.set({ x: 6.6, z: -59.2, ry: -1.2, bd: [-2.6 * k, .3], bg: [-.2, -.06], expr: t > Tf ? "determine" : "peur", tete: [-.05, 0] });
    passants(t, tw(t));
    const m = maya.main("d"); anneau(m, t, Tf, { r: 25, rx: 0, ry: -1.2, coul: 0x9fe8ff, vie: 1.1 }); etincelles(t, m, Tf, { n: 80, cs: BLEU, v: 3, taille: .08 });
    etat.gel = gel(t); etat.flash = Math.max(0, .5 - Math.abs(t - Tf) * 3);
  },
};
S.pluie = {
  cam: (lt, d, u) => plan(u, pc(4.2, 1.2, -55), pc(2.4, 1.6, -57.5), pc(0, 1.6, -61), pc(0, 2, -63), doux, 46, 42),
  run(t, lt, d) {
    regleAmbiance(PLUIE); poseVehicules(t); posePluie(Tf, pc(0, 0, -59), 12, 1600, 18, .05); passants(t, Tf);
    maya.set({ x: 6.6, z: -59.2, ry: -1.6, bd: [0, .06], bg: [0, -.06], expr: "determine", tete: [0, -.3] });
    etat.gel = gel(t);
    lueur(CAM.localToWorld(V(-.85, 1, 5.6)), 0xfff2c0, .7, 3); lueur(CAM.localToWorld(V(.85, 1, 5.6)), 0xfff2c0, .7, 3);
  },
};
S.c9 = {
  cam: (lt, d, u) => plan(u, pc(-1.5, 1.2, -61.6), pc(-1.3, 1.2, -61.2), pc(4, 1.2, -58), pc(2.4, 1.2, -57.6), doux, 50, 48),
  run(t, lt, d) {
    regleAmbiance(PLUIE); poseVehicules(t); posePluie(Tf, pc(0, 0, -59), 12, 1600, 18, .05); passants(t, Tf);
    const x = lerp(6.4, 1.2, lisse(0, d, lt));
    maya.set({ x, z: lerp(-59.2, -59.4, lisse(0, d, lt)), ry: -1.5, marche: t * 11, amp: 1.0, penche: .25, expr: "determine" });
    etat.gel = gel(t);
    // les gouttes s'écartent autour de Maya
    for (let i = 0; i < 40; i++) { const a = hash(i) * 6.28, r = .5 + hash(i * 3) * .3; NA.ajoute(x + Math.cos(a) * r, .5 + hash(i * 5) * 1.6, -59.3 + Math.sin(a) * r, C(0xcfe8ff), .25, .06); }
  },
};
S.c7 = {
  cam: (lt, d, u) => sousPlan(u, .5,
    v => plan(v, pc(4.4, 1.4, -60.2), pc(4.1, 1.4, -60.1), pc(.6, 1.3, -59.0), pc(.6, 1.3, -59.0), doux, 52, 48),
    v => plan(v, pc(3.9, 2.3, -60.5), pc(3.7, 2.2, -60.45), pc(.2, 1.4, -58.6), pc(.2, 1.4, -58.6), doux, 54, 50)),
  run(t, lt, d) {
    regleAmbiance(PLUIE); poseVehicules(t); posePluie(Tf, pc(0, 0, -59), 12, 1600, 18, .05); passants(t, Tf);
    maya.set({ x: .6, z: -59.25, ry: 0, bg: [-1.5, -.15], bd: [-1.5, .15], penche: .45, jambes: [-.6, .5], expr: "effort", tremble: t * 40 });
    etat.gel = gel(t);
  },
};
S.c5 = {
  cam: (lt, d, u) => plan(u, pc(3.8, .6, -60.3), pc(3.6, .6, -60.2), pc(.6, .9, -59.0), pc(.6, .9, -59.0), doux, 50, 46),
  run(t, lt, d) {
    regleAmbiance(PLUIE); poseVehicules(t); posePluie(Tf, pc(0, 0, -59), 12, 1600, 18, .05); passants(t, Tf);
    maya.set({ x: .6, z: -59.25 + .15 * lisse(PL.c5.a, PL.c5.a + 1.5, t), ry: 0, bg: [-1.5, -.15], bd: [-1.5, .15], penche: .5, jambes: [-.7, .55], expr: "effort", tremble: t * 50 });
    etat.gel = gel(t); poussiere(t, pc(.6, 0, -59.3), PL.c5.a + .5, { r: 1.5, n: 40, taille: .5, coul: 0x8a8a90 });
  },
};
S.c3 = {
  cam: (lt, d, u) => sousPlan(u, .45,
    v => plan(v, pc(5.2, 2.0, -53.6), pc(5.0, 2.2, -54), pc(1.4, 1.8, -57.2), pc(1.4, 2.0, -57.2), doux, 48, 46),
    v => plan(v, pc(3.0, 2.8, -59.9), pc(2.9, 2.75, -59.7), pc(1.4, 2.5, -57.3), pc(1.4, 2.5, -57.3), doux, 46, 42)),
  run(t, lt, d) {
    regleAmbiance(PLUIE); poseVehicules(t); posePluie(Tf, pc(0, 0, -59), 12, 1600, 18, .05); passants(t, Tf);
    const k = lisse(0, .9, lt), tour = lisse(d * .5, d, lt);
    maya.set({ x: lerp(.6, 1.55, lisse(0, .5, lt)), y: k * .75, z: lerp(-59.1, -57.2, lisse(0, .5, lt)), ry: lerp(-.8, -Math.PI / 2, k), bg: [-1.4 - tour * .6, -.1], bd: [-2.0 + tour * .8, .2], penche: .2, jambes: k < 1 ? [-.9 * Math.sin(k * 6), .3] : [-.3, .1], expr: "effort" });
    if (tour > 0) { CAM.volant.rotation.z = tour * 2; }
    etat.gel = gel(t);
  },
};
S.c1 = {
  cam: (lt, d, u) => plan(u, pc(.5, 2.55, -57.0), pc(.55, 2.55, -57.05), pc(1.55, 2.5, -57.2), pc(1.55, 2.5, -57.2), doux, 36, 32),
  run(t, lt, d) {
    regleAmbiance(PLUIE); poseVehicules(t); posePluie(Tf, pc(0, 0, -59), 12, 1600, 18, .05);
    maya.set({ x: 1.55, y: .75, z: -57.2, ry: -Math.PI / 2, bg: [-2.0, -.1], bd: [-1.2, .2], expr: "ferme" });
    etat.gel = gel(t); etat.teinte = 0xff6060; etat.tk = .8;
  },
};
S.repart = {
  cam: (lt, d, u) => sousPlan(u, .4,
    v => plan(v, pc(6.6, 1.4, -56), pc(6.3, 1.6, -57.5), pc(0, 1.6, -63), pc(-1, 1.6, -69), doux, 52, 54),
    v => plan(v, pc(6, 3.2, -67), pc(5.6, 3.6, -69), pc(-1.5, 1.6, -70), pc(-2, 1.4, -72), doux, 54, 52)),
  run(t, lt, d) {
    regleAmbiance(PLUIE); const c = poseVehicules(t); posePluie(tw(t), pc(0, 0, -67), 18, 1600, 18, .05); passants(t, tw(t));
    const s = tw(t) - Tf;
    maya.set({ x: lerp(1.55, 6.2, lisse(0, .4, s)), y: lerp(.75, 0, lisse(0, .3, s)), z: lerp(-57.2, -56, lisse(0, .4, s)), ry: -1.6, bd: [0, .06], bg: [0, -.06], expr: "surpris", jambes: s < .3 ? [-.5, .4] : null });
    etat.gel = gel(t);
    if (c.choc > 0) { const p = CAM.localToWorld(V(0, 1, 6)), age = c.choc;
      for (let i = 0; i < 260; i++) { const a = hv(i, 1) * 6.28, v = 3 + hv(i, 2) * 6, vy = 4 + hv(i, 3) * 7, tt = Math.min(age, 1.6);
        NA.ajoute(p.x + Math.cos(a) * v * tt, Math.max(0, p.y + vy * tt - 9.8 * tt * tt / 2), p.z - Math.abs(Math.sin(a)) * v * tt * .5 - 1, C(0xcfe8ff), (1 - tt / 1.6) * .6, .25); }
      poussiere(t, p, Tr + KC, { r: 4, n: 80, coul: 0xd8e8ff, taille: 1.6, a: .4 }); }
  },
};
IMPACTS.push([Tr + KC, .6, 4]);
S.sauves = {
  cam: (lt, d, u) => sousPlan(u, .5,
    v => plan(v, pc(4, 2.4, -58), pc(4.4, 2.4, -58.2), pc(10, 2.3, -62), pc(10.5, 2.3, -62), doux, 46, 44),
    v => plan(v, pc(4.4, 1.7, -53.4), pc(4.6, 1.7, -53.9), pc(6.2, 1.5, -56), pc(6.2, 1.55, -56), doux, 46, 42)),
  run(t, lt, d) {
    regleAmbiance(PLUIE); poseVehicules(t); posePluie(tw(t), pc(6, 0, -59), 14, 1600, 18, .05); passants(t, tw(t));
    BUS.position.set(lerp(9, 11, lt / d), 0, -62);
    maya.set({ x: 6.2, z: -56, ry: -1.0 + Math.sin(lt * 1.5) * .3, bd: [0, .06], bg: [0, -.06], expr: lt > d * .6 ? "fier" : "neutre", tete: [0, Math.sin(lt * 2) * .2] });
    PASSANTS.slice(0, 4).forEach((p, i) => p.set({ x: 7.2 + i * .7, z: -54 - i * 1.4, ry: -1.6 + i * .5, tete: [0, Math.sin(t * 2 + i) * .5], expr: "surpris", bd: p.o.accessoire ? [-.55, .1] : [0, .06] }));
  },
};
// --- le lendemain soir ---
const ZN = 10;
function figesNuit(t, k = 1) { PASSANTS.forEach((p, i) => { const s = i % 2 ? 1 : -1, x = s * (1.8 + (i % 4) * 1.4), z = ZN - 4 - i * 1.9; const w = Math.min(t, Tf2);
  p.set({ x, z: z + (w % 3) * .2 * s, ry: s > 0 ? Math.PI * .8 : -Math.PI * .2, marche: w * 6 + i, amp: .6, bd: p.o.accessoire ? [-.55, .1] : [0, .06], expr: i % 3 ? "neutre" : "rire" }); }); }
function nuitBase(t) {
  regleAmbiance(NUIT); garees.forEach((v, i) => { v.visible = true; v.position.set(i % 2 ? 3.3 : -3.3, 0, ZN - 8 - i * 9); v.rotation.set(0, i % 2 ? Math.PI : 0, 0); });
  for (const l of VILLE.lampes.slice(0, 1)) lumiere(l, 0xffd090, 12, 18);
  lumiere(pc(4.4, 5.8, ZN), 0xffd090, 12, 18); lumiere(pc(-4.4, 5.8, ZN - 12), 0xffd090, 10, 18);
  for (let i = 0; i < 120; i++) NA.ajoute((hash(i) - .5) * 14, .3 + hash(i * 3) * 4, ZN - hash(i * 7) * 30, C(0xcfe8ff), .25, .05);
}
S.lendemain = {
  cam: (lt, d, u) => orbite(u, pc(0, 0, ZN), 4.2, 1.2, .3, -.7, 1.3, 50),
  run(t, lt, d) {
    nuitBase(t); figesNuit(t);
    const cl = lisse(1.0, 1.4, lt);
    maya.set({ x: Math.sin(lt * 2) * .4, z: ZN, ry: lt * 2.2, bd: lt < 1.6 ? [-2.6 * cl, .3] : [-2.9, .5 + Math.sin(lt * 6) * .3], bg: lt < 1.6 ? [-.2, -.06] : [-2.9, -.5 - Math.sin(lt * 6) * .3], expr: lt > 1.5 ? "rire" : "fier", saut: lt > 1.6 ? Math.max(0, Math.sin(lt * 6)) * .25 : 0 });
    etat.gel = lisse(1.3, 1.6, lt) * .85;
    anneau(maya.main("d"), t, Tf2, { r: 18, rx: 0, coul: 0x9fe8ff });
  },
};
S.bouge = {
  cam: (lt, d, u) => sousPlan(u, .45,
    v => plan(v, pc(.8, 1.8, ZN - 1.8), pc(.6, 1.8, ZN - 1.6), pc(0, 1.75, ZN), pc(0, 1.75, ZN), doux, 42, 36),
    v => plan(v, pc(.35, 1.9, ZN - 1.0), pc(.35, 1.9, ZN - 1.2), pc(0, 1.6, ZN - 30), pc(0, 1.6, ZN - 30), doux, 40, 26)),
  run(t, lt, d) {
    nuitBase(t); figesNuit(t); etat.gel = .85;
    maya.set({ x: 0, z: ZN, ry: Math.PI, bd: [0, .06], bg: [0, -.06], expr: lt > .3 ? "surpris" : "joie", tete: [0, 0] });
    homme.set({ x: 0, z: ZN - 30 + lt * .6, ry: 0, marche: t * 2.4, amp: .35, expr: "neutre" });
  },
};
S.homme = {
  cam: (lt, d, u) => plan(u, pc(-.9, .45, ZN - 9), pc(-.8, .5, ZN - 10.5), pc(0, 2.3, ZN - 18), pc(0, 2.3, ZN - 16), doux, 44, 40),
  run(t, lt, d) {
    nuitBase(t); figesNuit(t); etat.gel = .85;
    const z = ZN - 26 + lt * 2.6; homme.set({ x: 0, z, ry: 0, marche: t * 2.6, amp: .38, expr: "neutre" });
    maya.set({ x: 0, z: ZN, ry: Math.PI, expr: "peur" });
  },
};
S.dans = {
  cam: (lt, d, u) => plan(u, pc(.4, 1.6, ZN - 9), pc(.3, 1.65, ZN - 9.4), pc(0, 1.9, ZN - 15), pc(0, 2.0, ZN - 14), doux, 44, 42),
  run(t, lt, d) {
    nuitBase(t); figesNuit(t); etat.gel = .85;
    const z = ZN - 17 + lt * 2.4; homme.set({ x: 0, z, ry: 0, marche: t * 2.6, amp: .38, expr: "eveil" });
    // il effleure les gouttes figées : elles se remettent à tomber derrière lui
    for (let i = 0; i < 60; i++) { const y = 2.5 - ((lt * 2 + hash(i)) % 1) * 2.5; NA.ajoute((hash(i * 3) - .5) * 1.6, y, z - .5 - hash(i * 5) * 2, C(0xcfe8ff), .4, .06); }
    lumiere(homme.tete(), 0x9fe8ff, 4, 5);
  },
};
S.sourit = {
  cam: (lt, d, u) => plan(u, pc(.6, 2.5, ZN - 1.4), pc(.5, 2.5, ZN - 1.8), pc(0, 2.45, ZN - 4.2), pc(0, 2.45, ZN - 4.2), doux, 42, 34),
  run(t, lt, d) {
    nuitBase(t); figesNuit(t); etat.gel = .85;
    homme.set({ x: 0, z: ZN - 4.2, ry: .05, expr: lt > .6 ? "eveilSourire" : "eveil", tete: [-.05, 0] });
    maya.set({ x: .1, z: ZN, ry: Math.PI, expr: "peur" });
    lumiere(homme.tete().add(V(0, 0, 1.5)), 0x9fe8ff, 1.0, 4);
  },
};
const tMain = () => motT("lève", "main", .1) + .3;
S.main = {
  cam: (lt, d, u, t) => { const tm = tMain() - PL.main.a + .5;
    return lt < tm ? plan(lt / tm, pc(4.2, 2.2, ZN - .4), pc(4.3, 2.25, ZN - .8), pc(0, 1.8, ZN - 1.7), pc(0, 1.8, ZN - 1.9), doux, 50, 48)
      : orbite((lt - tm) / (d - tm), pc(0, 0, ZN), 2.8, 1.6, .9, -.4, 1.55, 44); },
  run(t, lt, d) {
    nuitBase(t); figesNuit(t); etat.gel = .85;
    const tm = tMain() - PL.main.a, k = lisse(tm - .5, tm, lt), fige = lt > tm;
    const ang = lt > tm + .5 ? lerp(0, -1.2, lisse(tm + .5, d, lt)) : 0;
    homme.set({ x: Math.sin(ang) * 3.4, z: ZN - Math.cos(ang) * 3.4, ry: -ang, bd: [-1.6 * k, .1], bg: [0, -.06], expr: "eveilSourire", marche: lt > tm + .5 ? t * 2.5 : null, amp: .3 });
    maya.set({ x: 0, z: ZN, ry: Math.PI, bg: fige ? [-.9, -.3] : [0, -.06], bd: fige ? [-.9, .3] : [0, .06], expr: fige ? "peur" : "surpris", tremble: fige ? 0 : t * 20 });
    if (lt > tm - .1) { const h = homme.main("d"); anneau(h, t, tMain(), { r: 6, rx: 0, coul: 0xffffff, vie: .9 }); etincelles(t, maya.tete(), tMain() + .25, { n: 100, cs: BLEU, v: 2, taille: .08, g: 0 }); }
    if (fige) { for (let i = 0; i < 40; i++) NA.ajoute((hash(i) - .5) * .9, hash(i * 3) * 2.1, ZN + (hash(i * 5) - .5) * .5, C(0xcfefff), .4, .035); etat.gel = 1; etat.flash = Math.max(0, .5 - (lt - tm) * 2); }
  },
};
S.suite = {
  cam: (lt, d, u) => plan(u, pc(.3, 1.95, ZN - 1.6), pc(.2, 1.92, ZN - 1.1), pc(0, 1.85, ZN), pc(0, 1.85, ZN), doux, 40, 30),
  run(t, lt, d) {
    nuitBase(t); figesNuit(t); etat.gel = 1;
    maya.set({ x: 0, z: ZN, ry: Math.PI, bg: [-.9, -.3], bd: [-.9, .3], expr: "peur" });
    homme.set({ x: -1.1, z: ZN - 1.4, ry: .7, expr: "eveilSourire" });
    for (let i = 0; i < 40; i++) NA.ajoute((hash(i) - .5) * .9, hash(i * 3) * 2.1, ZN + (hash(i * 5) - .5) * .5, C(0xcfefff), .4, .035);
    etat.teinte = 0x000000; etat.tk = lisse(1.2, 2.5, lt) * .9;
  },
};
const tc = (m, s, d) => motT(m, s, d);
const NB = [["10", Tf], ["9", tc("Neuf", "c9", .05)], ["8", tc("Huit", "c9", .3)], ["7", tc("Sept", "c7", .05)], ["6", tc("Six", "c7", .25)], ["5", tc("Cinq", "c5", .05)], ["4", tc("Quatre", "c5", .35)], ["3", tc("Trois", "c3", .05)], ["2", tc("Deux", "c3", .25)], ["1", tc("Un", "c1", .1)]];
demarrer({
  SCENES: S, proteges: [maya, homme], garde: 1,
  global: () => { CAM.volant.rotation.z = 0; gouttesJus.count = 0; },
  grands: [
    { txt: "DIX<br>SECONDES", a: .05, b: 3.6, cls: "bleu" },
    ...NB.map(([n, a], i) => ({ txt: n, a, b: i < 9 ? NB[i + 1][1] : Tr, cls: (i === 9 ? "rouge" : "bleu") + " enorme", depart: 1.6 })),
    { txt: "TU VEUX<br>LA SUITE ?", a: motT("suite", "suite", .3) - .3, b: 99, cls: "bleu" },
  ],
});
