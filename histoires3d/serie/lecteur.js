// Lecteur de la série : transforme une histoire décrite en données (window.SPEC) en scènes 3D, plans de caméra et effets.
import {
  THREE, V, clamp, lerp, lisse, expoOut, doux, hash, hv, C, PL, PLANS, NARR, scene, camera, matC, matLum, DYN,
  regleAmbiance, figeStatique, Perso, NA, NN, lueur, etincelles, poussiere, IMPACTS, etat, lumiere, demarrer, bloc,
} from "../moteur3d/moteur.js";
import { DECORS, ALIAS, AMB } from "./decors.js";
import "./decors2.js";
import "./decors3.js";
import "./decors4.js";
import { Animal, ombre, objet, texEcran, texPapier, texPanneau, majTexture } from "./objets.js";

const SPEC = window.SPEC;
const BUILD = { couloir: ["style", "numeros", "etage", "nuit"], boutique: ["type"], chambre: ["enfant", "drap", "berceau"] };
const EXPR = { sourire: "joie", espoir: "joie", froid: "triste", rire: "rire", terreur: "peur", severe: "determine", pleure: "triste", content: "joie", inquiet: "peur", fatigue: "fatigue", endormi: "ferme", choc: "surpris" };
const ex = e => EXPR[e] || e || "neutre";

// ---------- distribution ----------
const PEAU = { claire: 0xf6d2b0, rosee: 0xf2c8a0, mate: 0xd8a070, metisse: 0xb07850, brune: 0x8a5a3a, noire: 0x5a3a28 };
const CHEV = { brun: 0x3a2214, chatain: 0x6a4224, noir: 0x161212, blond: 0xe0c060, roux: 0xb8521e, gris: 0x9a9a9a, blanc: 0xe8e8e8, bleu: 0x3a6ae0, rose: 0xe070a0 };
const COIF = { carre: "long", tresses: "couettes", chignon: "chignons", rase: null, chauve: null, boucles: "meche", herisse: "pics", afro: "meche" };
const ACT = {};
for (const [id, c] of Object.entries(SPEC.cast)) {
  if (c.animal) { ACT[id] = { type: "animal", obj: new Animal(c.animal, c), h: ({ chien: .8, chat: .6, oiseau: .48, poupee: .7, baleine: 1 })[c.animal] * (c.k || 1) }; continue; }
  if (c.ombre) { ACT[id] = { type: "ombre", obj: ombre(c), h: 1.9 * (c.taille || 1) }; continue; }
  const o = Object.assign({}, c);
  if (typeof o.peau === "string") o.peau = PEAU[o.peau] ?? parseInt(o.peau.slice(1), 16);
  if (typeof o.cheveux === "string") o.cheveux = CHEV[o.cheveux] ?? parseInt(o.cheveux.slice(1), 16);
  if (o.coiffure in COIF) o.coiffure = COIF[o.coiffure];
  if (o.lunettes) { const prev = o.accessoire; o.accessoire = p => { prev?.(p); const m = matC("#141414", .4); for (const x of [-.12, .12]) { const v = bloc(p.tp, .17, .12, .02, m, x, .34, .32, .02); const vit = bloc(p.tp, .13, .08, .01, new THREE.MeshPhysicalMaterial({ color: 0xbfe0ff, transparent: true, opacity: .35 }), x, .34, .33, .01); } bloc(p.tp, .08, .02, .02, m, 0, .36, .32, .005); }; }
  if (o.casquetteCoul) { o.coiffure = "casquette"; o.cheveux2 = o.casquetteCoul; }
  const p = new Perso(o);
  if (o.sansVisage) p.vis.visible = false;
  if (o.transparent) p.g.traverse(m => { if (m.isMesh) { const fx = mm => { mm = mm.clone(); mm.transparent = true; mm.opacity = .62; mm.depthWrite = false; if (mm.emissive) { mm.emissive.set(0x6a7aff); mm.emissiveIntensity = .35; } return mm; }; m.material = Array.isArray(m.material) ? m.material.map(fx) : fx(m.material); m.castShadow = false; } });
  if (o.yeuxNoirs) { const y = new THREE.Group(); p.tp.add(y); for (const x of [-.1, .1]) { const e = new THREE.Mesh(new THREE.PlaneGeometry(.1, .12), new THREE.MeshBasicMaterial({ color: 0 })); e.position.set(x, .33, .304); y.add(e); } p.yeuxNoirsG = y; }
  ACT[id] = { type: "perso", obj: p, h: 1.91 * (o.taille || 1), sansVisage: o.sansVisage };
}

