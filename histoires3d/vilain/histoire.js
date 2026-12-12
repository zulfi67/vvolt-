// « Le vrai héros » : le super-vilain payé pour perdre sauve la ville quand le héros s'enfuit.
import {
  THREE, V, clamp, lerp, lisse, expoOut, doux, hash, hv, R, choix, C, motT, PL, scene, camera, toile, tex, matC, matLum, bloc, pivot, DYN,
  ambiance, regleAmbiance, Perso, Geant, voiture, NA, NN, VIOLET, OR, BLEU, FEU, lueur, feu, aura, etincelles, poussiere, vent, eclair,
  explosionCubes, anneau, plan, orbite, sousPlan, IMPACTS, etat, lumiere, demarrer, instances, poseInst,
} from "../moteur3d/moteur.js";
import { construireVille, construireRuelle, affiche, VILLE } from "../moteur3d/ville.js";

// ---------- ambiances ----------
const MIDI = ambiance({ haut: 0x2a62d0, mil: 0x78b0f0, hor: 0xd8ecff, soleil: 0xfff4d0, sd: [.3, .55, -1], nuages: .55, brume: 0xa8c4e8, bp: [50, 260], hemi: [0xd8e8ff, 0x7a6a5a, 1.45], cle: [0xfff4e0, 2.6], contre: [0xd0e0ff, .8], expo: 1.0 });
const SOIR = ambiance({ haut: 0x3a3a80, mil: 0xd87a6a, hor: 0xffb070, soleil: 0xffa050, sd: [.5, .05, -1], nuages: .5, brume: 0x9a7a8a, bp: [40, 220], hemi: [0xffc8a8, 0x4a3a4a, 1.0], cle: [0xffa868, 1.6], contre: [0xff8060, 1.4], expo: 1.05 });
const NUIT = ambiance({ haut: 0x050818, mil: 0x12204a, hor: 0x2a3a6a, soleil: 0x6080c0, etoiles: 1, nuages: .1, brume: 0x101830, bp: [20, 140], hemi: [0x6a7abb, 0x1a1420, .55], cle: [0x8aa0ff, .5], contre: [0x6a80ff, .6], expo: 1.15 });
const MATIN = ambiance({ haut: 0x3a70c8, mil: 0x9ac0e8, hor: 0xffe0c0, soleil: 0xfff0c8, sd: [-.4, .25, -1], nuages: .45, brume: 0xb8c8e0, bp: [50, 260], hemi: [0xe0e8ff, 0x7a6a5a, 1.35], cle: [0xfff0d8, 2.4], contre: [0xffd0b0, 1.0] });
const MENACE = ambiance({ haut: 0x3a2034, mil: 0xa84a3a, hor: 0xff8a40, soleil: 0xffa040, sd: [.2, .15, -1], nuages: .85, brume: 0x8a5a4a, bp: [40, 200], hemi: [0xffb898, 0x3a2a2a, 1.1], cle: [0xffa878, 2.3], contre: [0xff6040, 1.6], expo: 1.05 });
const DORE = ambiance({ haut: 0x4a5ab0, mil: 0xf0a070, hor: 0xffd090, soleil: 0xffe0a0, sd: [-.4, .12, -1], nuages: .5, brume: 0xe0a888, bp: [50, 240], hemi: [0xffe0c0, 0x6a4a4a, 1.35], cle: [0xffc890, 2.4], contre: [0xffa070, 1.4] });

// ---------- décor ----------
const posterEclair = affiche([["CAPITAINE", 86, 560], ["ÉCLAIR", 130, 690]], "#1a4ad8", "#ffd84a", 512, 768, (g, w, h) => {
  g.fillStyle = "#f2c8a0"; g.fillRect(186, 120, 140, 140); g.fillStyle = "#f0c840"; g.fillRect(176, 96, 160, 50);
  g.fillStyle = "#222"; g.fillRect(216, 180, 22, 26); g.fillRect(276, 180, 22, 26); g.strokeStyle = "#222"; g.lineWidth = 8; g.beginPath(); g.arc(256, 220, 30, .2, Math.PI - .2); g.stroke();
  g.fillStyle = "#2456d8"; g.fillRect(146, 270, 220, 200); g.fillStyle = "#ffd84a"; g.beginPath(); g.moveTo(270, 290); g.lineTo(226, 370); g.lineTo(256, 370); g.lineTo(240, 440); g.lineTo(296, 350); g.lineTo(264, 350); g.closePath(); g.fill();
});
construireVille({
  nuit: false, zMin: -60, zMax: 40,
  affiches: [{ tex: posterEclair, x: -8.9, y: 9, z: 6, ry: Math.PI / 2, w: 4, h: 6 }, { tex: posterEclair, x: 8.9, y: 10, z: -24, ry: -Math.PI / 2, w: 4, h: 6 }],
});
const RU = V(60, 0, 0); construireRuelle(RU);

// ---------- personnages ----------
const eclairP = new Perso({ face: "garcon", peau: 0xf2c8a0, haut: 0x2456d8, bas: 0x2456d8, chaus: 0xffd84a, gants: 0xffd84a, bottes: true, brillant: true, type: "plain",
  cape: 0xd82a2a, embleme: { symbole: "eclair", fond: "#ffd84a", coul: "#d82a2a", ceinture: "#ffd84a" }, coiffure: "gomina", cheveux: 0xf0c840, taille: 1.08 });
const neant = new Perso({ face: "garcon", peau: 0xe8ccb8, haut: 0x1c1626, bas: 0x1c1626, chaus: 0x2a2238, gants: 0x2a2238, bottes: true, type: "plain",
  cape: 0x0c0a12, embleme: { symbole: "oeil", fond: "#0c0a12", coul: "#b050ff", ceinture: "#6a2aa8" }, masque: "#120a1c", lueur: "#c060ff", coiffure: "pics", cheveux: 0x15121a, taille: 1.05 });