// ---------- décors ----------
const INST = new Map(); let nDec = 0;
function decorDe(pl) {
  let nom = pl.d, opts = Object.assign({}, pl.o || {});
  if (ALIAS[nom]) { opts = Object.assign({}, ALIAS[nom][1], opts); nom = ALIAS[nom][0]; }
  const bo = {}; for (const k of BUILD[nom] || []) if (k in opts) bo[k] = opts[k];
  const cle = nom + JSON.stringify(bo);
  if (!INST.has(cle)) { const O = V((nDec++) * 400 + 400, 0, 0); const d = DECORS[nom](O, bo); d.O = O; d.nom = nom; INST.set(cle, d); }
  return { dec: INST.get(cle), opts };
}

// ---------- plans ----------
const P = SPEC.plans.map((pl, i) => {
  const { dec, opts } = decorDe(pl); const q = Object.assign({ i, scene: "p" + i, dec, opts, a: pl.a || [], fx: pl.fx || [] }, pl);
  q.objs = (pl.x || []).map(x => { const ob = objet(x.n, Object.assign({}, x, x.o || {}, { k: x.k || 1 })); return Object.assign({ ob }, x); });
  return q;
});
const PLP = P.map(p => PL[p.scene]);

// position d'un emplacement dans le monde
function slot(dec, s) {
  const O = dec.O;
  if (Array.isArray(s)) return { x: O.x + s[0], z: O.z + s[1], ry: s[2] ?? 0, pose: s[3] || "debout", y: s[4] ?? null };
  const v = dec.slots[s] || dec.slots[Object.keys(dec.slots)[0]];
  return { x: O.x + v[0], z: O.z + v[1], ry: v[2] ?? 0, pose: v[3] || "debout", y: v[4] ?? null };
}
const has = (a, g) => (a.g || []).includes(g);
// état analytique d'un acteur (position, orientation, hauteur de tête) : sert aux caméras et à la pose
function etatActeur(pl, a, lt, d) {
  const A = ACT[a.p]; const s = slot(pl.dec, a.s ?? Object.keys(pl.dec.slots)[0]);
  let x = s.x + (a.dx || 0), z = s.z + (a.dz || 0), ry = typeof a.r === "number" ? a.r : s.ry, pose = a.pose || s.pose, y = a.y ?? s.y ?? 0, marche = null;
  if (typeof a.r === "string" && a.r.startsWith("vers:")) { const b = pl.a.find(q => q.p === a.r.slice(5)); if (b) { const sb = slot(pl.dec, b.s ?? Object.keys(pl.dec.slots)[0]); ry = Math.atan2(sb.x - x, sb.z - z); } }
  if (a.va) {
    const b = slot(pl.dec, a.va), t0 = a.vaDe ?? 0, t1 = a.vaA ?? .85, u = clamp((lt / d - t0) / (t1 - t0));
    const k = doux(u); const dx = b.x - x, dz = b.z - z;
    if (u > 0 && u < 1) { ry = Math.atan2(dx, dz); marche = lt * (a.vite || 7); pose = "debout"; }
    else if (u >= 1) { ry = a.rFin ?? b.ry; pose = b.pose === "assis" && !a.resteDebout ? "assis" : "debout"; }
    x += dx * k; z += dz * k; y = lerp(y, b.y ?? 0, k);
  }
  if (has(a, "avance")) { const k = doux(clamp(lt / d / .8)) * (a.dist || 1.2); x += Math.sin(ry) * k; z += Math.cos(ry) * k; if (lt / d < .8) marche = lt * 7; }
  if (has(a, "recule")) { const k = expoOut(clamp(lt / .8)) * (a.dist || .5); x -= Math.sin(ry) * k; z -= Math.cos(ry) * k; }
  if (has(a, "marche") || has(a, "court")) marche = lt * (has(a, "court") ? 11 : 7);
  if (has(a, "tourne")) { const t0 = a.tDe ?? .15, u = doux(clamp((lt / d - t0) / .3)); ry = ry + Math.PI * (1 - u); }
  if (has(a, "dos")) ry += Math.PI;
  const h = A ? A.h : 1.9;
  if (pose === "sol") y = a.y ?? (s.y != null && Math.abs(s.y) > .5 ? s.y : -.65);
  if (pose === "assis" && a.y === undefined && s.y === null) y = -.15;
  const fx = Math.sin(ry), fz = Math.cos(ry);
  const tete = pose === "couche" ? V(x - fx * (h - .3), y + .12, z - fz * (h - .3)) : V(x, y + h, z);
  if (A && A.type === "animal") { tete.set(x + fx * .35 * (A.obj.o.k || 1), y + h, z + fz * .35 * (A.obj.o.k || 1)); }
  let ty = (a.tete?.[1] || 0) + (has(a, "gauche") ? .6 : 0) - (has(a, "droite") ? .6 : 0);
  return { x, y, z, ry, pose, marche, tete, h, ty };
}
function mirroir(pl, src, lt, d, mz) {
  const e = etatActeur(pl, src, Math.max(0, lt), d); const Z = pl.dec.O.z + mz;
  e.z = 2 * Z - e.z; e.tete.z = 2 * Z - e.tete.z; e.ry = Math.PI - e.ry; return e;
}