const enfant = new Perso({ face: "garcon", peau: 0xd8a070, haut: 0xf08a2a, bas: 0x3a5a9a, type: "tshirt", coiffure: "casquette", cheveux: 0x4a2a1a, cheveux2: 0x2a7ac8, taille: .66 });
const FOULE = [];
const PEAUX = [0xf6d2b0, 0xf2c8a0, 0xd8a070, 0xb07850, 0x8a5a3a, 0x5a3a28], CH = [0x222222, 0x4a2a1a, 0x8a5a2a, 0xe0c060, 0x6a6a6a, 0xa03a1a];
const COIFF = ["court", "meche", "queue", "long", "chignons", "casquette", "couettes", "gomina"], HAUTS = [0xd83a3a, 0x3a8ad8, 0x3aa85a, 0xf0b030, 0x8a4ac8, 0xf07aa0, 0xe8e8e8, 0x2a2a3a, 0x30b0b0];
for (let i = 0; i < 26; i++) {
  const c = COIFF[i % COIFF.length], fille = ["queue", "long", "chignons", "couettes"].includes(c);
  FOULE.push(new Perso({ face: fille ? "fille" : (i % 7 === 3 ? "moustache" : i % 9 === 5 ? "vieux" : "garcon"), peau: PEAUX[i % 6], haut: HAUTS[(i * 5) % HAUTS.length], bas: choix([0x2a3a5a, 0x3a3a3a, 0x5a4a3a, 0x2a4a8a]),
    type: choix(["tshirt", "sweat", "costume", "robe", "plain"]), coiffure: c, cheveux: CH[(i * 3) % 6], cheveux2: HAUTS[(i * 2) % HAUTS.length], taille: .88 + hash(i * 3) * .2 }));
}
const robot = new Geant({ k: 3, robot: true, peau: 0x8a929e, ventre: 0x5a626e, fonce: 0x3a4048, yeux: [5, .3, .2], lave: 0xff3020 });
// chats
const CHATS = [0xf09a40, 0x2a2a2e, 0xe8e8e8, 0x8a8a90, 0xc87a3a].map((coul, i) => {
  const g = new THREE.Group(); scene.add(g); DYN.push({ g }); const m = matC("#" + coul.toString(16).padStart(6, "0"), .8);
  bloc(g, .24, .22, .5, m, 0, .27, 0, .05); const tete = pivot(g, 0, .42, .27); bloc(tete, .26, .22, .22, m, 0, 0, 0, .05);
  for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.ConeGeometry(.05, .1, 4), m); o.position.set(s * .08, .14, 0); tete.add(o); const y = bloc(tete, .04, .05, .01, matLum(0x9aff6a, 1.5), s * .06, .02, .112, .005); }
  for (const [x, z] of [[-.08, .18], [.08, .18], [-.08, -.18], [.08, -.18]]) bloc(g, .07, .18, .07, m, x, .09, z, .02);
  const q = pivot(g, 0, .34, -.24); bloc(q, .05, .05, .4, m, 0, .1, -.16, .02); g.queue = q; g.tete = tete; return g;
});
const gamelle = (() => { const g = new THREE.Group(); scene.add(g); DYN.push({ g }); const b = new THREE.Mesh(new THREE.CylinderGeometry(.3, .24, .1, 16), matC("#3a7ac8", .4)); b.position.y = .05; g.add(b); const f = new THREE.Mesh(new THREE.CylinderGeometry(.26, .26, .04, 16), matC("#8a5a2a", .9)); f.position.y = .1; g.add(f); return g; })();
// enveloppe de billets
const enveloppe = (() => {
  const g = new THREE.Group(); scene.add(g); DYN.push({ g });
  bloc(g, .44, .06, .28, matC("#f4ecd8", .8), 0, 0, 0, .01);
  const billet = new THREE.MeshStandardMaterial({ map: tex(toile(128, 64, (x) => { x.fillStyle = "#6ab86a"; x.fillRect(0, 0, 128, 64); x.strokeStyle = "#2a6a2a"; x.lineWidth = 4; x.strokeRect(4, 4, 120, 56); x.fillStyle = "#2a6a2a"; x.font = "900 34px Lilita, sans-serif"; x.textAlign = "center"; x.fillText("100", 64, 44); })), roughness: .8 });
  for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.38, .012, .2), billet); b.position.set(.02 * i - .03, .02 + i * .012, -.12 - i * .03); b.rotation.y = (i - 1.5) * .12; g.add(b); }
  return g;
})();
// météore
const meteore = (() => { const g = new THREE.Group(); scene.add(g); DYN.push({ g }); const s = new THREE.Mesh(new THREE.IcosahedronGeometry(2.4, 1), new THREE.MeshStandardMaterial({ color: 0x2a2a30, emissive: 0xff5010, emissiveIntensity: 1.5, flatShading: true })); g.add(s); return g; })();
const cratere = (() => { const g = new THREE.Group(); scene.add(g); DYN.push({ g }); const m = matC("#2a2624", .95);
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, b = bloc(g, 2.2, .8 + hash(i) * .8, 1.2, m, Math.sin(a) * 5, .3, Math.cos(a) * 5, .1); b.rotation.set((hash(i * 3) - .5) * .8, a, (hash(i * 5) - .5) * .6); }
  const d = new THREE.Mesh(new THREE.CircleGeometry(5.4, 32), matC("#1a1614", 1)); d.rotation.x = -Math.PI / 2; d.position.y = .03; g.add(d); return g; })();
const VOITS = [voiture(0xd83a3a), voiture(0x3a8ad8), voiture(0xf0f0f0), voiture(0x2a2a2e), voiture(0xf0b030), voiture(0x3aa85a)];
const voitEnfant = voiture(0x6a3ad8), voitEcrasee = voiture(0x3aa85a);
const garees = [[-3.3, 12, 0], [3.3, 3, Math.PI], [-3.3, -6, 0], [3.3, -16, Math.PI], [-3.3, -22, 0], [3.3, 26, Math.PI]];
function rue(sauf = []) { garees.forEach(([x, z, ry], i) => { if (sauf.includes(i)) return; const v = VOITS[i]; v.visible = true; v.position.set(x, 0, z); v.rotation.set(0, ry, 0); v.scale.set(1, 1, 1); }); }

// ---------- outils de scène ----------
const PT = n => motT(...n);
const pc = (x, y, z) => V(x, y, z);
const sinT = (t, f = 1) => Math.sin(t * f);
function applaudit(t, k = 0) { const s = Math.abs(Math.sin(t * 15 + k)); return { bg: [-1.35, .1 + s * .35], bd: [-1.35, -.1 - s * .35] }; }
function vol(p, ry, inclin = 1.25, cape = 1.3) { return { x: p.x, y: p.y, z: p.z, ry, rx: inclin, jambes: [.15, -.05], bg: [-.2, -.25], bd: [-3.0, .1], cape }; }
// foule : positions le long des trottoirs
function placeFoule(t, f) { FOULE.forEach((p, i) => { const r = f(i, p); if (r) p.set(r); }); }