// ---------- pose des personnages ----------
function poser(pl, a, t, lt, d) {
  const A = ACT[a.p]; if (!A) return;
  let e, ga = a, ltg = lt;
  if (a.miroir) { const src = pl.a.find(b => b.p === a.miroir); ltg = lt - (a.retard || 0); e = mirroir(pl, src, ltg, d, pl.dec.miroirZ); ga = Object.assign({}, src, { e: a.e || src.e, g: a.g || src.g }); }
  else e = etatActeur(pl, a, lt, d);
  const g = ga.g || [], u = lt / d;
  if (A.type === "animal") {
    A.obj.set({ x: e.x, y: e.y + (has(ga, "vole") ? 1.2 + Math.sin(t * 2) * .2 : 0), z: e.z, ry: e.ry, marche: e.marche, queue: t * (has(ga, "content") ? 18 : 3), saut: has(ga, "saute") ? Math.abs(Math.sin(t * 7)) * .25 : 0, vol: has(ga, "vole") || has(ga, "ailes") ? t * 30 : null, tete: [has(ga, "baisse") ? .4 : (a.tete?.[0] || 0), Math.sin(t * 1.3) * .2 + (a.tete?.[1] || 0)], expr: ga.e });
    return;
  }
  const p = A.obj; const o = { x: e.x, y: e.y, z: e.z, ry: e.ry, marche: e.marche, amp: has(ga, "court") ? .95 : .7, expr: ex(ga.e), bg: [0, -.06], bd: [0, .06], tete: [ga.tete?.[0] || 0, ga.tete?.[1] || 0], penche: 0, saut: 0, tremble: 0 };
  if (e.pose === "assis") { o.jambes = [-1.45, -1.45]; o.bg = [-.55, -.04]; o.bd = [-.55, .04]; }
  if (e.pose === "sol") { o.jambes = [-1.5, -1.5, .25]; o.bg = [-.3, -.3]; o.bd = [-.3, .3]; }
  if (e.pose === "couche") { o.rx = -Math.PI / 2; o.y = e.y; o.bg = [0, -.02]; o.bd = [0, .02]; }
  const S = (lt * 9);
  for (const k of g) switch (k) {
    case "parle": o.tete[0] += Math.sin(S) * .05; o.tete[1] += Math.sin(S * .43) * .06; if (e.pose !== "assis") o.bd = [-.5 + Math.sin(S * .5) * .25, .15]; break;
    case "tremble": case "hurle": o.tremble = t * 30; break;
    case "visage": o.bg = [-2.55, .5]; o.bd = [-2.55, -.5]; break;
    case "tient": o.bd = [-2.75, -.62]; o.tete[1] += .1; break;
    case "pointe": o.bd = [-1.55, .05]; break;
    case "leve": o.bd = [-2.9 * lisse(0, .5, lt - (a.tLeve ?? 0)), .12]; break;
    case "salue": o.bd = [-2.8, .3 + Math.sin(lt * 10) * .35]; break;
    case "bras": o.bg = [-2.9, -.25]; o.bd = [-2.9, .25]; break;
    case "croise": o.bg = [-1.25, 1.0]; o.bd = [-1.25, -1.0]; break;
    case "porte": o.bg = [-1.05, .32]; o.bd = [-1.05, -.32]; break;
    case "lanterne": o.bd = [-.5, .1]; break;
    case "lit": o.bg = [-1.35, .38]; o.bd = [-1.35, -.38]; o.tete[0] += .3; break;
    case "saute": o.saut = Math.abs(Math.sin(lt * 6)) * .45; o.bg = [-2.8, -.3]; o.bd = [-2.8, .3]; break;
    case "rit": o.saut = Math.abs(Math.sin(lt * 10)) * .06; o.penche = -.12; o.bg = [-.3, -.3]; o.bd = [-.3, .3]; break;
    case "penche": o.penche = .45 * lisse(0, .6, lt); o.tete[0] += .3; break;
    case "frappe": o.bd = [-1.7 + Math.max(0, Math.sin(lt * 12)) * .35, .05]; break;
    case "danse": o.bg = [-2.4 + Math.sin(lt * 8) * .6, -.4]; o.bd = [-2.4 - Math.sin(lt * 8) * .6, .4]; o.saut = Math.abs(Math.sin(lt * 8)) * .15; o.roulis = Math.sin(lt * 4) * .1; break;
    case "tape": o.bg = [-1.2 + Math.sin(lt * 25) * .08, .2]; o.bd = [-1.2 + Math.cos(lt * 23) * .08, -.2]; o.tete[0] += .25; break;
    case "tombe": { const k = expoOut(clamp(lt / .6)); o.rx = -1.45 * k; o.y = e.y + .15 * k; o.bg = [-2.5 * k, -.5]; o.bd = [-2.5 * k, .5]; break; }
    case "bas": o.tete[0] += .45; break;
    case "haut": o.tete[0] -= .4; break;
    case "gauche": o.tete[1] += .6; break;
    case "droite": o.tete[1] -= .6; break;
    case "pleure": { const h = p.tete(); for (let i = 0; i < 14; i++) { const v = ((lt * .8 + hash(i)) % 1); NN.ajoute(h.x + Math.sin(e.ry) * .31 + Math.cos(e.ry) * (i % 2 ? .1 : -.1), h.y + .02 - v * .5, h.z + Math.cos(e.ry) * .31 - Math.sin(e.ry) * (i % 2 ? .1 : -.1), C(0x9fd8ff), .8 * (1 - v), .06); } break; }
    case "cache": o.bg = [-2.6, .55]; o.bd = [-2.6, -.55]; o.penche = .25; break;
    case "mains": o.bg = [-1.0, -.5]; o.bd = [-1.0, .5]; break;
    case "poings": o.bg = [-.4, -.35]; o.bd = [-.4, .35]; o.tremble = t * 20; break;
    case "applaudit": { const s = Math.sin(lt * 18) * .25; o.bg = [-1.3, .55 + s]; o.bd = [-1.3, -.55 - s]; break; }
    case "dort": o.expr = "ferme"; o.tete[0] += .3; break;
  }
  if (a.miroir) { const t0 = o.bg; o.bg = [o.bd[0], -o.bd[1]]; o.bd = [t0[0], -t0[1]]; o.tete[1] = -o.tete[1]; }
  p.set(o);
  if (o.rx !== undefined) { p.g.rotation.x = o.rx; p.g.position.y = o.y; }
  if (A.type === "perso" && a.obj) { const ob = pl.objs.find(x => x.id === a.obj); if (ob) { ob.ob.visible = true; ob.ob.position.copy(has(ga, "tient") ? p.main("d") : p.mains()); ob.ob.rotation.set(-.6, e.ry + Math.PI, 0); if (has(ga, "tient")) ob.ob.rotation.set(0, e.ry + Math.PI / 2, 0); } }
  if (has(ga, "lueur")) lueur(p.tete(), a.lueur || 0xff3020, .6, .8);
  if (has(ga, "lanterne")) { const m = p.main("d"); lueur(m, 0xffa040, .8, 1.4); NA.ajoute(m.x, m.y, m.z, C(0xfff0c0), 1, .25); }
}

// ---------- caméra ----------
const rot = (fx, fz, a) => [fx * Math.cos(a) + fz * Math.sin(a), -fx * Math.sin(a) + fz * Math.cos(a)];
function borne(pl, p) {
  const b = pl.dec.box, O = pl.dec.O; if (!b) return p;
  return V(clamp(p.x, O.x + b[0], O.x + b[1]), clamp(p.y, b[4], b[5]), clamp(p.z, O.z + b[2], O.z + b[3]));
}
function dedans(pl, p, m = 0) { const b = pl.dec.box, O = pl.dec.O; return p.x >= O.x + b[0] - m && p.x <= O.x + b[1] + m && p.z >= O.z + b[2] - m && p.z <= O.z + b[3] + m; }
// si la caméra sort du décor, on tourne autour du sujet (même distance) au lieu de l'écraser contre lui
function autour(pl, F, p) {
  if (!pl.dec.box || dedans(pl, p)) return p;
  const vx = p.x - F.x, vz = p.z - F.z;
  for (const k of [1, .85]) for (const a of [.3, -.3, .6, -.6, .9, -.9, 1.25, -1.25]) { const [x2, z2] = rot(vx * k, vz * k, a); const q = V(F.x + x2, p.y, F.z + z2); if (dedans(pl, q)) return q; }
  return p;
}
function acteurCam(pl, id, lt, d) { const a = pl.a.find(b => b.p === id); if (!a) return null; return a.miroir ? mirroir(pl, pl.a.find(b => b.p === a.miroir), lt - (a.retard || 0), d, pl.dec.miroirZ) : etatActeur(pl, a, lt, d); }
function cache(pl, lt, d, moi, F, p) {
  for (const b of pl.a) { if (b.p === moi || b.miroir || b.cache) continue; const e = acteurCam(pl, b.p, lt, d); if (!e) continue;
    const ax = p.x - F.x, az = p.z - F.z, L2 = ax * ax + az * az || 1; const t = ((e.x - F.x) * ax + (e.z - F.z) * az) / L2; if (t < .08 || t > 1.02) continue;
    const yy = F.y + (p.y - F.y) * t; if (yy > e.tete.y + .45 || yy < e.tete.y - e.h) continue;
    const dx = F.x + ax * t - e.x, dz = F.z + az * t - e.z; if (dx * dx + dz * dz < .5 * .5) return true; }
  return false;
}
function degage(pl, lt, d, moi, F, p) {
  if (!cache(pl, lt, d, moi, F, p)) return p;
  const vx = p.x - F.x, vz = p.z - F.z;
  for (const a of [.4, -.4, .8, -.8, 1.2, -1.2, 1.6, -1.6]) { const [x2, z2] = rot(vx, vz, a); const q = V(F.x + x2, p.y, F.z + z2); if ((!pl.dec.box || dedans(pl, q)) && !cache(pl, lt, d, moi, F, q)) return q; }
  return p;
}
function specCam(pl, c, lt, d, u, idx) {
  if (typeof c === "object" && !Array.isArray(c)) {
    const O = pl.dec.O, k = doux(u); const p0 = V(...c.p).add(O), l0 = V(...c.l).add(O), p1 = c.p1 ? V(...c.p1).add(O) : p0.clone().lerp(l0, .12), l1 = c.l1 ? V(...c.l1).add(O) : l0;
    return { p: p0.lerp(p1, k), l: l0.lerp(l1, k), fov: lerp(c.f || 45, c.f1 || c.f || 45, k), roll: c.roll || 0 };
  }
  const [type, A1, A2] = String(c).split(":");
  const mv = pl.mv || (pl.i % 3 === 2 ? "g" : "av"), side = pl.cote ?? (pl.i % 2 ? 1 : -1);
  const k = doux(u);
  let push = mv === "rec" ? lerp(.9, 1.12, k) : mv === "fixe" ? 1 : mv === "choc" ? lerp(1.35, .82, expoOut(clamp(u * 3))) : lerp(1.1, .9, k);
  const orb = mv === "g" ? lerp(-.22, .22, k) : mv === "d" ? lerp(.22, -.22, k) : mv === "tourne" ? lerp(-.8, .8, k) : 0;
  let fov = 42, roll = 0;
  if (mv === "zoom") { fov = lerp(48, 30, k); push *= lerp(.85, 1.35, k); }
  if (type === "large") {
    const cm = pl.dec.cams[+(A1 || 0) % pl.dec.cams.length], O = pl.dec.O;
    const p = V(...cm[0]).add(O), l = V(...cm[1]).add(O), dir = l.clone().sub(p);
    const lat = V(-dir.z, 0, dir.x).normalize().multiplyScalar(orb * 2);
    const pp = p.clone().addScaledVector(dir, mv === "rec" ? lerp(.12, 0, k) : mv === "fixe" ? 0 : lerp(0, .14, k)).add(lat);
    if (mv === "monte") pp.y += lerp(-.4, .5, k);
    return { p: pp, l, fov: cm[2] || 50, roll: 0 };
  }
  if (type === "insert") {
    const ob = (A1 ? pl.objs.find(x => x.id === A1 || x.n === A1) : pl.objs[0]); if (!ob) return specCam(pl, "large", lt, d, u, idx);
    const pos = posObjet(pl, ob, lt); const n = V(0, 0, 1).applyEuler(new THREE.Euler(ob.rx ?? -.35, ob.ry ?? 0, 0, "YXZ"));
    const tai = ({ telephone: .5, led: 1.25, panneau: 1.25, lettre: .85, contrat: .85, enveloppe: .85, livre: 1.25, ardoise: .9, photo: .95, montre: .45, talkie: .55, colis: 1.2, console: .7, bague: .3, badge: .55, carte: .55, boussole: .45, gourde: .55, ballon: .6, bocal: .6, plante: .5, cloche: .5 })[ob.n] || .7;
    const tai2 = (ob.n === "led" || ob.n === "panneau") && ob.w ? Math.max(tai, ob.w * 2.7) : tai;
    const dd = tai2 * (ob.k || 1) * push * (ob.zoom || 1);
    const [nx, nz] = rot(n.x, n.z, orb * .6);
    return { p: V(pos.x + nx * dd, pos.y + n.y * dd + .02, pos.z + nz * dd), l: pos.clone().add(V(0, -.03 * dd, 0)), fov: 40, roll: (ob.roll || 0) };
  }
  const e = acteurCam(pl, A1, lt, d); if (!e) return specCam(pl, "large", lt, d, u, idx);
  const ryc = e.ry + (type === "gros" || type === "tgros" ? (e.ty || 0) * .8 : 0); const fx = Math.sin(ryc), fz = Math.cos(ryc), F = e.tete, h = e.h;
  let p, l;
  const deca = (dist, a, y, ly, fv) => { const [x2, z2] = rot(fx, fz, a); fov = fv ?? fov; return { p: V(F.x + x2 * dist, F.y + y, F.z + z2 * dist), l: V(F.x, F.y + ly, F.z) }; };
  switch (type) {
    case "gros": ({ p, l } = deca(2.5 * push * (.6 + .4 * h / 1.91), side * .42 + orb, .02, -.25, 40)); break;
    case "tgros": ({ p, l } = deca(2.1 * push * (.65 + .35 * h / 1.91), side * .25 + orb, 0, -.12, 40)); break;
    case "moyen": ({ p, l } = deca(4.0 * push, side * .5 + orb, -.25, -.6, 42)); break;
    case "pied": ({ p, l } = deca(6.2 * push, side * .45 + orb, -.4, -1.0, 44)); break;
    case "dos": ({ p, l } = deca(3.0 * push, Math.PI + side * .4 + orb, .45, -.15, 46)); l = V(F.x + fx * 3, F.y - .3, F.z + fz * 3); break;
    case "plongee": ({ p, l } = deca(2.2 * push, side * .3 + orb, 2.0, -.4, 44)); break;
    case "contre": ({ p, l } = deca(2.6 * push, side * .3 + orb, -1.2, .1, 46)); break;
    case "pov": p = V(F.x + fx * .2, F.y + .05, F.z + fz * .2); l = V(F.x + fx * 3, F.y - .25 + (pl.povY || 0), F.z + fz * 3); if (pl.povVers) { const b = acteurCam(pl, pl.povVers, lt, d); if (b) l = b.tete.clone().add(V(0, -.2, 0)); } break;
    case "epaule": case "deux": {
      const e2 = acteurCam(pl, A2, lt, d) || e; const G2 = e2.tete;
      if (type === "epaule") { const dir = G2.clone().sub(F).setY(0).normalize(), lat = V(-dir.z, 0, dir.x).multiplyScalar(side * .9); p = F.clone().addScaledVector(dir, -1.5 * push).add(lat).add(V(0, .12, 0)); l = G2.clone().add(V(0, -.18, 0)); fov = 40; }
      else { const m = F.clone().lerp(G2, .5), ab = G2.clone().sub(F).setY(0), L2 = ab.length() || 1, n = V(-ab.z, 0, ab.x).normalize(); const moy = V(fx + Math.sin(e2.ry), 0, fz + Math.cos(e2.ry)); if (n.dot(moy) < 0) n.negate(); const dist = Math.max(3.2, L2 * 1.3 + 2.4) * push; const [x2, z2] = rot(n.x, n.z, orb); p = V(m.x + x2 * dist, m.y - .1, m.z + z2 * dist); l = V(m.x, m.y - .35, m.z); fov = 44; }
      break;
    }
    case "orbite": { const a = side * .4 + lerp(-.9, .9, k); ({ p, l } = deca(3.4, a, .1, -.3, 42)); break; }
    default: ({ p, l } = deca(2.5 * push, side * .42 + orb, .02, -.2, 40));
  }
  if (mv === "monte") p.y += lerp(-.3, .4, k);
  if (type !== "pov" && type !== "epaule") p = autour(pl, F, p);
  if (type !== "pov" && type !== "epaule" && type !== "deux") p = degage(pl, lt, d, A1, F, p);
  // si le décor force la caméra à se rapprocher, on ouvre l'objectif pour garder le même cadrage
  const voulu = p.distanceTo(l), pb = borne(pl, p), reel = Math.max(.3, pb.distanceTo(l));
  if (type !== "pov" && reel < voulu * .97) fov = Math.min(78, 2 * THREE.MathUtils.radToDeg(Math.atan(Math.tan(THREE.MathUtils.degToRad(fov / 2)) * voulu / reel)));
  return { p: pb, l, fov, roll };
}
function posObjet(pl, ob, lt) {
  const O = pl.dec.O;
  if (Array.isArray(ob.at)) return V(O.x + ob.at[0], ob.at[1], O.z + ob.at[2]);
  if (ob.at && ob.at.startsWith("main:")) { const id = ob.at.slice(5); const e = acteurCam(pl, id, lt, 1); return V(e.x + Math.sin(e.ry) * .45, e.tete.y - .75, e.z + Math.cos(e.ry) * .45); }
  return V(O.x, 1.12, O.z + .05);   // sur la table du fond
}
function camPlan(pl, lt, d, u) {
  const cs = Array.isArray(pl.c) ? pl.c : [pl.c || (pl.a.length ? (pl.a.length > 1 ? `deux:${pl.a[0].p}:${pl.a[1].p}` : `gros:${pl.a[0].p}`) : pl.objs.length ? "insert" : "large")];
  const cut = pl.coupes || cs.map((_, i) => i / cs.length);
  let j = 0; for (let i = 0; i < cs.length; i++) if (u >= cut[i]) j = i;
  const a = cut[j], b = j + 1 < cs.length ? cut[j + 1] : 1;
  const plj = cs.length > 1 ? Object.assign({}, pl, { i: pl.i + j, mv: (pl.mvs || [])[j] ?? pl.mv }) : pl;
  return specCam(plj, cs[j], lt, d, (u - a) / (b - a), j);
}