// ---------- scènes ----------
const S = {};
// 1. la ville, Néant attaque
S.ville = {
  cam: (lt, d, u) => sousPlan(u, .42,
    v => plan(v, pc(-3, 36, 46), pc(-2, 16, 26), pc(0, 6, -20), pc(0, 3, -6), doux, 52, 50),
    v => plan(v, pc(3.6, .7, 6.4), pc(2.4, 1.2, 4.8), pc(0, 2.4, 0), pc(0, 2.2, 0), expoOut, 50, 46)),
  run(t, lt, d) {
    regleAmbiance(MIDI); rue([1]);
    const k = lisse(1.0, 2.2, lt);
    neant.set({ x: 0, y: 0, z: 0, ry: .25, bg: [-2.7 * k, -.4], bd: [-2.7 * k, .4], expr: lt > 2.6 ? "rire" : "mechant", tete: [-.15 * k, 0], cape: .25 + sinT(t, 3) * .08 });
    const c = neant.mains(); aura(t, V(0, 0, 0), .5 + k * .6, { cs: VIOLET, h: 2.6, r: .6 });
    if (k > .3) { for (let i = 0; i < 3; i++) eclair(c, c.clone().add(V((hv(i, Math.floor(t * 14)) - .5) * 4, hv(i + 3, Math.floor(t * 14)) * 3, (hv(i + 6, Math.floor(t * 14)) - .5) * 3)), Math.floor(t * 14) + i * 7, { coul: 0xb050ff, lw: .7 }); lueur(c, 0xc070ff, .6, 3); lumiere(c, 0xb060ff, 10, 12); }
    placeFoule(t, (i, p) => { if (i > 11) return null; const s = i % 2 ? 1 : -1, z0 = -8 - i * 2.2, ph = t * 9 + i;
      return { x: s * (2 + (i % 3) * .8) + s * lt * .9, z: z0 + lt * 2.6, ry: s * .6, marche: ph, amp: 1, expr: "peur", bg: [-2.8, -.3], bd: [-2.8, .3] }; });
  },
};
// 2. Capitaine Éclair met K.O.
const tKO = () => PT(["K.O.", "combat", .8]);
S.combat = {
  cam: (lt, d, u, t) => { const ti = tKO() - PL.combat.a; return lt < ti ? plan(lt / ti, pc(6.5, 2.4, 3), pc(6, 2, 1.2), pc(1, 3, 0), pc(0, 1.8, -.5), doux, 50, 46) : plan((lt - ti) / (d - ti), pc(6, 2, 1.2), pc(5, 1.6, -3), pc(0, 1.6, -1), pc(0, .8, -5.5), expoOut, 46, 50); },
  run(t, lt, d) {
    regleAmbiance(MIDI); rue([1, 2]);
    const ti = tKO() - PL.combat.a, a = clamp(lt / ti), ap = lt - ti;
    if (ap < 0) {
      const p = pc(5, 14, 9).lerp(pc(0, 1.05, 1.5), Math.pow(a, 1.6));
      eclairP.set(vol(p, Math.PI + .3 * (1 - a), 1.1 * (1 - a * .6), 1.4)); eclairP.set(Object.assign(vol(p, Math.PI + .3 * (1 - a), lerp(1.2, .5, a), 1.4), { bd: [-1.6, 0], expr: "determine" }));
      for (let i = 0; i < 2; i++) eclair(p.clone().add(V(0, 1, 0)), p.clone().add(V(4 - a * 4, 10 * (1 - a) + 1, 7 * (1 - a))), Math.floor(t * 20) + i, { coul: 0x6ab4ff, lw: .6, amp: .05 });
      neant.set({ x: 0, z: 0, ry: .4 + a * .2, bg: [-1.2, -.5], bd: [-1.2, .5], expr: a > .7 ? "peur" : "mechant", cape: .3 });
      aura(t, V(0, 0, 0), .5, { cs: VIOLET, r: .6 });
    } else {
      const k = expoOut(clamp(ap / .55));
      eclairP.set({ x: 0, y: 0, z: 1.5, ry: Math.PI, bd: [-1.6, 0], bg: [-.3, -.4], expr: "fier", cape: .5 - k * .3, jambes: [-.3, .3] });
      const z = lerp(0, -6, k), y = Math.sin(Math.PI * clamp(ap / .55)) * 1.4;
      neant.set({ x: .2, y: ap < .55 ? y : 0, z, ry: .4, rx: ap < .55 ? -k * 1.4 : -Math.PI / 2, bg: [-2.6, -.6], bd: [-2.6, .6], expr: "ferme", cape: 1.2, jambes: [-.4, .3] });
      if (ap >= .55) neant.g.position.y = .32;
      etincelles(t, pc(0, 1.6, .9), tKO(), { n: 160, cs: BLEU, v: 8 }); anneau(pc(0, 1.6, .7), t, tKO(), { r: 5, rx: 0, coul: 0x9fd8ff });
      if (ap < .25) for (let i = 0; i < 4; i++) eclair(pc(0, 1.6, .9), pc((hv(i, 3) - .5) * 4, 1.6 + (hv(i, 4) - .5) * 3, -1 - hv(i, 5) * 2), i + 40, { coul: 0x6ab4ff });
      poussiere(t, pc(0, 0, -6), tKO() + .55, { r: 2.5, n: 90 });
      etat.flash = Math.max(0, .55 - ap * 3);
    }
  },
};
IMPACTS.push([PL.combat.a + 2.9, .25, 5]);
// 3. la foule adore
S.foule = {
  cam: (lt, d, u) => sousPlan(u, .5, v => orbite(v, pc(0, 0, 1), 4.6, 1.2, -2.6, -2.2, 1.9, 48), v => plan(v, pc(-6.2, 1.7, 7), pc(-5.4, 1.9, 5.2), pc(0, 2.2, 1), pc(0, 2.4, 1), doux, 44, 40)),
  run(t, lt, d) {
    regleAmbiance(MIDI); rue();
    eclairP.set({ x: 0, z: 1, ry: .3 + sinT(t, 1.2) * .1, bd: [-3.0, .25], bg: [0, -.5], expr: "joie", cape: .3 + sinT(t, 2) * .1, tete: [-.1, 0] });
    neant.set({ x: .3, z: -6, y: .32, rx: -Math.PI / 2, ry: .4, bg: [-2.8, -.6], bd: [-2.8, .6], expr: "fatigue", cape: 1.5 });
    placeFoule(t, (i) => { const s = i % 2 ? 1 : -1, z = -3 + Math.floor(i / 2) * .7, x = s * (5.6 + (i % 4) * .55); const ph = t * 6 + i * 1.7, jump = Math.max(0, Math.sin(ph)) * .3;
      const tel = i % 3 === 0; const pos = { x, z, ry: Math.atan2(-x, 1 - z), saut: jump, expr: i % 4 ? "joie" : "rire", bg: tel ? [-1.7, .15] : [-2.8, -.2], bd: tel ? [-1.7, -.15] : [-2.8 + Math.sin(ph) * .3, .2] };
      if (tel && hash(i * 7 + Math.floor(t * 8)) > .82) lueur(V(x - Math.sin(pos.ry) * -.7, 2.2, z + .7 * Math.cos(pos.ry)), 0xffffff, 1, 1.2);
      return pos; });
    for (let i = 0; i < 20; i++) { const z = 5 + i * .3; if (hash(i * 13 + Math.floor(t * 10)) > .85) lueur(V(i % 2 ? 6 : -6, 1.8 + hash(i) * .5, -4 + (i * 1.3) % 9), 0xffffff, .9, 1.4); }
  },
};
// 4. personne ne sait — ils entrent dans la ruelle
S.secret = {
  cam: (lt, d, u) => plan(u, pc(RU.x + .8, 1.6, 23), pc(RU.x + .4, 1.7, 18.5), pc(RU.x, 1.6, 8), pc(RU.x, 1.5, 6), doux, 42, 42),
  run(t, lt, d) {
    regleAmbiance(MIDI, SOIR, lisse(0, 1, lt / d));
    const z = 14 - lt * 1.4;
    neant.set({ x: RU.x - .5, z: z - 1.4, ry: Math.PI, marche: t * 5, amp: .4, penche: .15, expr: "fatigue", roulis: Math.sin(t * 5) * .06, cape: .2 });
    eclairP.set({ x: RU.x + .7, z: z + .6, ry: Math.PI - .2, marche: t * 6, amp: .5, tete: [0, Math.sin(lt * 2.4) * 1.1], expr: "surpris", cape: .2 });
  },
};
// 5. l'enveloppe
S.ruelle = {
  cam: (lt, d, u, t) => { const te = PT(["enveloppe", "ruelle", .4]) - PL.ruelle.a;
    return lt < te ? plan(lt / te, pc(RU.x + 3.2, 1.9, 6.5), pc(RU.x + 2.4, 1.8, 5.4), pc(RU.x, 1.7, 2), pc(RU.x, 1.6, 2), doux, 44, 42)
      : plan((lt - te) / (d - te), pc(RU.x + 1.0, 1.75, 3.6), pc(RU.x + .8, 1.55, 3.2), pc(RU.x + .1, 1.25, 2.1), pc(RU.x + .05, 1.2, 2.1), expoOut, 40, 34); },
  run(t, lt, d) {
    regleAmbiance(SOIR);
    const k = lisse(.3, 1.2, lt);
    eclairP.set({ x: RU.x + .85, z: 2, ry: -Math.PI / 2, bd: [-1.5 * k, 0], bg: [0, -.08], expr: "moque", tete: [0, -.1], cape: .1 });
    neant.set({ x: RU.x - .85, z: 2, ry: Math.PI / 2, penche: .12, bg: [0, -.06], bd: [-.4, .06], expr: "fatigue", cape: .1 });
    const m = eclairP.main("d"); enveloppe.visible = true; enveloppe.position.copy(m).add(V(-.08, -.02, 0)); enveloppe.rotation.set(0, Math.PI / 2, .1);
    lumiere(V(RU.x + 2.5, 4, -2), 0xffcf80, 6, 12);
  },
};
// 6. « même heure samedi prochain »
S.deal = {
  cam: (lt, d, u, t) => { const tf = PT(["fort", "deal", .8]) - PL.deal.a - .3;
    return lt < tf ? plan(lt / tf, pc(RU.x - 2.4, 2.25, 3.5), pc(RU.x - 2.1, 2.2, 3.2), pc(RU.x + .85, 2.0, 2), pc(RU.x + .85, 2.0, 2), doux, 38, 34)
      : plan((lt - tf) / (d - tf), pc(RU.x + 2.4, 2.15, 3.4), pc(RU.x + 2.0, 2.1, 3.1), pc(RU.x - .85, 1.95, 2), pc(RU.x - .85, 1.9, 2), doux, 36, 32); },
  run(t, lt, d) {
    regleAmbiance(SOIR);
    const tf = PT(["fort", "deal", .8]) - PL.deal.a;
    eclairP.set({ x: RU.x + .85, z: 2, ry: -Math.PI / 2, bd: [-1.5 + Math.sin(lt * 7) * .25, .1], bg: [0, -.3], expr: lt < tf - .3 ? (lt % 1.4 < .7 ? "moque" : "rire") : "moque", tete: [Math.sin(lt * 7) * .06, 0], cape: .1 });
    neant.set({ x: RU.x - .85, z: 2, ry: Math.PI / 2, penche: .15, bd: [-1.0, .1], bg: [0, -.06], expr: lt > tf - .3 ? "triste" : "fatigue", tete: [.15, 0], cape: .1 });
    const m = neant.main("d"); enveloppe.visible = true; enveloppe.position.copy(m).add(V(.06, 0, 0)); enveloppe.rotation.set(0, Math.PI / 2, -.2);
    lumiere(V(RU.x + 2.5, 4, -2), 0xffcf80, 6, 12);
  },
};
// 7. payé pour perdre
S.paye = {
  cam: (lt, d, u) => plan(u, pc(RU.x + 2.6, 1.6, -1.2), pc(RU.x + 1.4, 1.3, -1.6), pc(RU.x - 1.9, 1.15, -3), pc(RU.x - 1.9, 1.1, -3), doux, 44, 36),
  run(t, lt, d) {
    regleAmbiance(SOIR);
    neant.set({ x: RU.x - 1.9, y: -.12, z: -3, ry: .9, jambes: [-1.45, -1.35], bg: [-1.0, .15], bd: [-1.0, -.15], penche: .35, tete: [.35, 0], expr: "triste", cape: -.2 });
    const m = neant.mains(); enveloppe.visible = true; enveloppe.position.copy(m).add(V(0, .05, 0)); enveloppe.rotation.set(-.5, .9, 0);
    // caisse
    lumiere(V(RU.x + 2.5, 4, -6), 0xffcf80, 5, 12);
  },
};
const caisse = (() => { const g = new THREE.Group(); scene.add(g); DYN.push({ g }); bloc(g, .9, .55, .7, matC("#a8824a", .9), 0, .28, 0, .02); return g; })();
const runPaye = S.paye.run; S.paye.run = (t, lt, d) => { runPaye(t, lt, d); caisse.visible = true; caisse.position.set(RU.x - 2.05, 0, -3.15); caisse.rotation.y = .9; };
// 8. les chats
S.chats = {
  cam: (lt, d, u) => sousPlan(u, .42,
    v => plan(v, pc(RU.x + .3, 1.4, 12), pc(RU.x + .3, 1.5, 10), pc(RU.x, 1.4, 4), pc(RU.x, 1.3, 4), doux, 42),
    v => plan(v, pc(RU.x + 1.4, 1.25, .5), pc(RU.x + 1.1, 1.15, .9), pc(RU.x - .1, .7, 3.3), pc(RU.x - .1, .65, 3.3), doux, 48, 44)),
  run(t, lt, d) {
    regleAmbiance(NUIT);
    const u = lt / d, acc = lisse(.36, .5, u);
    if (u < .42) neant.set({ x: RU.x - .1, z: 9 - u / .42 * 4.6, ry: Math.PI, marche: t * 4.5, amp: .35, penche: .2, roulis: Math.sin(t * 4.5) * .07, expr: "fatigue", cape: .15 });
    else neant.set({ x: RU.x - .1, y: -.38, z: 3.9, ry: Math.PI, jambes: [-1.25, -1.1], penche: .5, bd: [-1.2, .05], bg: [-.3, -.1], tete: [.3, 0], expr: "joie", cape: -.3 });
    gamelle.visible = u > .42; gamelle.position.set(RU.x - .1, 0, 3.0);
    CHATS.forEach((c, i) => { c.visible = true; const a = i / CHATS.length * Math.PI * 1.6 + 2.2, r = lerp(3.5, .55, lisse(.3, .55 + i * .05, u));
      c.position.set(RU.x - .1 + Math.cos(a) * r, 0, 3.0 + Math.sin(a) * r * .9); c.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a) * .9);
      c.queue.rotation.x = .4 + Math.sin(t * 4 + i) * .4; c.tete.rotation.x = u > .6 ? .35 + Math.sin(t * 8 + i) * .1 : 0; });
    lumiere(V(RU.x + 2.6, 3.6, 2), 0xffc070, 7, 10); lumiere(V(RU.x - 2.6, 4.6, 3), 0xff3a8a, 4, 9);
  },
};
// 9. un robot tombe du ciel
const ZI = -44, tImpact = () => PL.chute.a + 2.15;
S.chute = {
  cam: (lt, d, u) => plan(u, pc(1, 2.4, 16), pc(.8, 2.2, 14), pc(-2, 14, -30), pc(0, 6, -40), doux, 56, 54),
  run(t, lt, d) {
    regleAmbiance(MATIN, MENACE, lisse(1.2, 2.6, lt)); rue();
    const ti = tImpact() - PL.chute.a, a = clamp(lt / ti);
    if (a < 1) { meteore.visible = true; const p = pc(40, 140, -150).lerp(pc(0, 1, ZI), Math.pow(a, 1.3)); meteore.position.copy(p); meteore.rotation.set(t * 3, t * 2, 0);
      feu(t, p, V(.25, .85, -1).normalize(), { n: 260, v: 22, vie: .5, ouv: .25, taille: 3.5, graine: 5 }); lueur(p, 0xffa040, 1, 14); lumiere(p, 0xff8030, 30, 60); }
    else { cratere.visible = true; cratere.position.set(0, 0, ZI);
      feu(t, pc(0, 1, ZI), V(0, 1, 0), { n: 220, v: 9, vie: 1.2, ouv: 1.2, taille: 3, graine: 6, force: Math.max(0, 1 - (lt - ti) * .8) });
      poussiere(t, pc(0, 0, ZI), tImpact(), { r: 16, h: 9, n: 220, taille: 5, coul: 0x9a8a80, a: .7, vie: 3 });
      anneau(pc(0, .3, ZI), t, tImpact(), { r: 26, coul: 0xffb060 }); explosionCubes(t, pc(0, 1, ZI), tImpact(), { n: 160, v: 14, coul: 0x5a5250, taille: 1.4 });
      etat.flash = Math.max(0, .8 - (lt - ti) * 3); lumiere(pc(0, 3, ZI), 0xff8030, 60, 60); }
    placeFoule(t, (i) => { if (i > 7) return null; const x = (i % 2 ? 1 : -1) * (2 + Math.floor(i / 2) * .9), z = 5 - (i % 3) * 1.2;
      return { x, z, ry: Math.PI + (hash(i) - .5) * .4, tete: [-.5 * (1 - lisse(.9, 1, a)), 0], expr: a < 1 ? "surpris" : "peur", bg: a < 1 ? [0, -.1] : [-2.6, -.3], bd: a < 1 ? [0, .1] : [-2.6, .3], tremble: a >= 1 ? t * 30 : 0 }; });
  },
};
IMPACTS.push([PL.chute.a + 2.15, .9, 3]);
// 10. le robot se relève
S.robot = {
  cam: (lt, d, u) => plan(u, pc(4, .5, -26), pc(3.2, .6, -28), pc(0, 9, ZI), pc(0, 12, ZI), doux, 56, 52),
  run(t, lt, d) {
    regleAmbiance(MENACE); rue([3, 4]); cratere.visible = true; cratere.position.set(0, 0, ZI);
    const k = lisse(.1, 1.9, lt);
    robot.set({ x: 0, z: ZI, y: lerp(-5, 0, k), penche: lerp(.9, 0, k), tete: [lerp(.5, -.12, k), 0], bg: [lerp(-.6, 0, k), -.3], bd: [lerp(-.6, 0, k), .3], yeux: lt > 1.6 ? clamp((lt - 1.6) * 6) : 0, jambes: [lerp(-1, 0, k), lerp(-.8, 0, k)] });
    poussiere(t, pc(0, 0, ZI), PL.robot.a, { r: 10, h: 6, n: 200, taille: 5, coul: 0x8a7a70, a: .5, vie: 3.5 });
    if (lt > 1.6) { const e = robot.teteP(); lueur(e, 0xff3020, .6 * clamp((lt - 1.6) * 4), 8); lumiere(e, 0xff2010, 20, 30); }
    for (let i = 0; i < 2; i++) feu(t, pc(i ? 4 : -5, .5, ZI + 3), V(0, 1, 0), { n: 90, v: 3, vie: 1.4, ouv: .8, taille: 1.6, graine: 20 + i });
  },
};
// 11. le héros s'enfuit
const tFuite = () => PT(["s'envole", "fuite", .55]);
S.fuite = {
  cam: (lt, d, u, t) => { const tf = tFuite() - PL.fuite.a;
    return lt < tf ? plan(lt / tf, pc(1.2, 7.0, -32.2), pc(.9, 6.9, -31.6), pc(0, 6.7, -28), pc(0, 6.7, -28), doux, 46, 42)
      : plan((lt - tf) / (d - tf), pc(7, 2.2, -14), pc(6, 2.6, -12), pc(0, 9, -30), pc(0, 12, -24), expoOut, 56, 58); },
  run(t, lt, d) {
    regleAmbiance(MENACE); rue([3, 4]); cratere.visible = true; cratere.position.set(0, 0, ZI);
    const tf = tFuite() - PL.fuite.a, ap = lt - tf;
    robot.set({ x: 0, z: ZI, tete: [-.05, Math.sin(lt) * .1], bg: [0, -.3], bd: [0, .3] }); const e = robot.teteP(); lueur(e, 0xff3020, .5, 8);
    if (ap < 0) { eclairP.set({ x: 0, y: 5.6 + Math.sin(t * 2) * .1, z: -28, ry: Math.PI, rx: 0, jambes: [.1, -.1], bg: [-.3, -.4], bd: [-.3, .4], expr: lt > tf * .45 ? "peur" : "fier", tremble: lt > tf * .45 ? t * 40 : 0, cape: .6 + Math.sin(t * 3) * .1 });
      if (lt > tf * .45) { const g = eclairP.tete(); lueur(g.add(V(.3, .2, -.32)), 0x9fd8ff, .5, .2); } }
    else { const k = expoOut(clamp(ap / 1.6)), p = pc(0, 5.6, -28).lerp(pc(-4, 30, 26), k);
      eclairP.set(Object.assign(vol(p, .1, 1.3, 1.5), { expr: "peur" }));
      for (let i = 0; i < 3; i++) eclair(p, p.clone().add(V(4 * k, -24 * k, -54 * k).multiplyScalar(.5)), i + 60 + Math.floor(t * 12), { coul: 0x6ab4ff, amp: .04, lw: .8 });
      vent(t, p, .6, 2, 40); }
  },
};
// 12. panique
S.panique = {
  cam: (lt, d, u) => plan(u, pc(1.2, 1.7, -8), pc(.8, 1.9, -10), pc(0, 8, -40), pc(0, 9, -40), doux, 54, 52),
  run(t, lt, d) {
    regleAmbiance(MENACE); rue([3, 4, 2]);
    const ph = lt * 2.6, zr = ZI + lt * 1.4;
    robot.set({ x: 0, z: zr, marche: ph, tete: [.05, Math.sin(lt * 2) * .2], bg: [-.8 + Math.sin(ph) * .3, -.3], bd: [-.8 - Math.sin(ph) * .3, .3] });
    lueur(robot.teteP(), 0xff3020, .5, 8);
    voitEcrasee.visible = true; voitEcrasee.position.set(-2.4, 0, -33); voitEcrasee.scale.set(1.1, lt > 1.1 ? .32 : 1, 1); voitEcrasee.rotation.set(0, .3, 0);
    if (lt > 1.1) { feu(t, pc(-2.4, .6, -33), V(0, 1, 0), { n: 160, v: 3, vie: 1.1, ouv: .8, taille: 1.4, graine: 31 }); poussiere(t, pc(-2.4, 0, -33), PL.panique.a + 1.1, { r: 4, n: 100, taille: 2.5 }); lumiere(pc(-2.4, 1.5, -33), 0xff7020, 20, 20); }
    for (let i = 0; i < 3; i++) feu(t, pc(-7 + i * 6, 1 + i * 4, -50 + i * 2), V(0, 1, 0), { n: 70, v: 2.5, vie: 1.6, ouv: .7, taille: 2.2, graine: 40 + i });
    placeFoule(t, (i) => { const s = i % 2 ? 1 : -1, z0 = -32 + (i % 9) * 1.3, x = s * (2.2 + (i % 4) * .8), z = z0 + ((lt * 4.6 + i * .37) % 6) * 2;
      if (z > -9) return null; return { x: x + s * (z + 30) * .03, z, ry: s * .15, marche: t * 11 + i, amp: 1.1, expr: i % 3 ? "peur" : "cri", bg: [-2.9, -.3], bd: [-2.9, .3] }; });
  },
};
IMPACTS.push([PL.panique.a + 1.1, .5, 4], [PL.panique.a + 2.3, .35, 4], [PL.panique.a + 3.5, .35, 4]);
// 13. l'enfant coincé
const VE = pc(2.6, 0, -33), EN = pc(2.4, 0, -30.9);
function voitureRenversee() { voitEnfant.visible = true; voitEnfant.position.set(VE.x, 1.62, VE.z); voitEnfant.rotation.set(0, Math.PI / 2 + .2, Math.PI); feu(0, VE, V(0, 1, 0), { n: 0 }); }
S.enfant = {
  cam: (lt, d, u) => sousPlan(u, .62,
    v => plan(v, pc(5.6, 1.1, -27.4), pc(5.0, 1.0, -28.0), pc(2.4, .7, -31), pc(2.4, .7, -31), doux, 44, 40),
    v => plan(v, pc(5.0, 1.0, -28.0), pc(4.6, .6, -28.0), pc(2.4, 1.2, -31), pc(0, 14, -42), expoOut, 40, 56)),
  run(t, lt, d) {
    regleAmbiance(MENACE); rue([3, 4, 2]); voitureRenversee();
    enfant.set({ x: EN.x, z: EN.z, y: -.18, ry: .5, jambes: [-1.3, -1.1], penche: .3, bg: [-2.2, -.6], bd: [-2.2, .6], tete: [-.3, 0], expr: "peur", tremble: t * 25 });
    const u = lt / d, lev = lisse(.6, 1, u);
    robot.set({ x: -.4, z: -44, marche: null, jambes: [-.7 * lev, 0], tete: [.35, 0], bg: [-.6, -.3], bd: [-.6, .3] });
    lueur(robot.teteP(), 0xff3020, .5, 8); lumiere(robot.teteP(), 0xff2010, 14, 30);
    feu(t, pc(VE.x - 1, .4, VE.z - .5), V(0, 1, 0), { n: 80, v: 2, vie: 1, ouv: .6, taille: .8, graine: 51 });
  },
};
// 14. Néant arrive
const tViolet = () => PT(["violets", "arrivee", .85]), NP = pc(.3, 0, -33.4);
S.arrivee = {
  cam: (lt, d, u, t) => { const tv = tViolet() - PL.arrivee.a - .6;
    return lt < tv ? plan(lt / tv, pc(-1.8, .7, -28.4), pc(-1.3, .95, -29.2), pc(.3, 2.4, -33.6), pc(.3, 2.2, -33.6), doux, 52, 46)
      : plan((lt - tv) / (d - tv), pc(.55, 2.3, -31.0), pc(.45, 2.25, -31.7), pc(.3, 2.15, -33.4), pc(.3, 2.15, -33.4), expoOut, 40, 32); },
  run(t, lt, d) {
    regleAmbiance(MENACE); rue([3, 4, 2]); voitureRenversee();
    enfant.set({ x: EN.x, z: EN.z, y: -.18, ry: Math.PI * .85 + lisse(.6, 1.2, lt) * .9, jambes: [-1.3, -1.1], penche: .2, bg: [-2.0, -.4], bd: [-2.0, .4], tete: [-.4, 0], expr: "surpris" });
    robot.set({ x: -.4, z: -44, jambes: [-.7, 0], tete: [.35, 0], bg: [-.6, -.3], bd: [-.6, .3] }); lueur(robot.teteP(), 0xff3020, .5, 8);
    const land = clamp(lt / .55), tv = tViolet() - PL.arrivee.a;
    const y = lerp(10, 0, Math.pow(land, 2)), accroupi = land >= 1 ? 1 - lisse(.4, 1.3, lt) : 0;
    neant.set({ x: NP.x, y: y - accroupi * .38, z: NP.z, ry: .25, jambes: land < 1 ? [.1, -.1] : [-1.1 * accroupi, .3 * accroupi], penche: accroupi * .5, bd: land < 1 ? [-2.9, .2] : [.6 * accroupi, .1], bg: [-.2, -.3 - accroupi * .5],
      tete: [accroupi * .4, 0], expr: lt > tv ? "eveil" : "determine", cape: land < 1 ? -.6 : .35 + Math.sin(t * 3.2) * .12 + accroupi * .3 });
    if (land >= 1) { poussiere(t, NP, PL.arrivee.a + .55, { r: 3, n: 70, taille: 1.2, a: .35 }); anneau(pc(NP.x, .1, NP.z), t, PL.arrivee.a + .55, { r: 5, coul: 0xb050ff }); }
    if (lt > tv) { const g = neant.tete(); lueur(g.add(V(.0, .03, .3)), 0xc060ff, .8 * clamp((lt - tv) * 4), 1.0); lumiere(neant.tete(), 0xb060ff, 6, 6); }
    aura(t, NP, .25 + lisse(0, 1, (lt - tv)) * .4, { cs: VIOLET, r: .6, h: 2.6 });
  },
};
IMPACTS.push([PL.arrivee.a + .55, .5, 5]);
// 15. pour de vrai
S.vrai = {
  cam: (lt, d, u) => plan(u, pc(1.6, .9, -29.8), pc(1.1, .7, -30.4), pc(0, 5, -40), pc(0, 7.5, -42), doux, 54, 58),
  run(t, lt, d) {
    regleAmbiance(MENACE); rue([3, 4, 2]); voitureRenversee();
    const k = lisse(0, 1.2, lt), saut = lisse(d - .5, d, lt);
    neant.set({ x: NP.x, z: NP.z, y: saut * 4, ry: Math.PI - .1, bg: [-.4 - k * .3, -.6], bd: [-.4 - k * .3, .6], jambes: [-.2, .3], penche: -.05, expr: "eveil", cape: .7 + Math.sin(t * 5) * .2 });
    aura(t, NP.clone().setY(saut * 4), .6 + k * .9, { cs: VIOLET, r: .7, h: 3.4, n: 260 }); vent(t, NP, 1.2, 3, 80, 11, 0xd8a0ff);
    const c = neant.mains(); for (let i = 0; i < 3; i++) eclair(c, c.clone().add(V((hv(i, Math.floor(t * 16)) - .5) * 3, hv(i + 5, Math.floor(t * 16)) * 3, (hv(i + 9, Math.floor(t * 16)) - .5) * 3)), Math.floor(t * 16) + i * 5, { coul: 0xb050ff, lw: .6 });
    lumiere(c, 0xb060ff, 14, 14);
    const cri = lisse(.6, 1.2, lt);
    robot.set({ x: -.4, z: -44 + lt * .4, mach: cri, tete: [-.2 * cri, 0], bg: [-1.2 * cri, -.6], bd: [-1.2 * cri, .6], tremble: cri > .5 ? t * 20 : 0 });
    lueur(robot.teteP(), 0xff3020, .7, 9); if (cri > .3) feu(t, robot.bouchePos(), V(0, .1, 1), { n: 60, v: 4, vie: .5, ouv: .6, taille: 1.4, graine: 70, cs: [C(0xffffff), C(0xffc0a0), C(0x8a3a2a)] });
  },
};
// 16. un seul coup
const tCoup = () => PT(["coup", "coup", .55]), ZR = -42.6;
S.coup = {
  cam: (lt, d, u, t) => { const tc = tCoup() - PL.coup.a;
    return lt < tc ? plan(lt / tc, pc(7, 2.5, -24), pc(7.2, 4, -25), pc(0, 6, -36), pc(0, 8.2, -39), doux, 52, 54)
      : plan((lt - tc) / (d - tc), pc(7.2, 4, -25), pc(7.4, 5.5, -22), pc(0, 8.2, -40), pc(0, 7.5, -44), expoOut, 54, 60); },
  run(t, lt, d) {
    regleAmbiance(MENACE); rue([3, 4, 2]); voitureRenversee();
    const tc = tCoup() - PL.coup.a, a = clamp(lt / tc), ap = lt - tc;
    const cible = pc(-.2, 8.0, ZR + 2.4);
    if (ap < 0) { const p = pc(NP.x, 4, NP.z).lerp(cible, Math.pow(a, 1.8)); neant.set(Object.assign(vol(p, Math.PI, lerp(.6, 1.4, a), 1.6), { expr: "eveil", bd: [-3.1, 0] })); aura(t, p.clone().add(V(0, -1, 0)), .9, { cs: VIOLET, r: .5, h: 2 });
      robot.set({ x: -.4, z: ZR, bg: [-1.6, -.3], bd: [-1.0, .3], tete: [-.1, 0], mach: .4 }); }
    else { const k = expoOut(clamp(ap / .5));
      neant.set(Object.assign(vol(cible.clone().add(V(0, -.2 * k, 1.3 * k)), Math.PI, 1.1, 1.0), { expr: "eveil", bd: [-3.1, 0], rx: 1.1 - k * .4 }));
      robot.set({ x: -.4, z: ZR - k * 3.5, penche: .75 * k, tete: [.5 * k, 0], bg: [-.3 - k * .6, -.2], bd: [-.3 - k * .6, .2], jambes: [-.3 * k, .25 * k], mach: .9, yeux: 1 - k * .4 });
      etincelles(t, cible, tCoup(), { n: 260, cs: VIOLET, v: 14, taille: .3 }); explosionCubes(t, cible, tCoup(), { n: 70, v: 9, coul: 0x8a929e, taille: .6 });
      for (let i = 0; i < 3; i++) anneau(cible, t, tCoup() + i * .09, { r: 14 + i * 4, rx: 0, coul: i ? 0xd8a0ff : 0xffffff });
      if (ap < .4) for (let i = 0; i < 6; i++) eclair(cible, cible.clone().add(V((hv(i, 2) - .5) * 14, (hv(i, 3) - .5) * 12, -hv(i, 4) * 8)), i + 80, { coul: 0xb050ff, lw: 1.2 });
      etat.flash = Math.max(0, .9 - ap * 3); lumiere(cible, 0xc070ff, 60 * Math.max(0, 1 - ap), 40); }
    lueur(robot.teteP(), 0xff3020, .5, 8);
  },
};
IMPACTS.push([PL.coup.a + 0, 0, 1]);
// 17. il s'effondre sur la place
const ZT = -44.5;
S.tombe = {
  cam: (lt, d, u) => plan(u, pc(6.5, 9, -22), pc(6, 13, -19), pc(0, 6, -52), pc(0, 3, -60), doux, 60, 62),
  run(t, lt, d) {
    regleAmbiance(MENACE, DORE, lisse(1.5, 2.9, lt)); rue([3, 4, 2]); voitureRenversee();
    const k = Math.pow(clamp(lt / 1.25), 2.2);
    robot.set({ x: -.4, z: ZT, rx: -k * 1.5, penche: .75 * (1 - k * .7), tete: [.5, 0], bg: [-.9 - k * 1.5, -.5], bd: [-.9 - k * 1.5, .5], jambes: [-.3, .25], mach: .9, yeux: k >= 1 ? 0 : .6 });
    if (k >= 1) { const tc = PL.tombe.a + 1.25; poussiere(t, pc(-.4, 0, ZT - 12), tc, { r: 22, h: 8, n: 260, taille: 6, coul: 0xb0a090, a: .7, vie: 3 }); anneau(pc(-.4, .3, ZT - 12), t, tc, { r: 30, coul: 0xffe0a0 }); explosionCubes(t, pc(-.4, 1, ZT - 12), tc, { n: 120, v: 10, coul: 0x6a6a70, taille: 1.0 }); etat.flash = Math.max(0, .35 - (lt - 1.25) * 2); }
    neant.set({ x: .2, y: lerp(6, 0, clamp(lt / 1.6)), z: -36, ry: Math.PI, bg: [-.2, -.3], bd: [-.2, .3], expr: "eveil", cape: .8 });
  },
};
IMPACTS.push([PL.tombe.a + 1.25, 1.1, 2.6]);
// 18. silence, l'enfant applaudit
const tApp = () => PT(["applaudir", "silence", .7]);
S.silence = {
  cam: (lt, d, u, t) => { const ta = tApp() - PL.silence.a - .5;
    return lt < ta ? plan(lt / ta, pc(-2.6, 1.4, -27.5), pc(-2.0, 1.3, -28.5), pc(1.6, 1.2, -33), pc(1.4, 1.3, -33.5), doux, 46, 44)
      : plan((lt - ta) / (d - ta), pc(3.0, 1.1, -33.0), pc(2.85, 1.05, -32.6), pc(2.0, .95, -30.6), pc(2.0, .95, -30.6), doux, 42, 38); },
  run(t, lt, d) {
    regleAmbiance(DORE); rue([3, 4, 2]); voitureRenversee();
    robot.set({ x: -.4, z: ZT, rx: -1.5, penche: .2, tete: [.5, 0], bg: [-2.4, -.5], bd: [-2.4, .5], jambes: [-.3, .25], mach: .9, yeux: 0 });
    poussiere(t, pc(0, 0, -36), PL.silence.a - 2, { r: 16, h: 4, n: 120, taille: 7, coul: 0xd0c0a8, a: .25, vie: 6 });
    const ta = tApp() - PL.silence.a, sort = lisse(.4, 1.8, lt), app = lt > ta;
    enfant.set({ x: lerp(EN.x, 2.0, sort), z: lerp(EN.z, -30.6, sort), ry: Math.PI * .9, marche: sort < 1 && sort > 0 ? t * 6 : null, amp: .4, ...(app ? applaudit(t) : { bg: [-.2, -.1], bd: [-.2, .1] }), expr: app ? "joie" : "surpris", tete: [-.25, 0] });
    neant.set({ x: .7, z: -33.6, ry: lerp(Math.PI, .7, lisse(ta, ta + .6, lt)), bg: [0, -.08], bd: [0, .08], expr: app ? "surpris" : "neutre", cape: .2 + Math.sin(t * 2) * .05 });
  },
};
// 19. toute la ville
S.foule2 = {
  cam: (lt, d, u) => plan(u, pc(.6, 2.2, -38), pc(1.4, 2.8, -40), pc(.6, 1.6, -28), pc(.6, 1.8, -27), doux, 54, 56),
  run(t, lt, d) {
    regleAmbiance(DORE); rue([3, 4, 2]); voitureRenversee();
    robot.set({ x: -.4, z: ZT, rx: -1.5, penche: .2, tete: [.5, 0], bg: [-2.4, -.5], bd: [-2.4, .5], jambes: [-.3, .25], mach: .9, yeux: 0 });
    enfant.set({ x: 2.0, z: -30.6, ry: Math.PI * .9, ...applaudit(t), expr: "rire", saut: Math.max(0, Math.sin(t * 8)) * .15 });
    neant.set({ x: .7, z: -33.6, ry: .2, bg: [0, -.08], bd: [0, .08], expr: "surpris", cape: .2 });
    placeFoule(t, (i) => { const s = i % 2 ? 1 : -1, row = Math.floor(i / 2), x = s * (1.4 + (row % 5) * 1.05), z = -27 + Math.floor(row / 5) * 1.8 + (row % 2) * .5 - (1 - lisse(0, 1.2, lt)) * 2;
      return { x, z: z + 3, ry: Math.PI + s * .2, ...applaudit(t, i), expr: i % 3 ? "joie" : "rire", saut: Math.max(0, Math.sin(t * 7 + i)) * .2 }; });
  },
};
// 20. le méchant… ce n'était pas lui
S.fin = {
  cam: (lt, d, u) => sousPlan(u, .32,
    v => plan(v, pc(-3.7, 1.45, -31.2), pc(-4.1, 1.4, -30.9), pc(-7.0, 1.0, -28.8), pc(-7.0, 1.05, -28.8), doux, 42, 38),
    v => plan(v, pc(.8, 2.2, -29.2), pc(.8, 8.5, -25.5), pc(.6, 1.6, -33.4), pc(.6, 1.6, -33.4), doux, 46, 50)),
  run(t, lt, d) {
    regleAmbiance(DORE); rue([3, 4, 2]); voitureRenversee();
    robot.set({ x: -.4, z: ZT, rx: -1.5, penche: .2, tete: [.5, 0], bg: [-2.4, -.5], bd: [-2.4, .5], jambes: [-.3, .25], mach: .9, yeux: 0 });
    eclairP.set({ x: -7.0, z: -28.8, y: -.3, ry: 2.13, jambes: [-1.2, -1.0], penche: .4, bg: [-1.6, -.2], bd: [-1.6, .2], expr: "peur", tete: [-.2, .4], cape: -.2 });
    enfant.set({ x: 1.3, z: -32.6, ry: Math.PI * .95, bd: [-2.9, -.2], bg: [0, -.1], expr: "rire" });
    neant.set({ x: .6, z: -33.6, ry: .25, bg: [0, -.08], bd: [-.9, -.3], expr: lt > d * .45 ? "fier" : "joie", tete: [.05, -.3], cape: .3 + Math.sin(t * 2) * .08 });
    placeFoule(t, (i) => { const a = Math.PI * (.02 + i / FOULE.length * .96), r = 4.2 + (i % 3) * 1.1, x = .6 + Math.cos(a) * r, z = -33.6 - Math.sin(a) * r;
      return { x, z, ry: Math.atan2(.6 - x, -33.6 - z), ...applaudit(t, i), expr: i % 3 ? "joie" : "rire", saut: Math.max(0, Math.sin(t * 7 + i)) * .2 }; });
    if (lt > d * .4) for (let i = 0; i < 160; i++) { const u = ((t * .35 + hash(i)) % 1); NN.ajoute(.6 + (hash(i * 3) - .5) * 14, 9 - u * 9, -33 + (hash(i * 5) - .5) * 12, C([0xffd84a, 0xff5a8a, 0x5ab4ff, 0x7aff8a][i % 4]), .9, .35); }
  },
};
// cacher le poteau du feu tricolore etc. n'est pas nécessaire : tout le reste est statique
// boîte à « bang » à la fin du titre
const tTitre = PL.fin.a + 2.4;
demarrer({
  SCENES: S, proteges: [neant, eclairP, enfant],
  grands: [
    { txt: "LE VRAI<br>HÉROS", a: .05, b: 2.6, cls: "violet" },
    { txt: "K.O.!", a: tKO(), b: PL.combat.b + .1, cls: "bleu enorme milieu", depart: 3 },
    { txt: "LE VRAI<br>HÉROS", a: tTitre, b: 99, cls: "violet" },
  ],
});