// ---------- effets ----------
const TEINTES = { sombre: [.55, .55, .62], rouge: [1.25, .62, .6], froid: [.78, .92, 1.25], chaud: [1.15, 1.0, .82], vert: [.8, 1.1, .85], nuitBleue: [.7, .8, 1.15] };
function effets(pl, t, lt, d) {
  const m = [1, 1, 1];
  for (const f of pl.fx) {
    if (TEINTES[f]) { const k = f === "sombre" ? 1 : lisse(0, .6, lt); TEINTES[f].forEach((v, i) => m[i] *= lerp(1, v, k)); }
    if (f === "sepia") etat.sepia = .75;
    if (f === "flash") etat.flash = Math.max(etat.flash, 1 - clamp(lt / .35));
    if (f === "glitch") etat.glitch = (hash(Math.floor(t * 15)) > .55 ? 1 : .25);
    if (f === "eclair") { const k = (lt % 2.2) < .12 ? 1 : 0; etat.flash = Math.max(etat.flash, k * .7); }
    if (f === "alarme") { const k = .5 + .5 * Math.sin(t * 8); m[0] *= 1 + k * .25; m[1] *= 1 - k * .3; m[2] *= 1 - k * .3; }
    if (f === "pluie" || f === "neige" || f === "poussiere" || f === "coeurs" || f === "confettis" || f === "bulles" || f === "zzz" || f === "brume") particules(f, t, lt);
  }
  etat.mul = m;
}
function particules(f, t, lt) {
  const c = camera.position, fw = V(0, 0, -1).applyQuaternion(camera.quaternion);
  const n = { pluie: 700, neige: 500, poussiere: 160, coeurs: 40, confettis: 220, bulles: 60, zzz: 6, brume: 60 }[f];
  for (let i = 0; i < n; i++) {
    const r1 = hv(i, 1), r2 = hv(i, 2), r3 = hv(i, 3), dist = 1.5 + r3 * 6;
    const bx = c.x + fw.x * dist + (r1 - .5) * dist * 1.2, bz = c.z + fw.z * dist + (r2 - .5) * dist * 1.2;
    if (f === "pluie") { if (i > 520) continue; const y = c.y + 3 - ((t * 11 + r1 * 7) % 7); for (let k = 0; k < 5; k++) NA.ajoute(bx, y + k * .07, bz, C(0xb0c8e8), .16, .022); }
    else if (f === "neige") { const y = c.y + 3 - ((t * .9 + r1 * 6) % 6); NN.ajoute(bx + Math.sin(t + i) * .2, y, bz, C(0xffffff), .85, .1); }
    else if (f === "poussiere") { NA.ajoute(bx + Math.sin(t * .3 + i) * .3, c.y - 1 + r1 * 2.5 + Math.sin(t * .5 + i) * .2, bz, C(0xffe8c0), .25, .04); }
    else if (f === "coeurs") { const y = c.y - 1 + ((t * .5 + r1 * 3) % 3); NA.ajoute(bx, y, bz, C(0xff5a8a), .8, .16); }
    else if (f === "confettis") { const y = c.y + 2 - ((t * 1.5 + r1 * 4) % 4); NN.ajoute(bx + Math.sin(t * 3 + i) * .2, y, bz, C([0xff3a3a, 0x3a8aff, 0xffd84a, 0x3ac85a, 0xff7ad8][i % 5]), 1, .07); }
    else if (f === "bulles") { const y = c.y - 1.5 + ((t * .6 + r1 * 3) % 3); NA.ajoute(bx, y, bz, C(0xc8f0ff), .35, .1); }
    else if (f === "brume") { NN.ajoute(bx, c.y - 1.2 + r1 * .6, bz, C(0x8090a0), .12, 2.5); }
    else if (f === "zzz") { const u = (lt * .4 + i / 6) % 1; NA.ajoute(c.x + fw.x * 2 + u * .4, c.y + .3 + u, c.z + fw.z * 2, C(0xffffff), 1 - u, .25); }
  }
}

// ---------- scènes ----------
const SCENES = {};
P.forEach((pl, i) => {
  SCENES[pl.scene] = {
    cam: (lt, d, u) => camPlan(pl, lt, d, u),
    run(t, lt, d) {
      pl.opts.__u = lt / d; const amb = pl.dec.amb(pl.opts); regleAmbiance(amb);
      pl.dec.maj(t, lt, pl.opts, pl);
      for (const a of pl.a) poser(pl, a, t, lt, d);
      for (const ob of pl.objs) if (!ob.ob.visible) { ob.ob.visible = true; ob.ob.position.copy(posObjet(pl, ob, lt)); ob.ob.rotation.set(ob.rx ?? -.35, ob.ry ?? 0, ob.rz ?? 0, "YXZ");
        if (ob.anime === "vibre") ob.ob.position.x += Math.sin(t * 90) * .004; if (ob.anime === "aiguilles" && ob.ob.aig) { const arr = ob.stop !== undefined && lt > ob.stop; ob.ob.aig.forEach((g, j) => g.rotation.z = arr ? -ob.stop * (j ? 6 : .5) : -lt * (j ? 6 : .5)); } }
      for (const ob of pl.objs) if (ob.ob.voyant) ob.ob.voyant.visible = Math.sin(t * 16) > 0;
      if (pl.lum) for (const L of pl.lum) lumiere(V(...L[0]).add(pl.dec.O), L[1], L[2], L[3] || 6);
      effets(pl, t, lt, d);
      if (pl.secoue && lt < .05) {}
    },
  };
  if (pl.secoue) IMPACTS.push([PLP[i].a + (pl.secoueA || .1), pl.secoue, 3]);
  if (pl.mv === "choc") IMPACTS.push([PLP[i].a + .05, .08, 4]);
});

// ---------- grands textes ----------
const GR = [];
if (SPEC.titre) GR.push({ txt: SPEC.titre, a: .15, b: Math.min(PLP[0].b, 2.9), cls: SPEC.titreCls || "", depart: 2.4 });
P.forEach((pl, i) => { if (pl.g) { const g = Array.isArray(pl.g) ? pl.g : [pl.g]; const p = PLP[i]; GR.push({ txt: g[0], cls: g[1] || "", a: p.a + (g[2] ?? .1), b: g[3] !== undefined ? p.a + g[3] : p.b - .05 }); } });
if (SPEC.fin) { const p = PLP[PLP.length - 1]; GR.push({ txt: SPEC.fin[0], cls: SPEC.fin[1] || "", a: p.b - (SPEC.fin[2] || 2.6), b: p.b }); }

figeStatique();
demarrer({ SCENES, grands: GR, proteges: Object.values(ACT).filter(a => a.type === "perso").map(a => a.obj) });
