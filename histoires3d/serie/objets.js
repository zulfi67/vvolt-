// Objets, meubles, animaux et inserts (objets filmés en gros plan) de la série 3D.
import { THREE, V, scene, toile, tex, matC, matLum, bloc, pivot, DYN, stat, BOX, Perso, hash, C } from "../moteur3d/moteur.js";

export const G = () => { const g = new THREE.Group(); scene.add(g); return g; };
export const dyn = g => { DYN.push({ g }); return g; };
const POL = "Lilita, sans-serif";

// ---------- textures de texte ----------
export function texte(g, txt, x, y, taille, coul = "#fff", align = "center", gras = 900, police = POL) {
  g.font = `${gras} ${taille}px ${police}`; g.textAlign = align; g.textBaseline = "middle"; g.fillStyle = coul; g.fillText(txt, x, y);
}
function lignes(g, txt, x, y, larg, taille, coul, inter = 1.2, police = POL, gras = 900) {
  g.font = `${gras} ${taille}px ${police}`; const mots = String(txt).split(" "); let l = "", ls = [];
  for (const m of mots) { const e = l ? l + " " + m : m; if (g.measureText(e).width > larg && l) { ls.push(l); l = m; } else l = e; }
  if (l) ls.push(l); ls.forEach((s, i) => texte(g, s, x, y + (i - (ls.length - 1) / 2) * taille * inter, taille, coul, "center", gras, police)); return ls.length;
}
export function texEcran(o) {
  // écran de téléphone : heure, appel, messages, texte
  return tex(toile(360, 720, (g, w, h) => {
    const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, o.fond || "#1a2240"); d.addColorStop(1, o.fond2 || "#05060c"); g.fillStyle = d; g.fillRect(0, 0, w, h);
    if (o.heure) { g.font = `400 110px system-ui, sans-serif`; const tH = Math.min(110, 110 * 320 / Math.max(1, g.measureText(o.heure).width)); texte(g, o.heure, w / 2, 150, tH, "#fff", "center", 400, "system-ui, sans-serif"); }
    if (o.appel) { texte(g, "Appel entrant", w / 2, 300, 30, "rgba(255,255,255,.7)", "center", 500, "system-ui, sans-serif"); lignes(g, o.appel, w / 2, 350, 320, 40, "#fff", 1.2, "system-ui, sans-serif", 700);
      g.fillStyle = "#e83a3a"; g.beginPath(); g.arc(100, 600, 42, 0, 7); g.fill(); g.fillStyle = "#2ac85a"; g.beginPath(); g.arc(260, 600, 42, 0, 7); g.fill(); }
    if (o.msgs) { let y = o.heure ? 260 : 80; texte(g, o.groupe || "", w / 2, y - 30, 26, "#9ab", "center", 700, "system-ui, sans-serif");
      for (const m of o.msgs) { const moi = m[0] === ">"; const s = moi ? m.slice(1) : m; g.font = "600 24px system-ui, sans-serif"; const n = Math.ceil(g.measureText(s).width / 230) || 1, hh = 24 + n * 30;
        g.fillStyle = moi ? "#2a8af0" : "#2e3448"; g.beginPath(); g.roundRect(moi ? 90 : 20, y, 250, hh, 18); g.fill();
        lignes(g, s, moi ? 215 : 145, y + hh / 2, 230, 24, "#fff", 1.25, "system-ui, sans-serif", 600); y += hh + 16; } }
    if (o.txt) lignes(g, o.txt, w / 2, o.heure ? 420 : h / 2, 320, o.taille || 44, o.coul || "#fff", 1.2);
  }));
}
export function texPapier(o) {
  return tex(toile(512, 680, (g, w, h) => {
    g.fillStyle = o.fond || "#f2ead8"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(120,90,40,.12)"; for (let i = 0; i < 60; i++) g.fillRect(hash(i) * w, hash(i + 9) * h, 30, 2);
    if (o.lignesBleues) { g.strokeStyle = "rgba(60,90,200,.25)"; g.lineWidth = 2; for (let y = 80; y < h; y += 44) { g.beginPath(); g.moveTo(20, y); g.lineTo(w - 20, y); g.stroke(); } }
    if (o.titre) texte(g, o.titre, w / 2, 70, 46, o.coulTitre || "#3a2a1a");
    const tx = Array.isArray(o.txt) ? o.txt : [o.txt || ""]; let y = o.titre ? 160 : 120;
    for (const l of tx) { const n = lignes(g, l, w / 2, y + 20, w - 70, o.taille || 38, o.coul || "#2a2420", 1.25, o.main ? "'Comic Sans MS', cursive" : POL, o.main ? 700 : 900); y += n * (o.taille || 38) * 1.25 + 26; }
    if (o.tampon) { g.save(); g.translate(w * .68, h * .8); g.rotate(-.3); g.strokeStyle = "#c82a2a"; g.lineWidth = 8; g.strokeRect(-130, -45, 260, 90); texte(g, o.tampon, 0, 4, 46, "#c82a2a"); g.restore(); }
  }));
}
export function texPanneau(txt, fond = "#111", coul = "#ff3b2f", w = 512, h = 160, taille = 110) {
  return tex(toile(w, h, (g) => { g.fillStyle = fond; g.fillRect(0, 0, w, h); g.shadowColor = coul; g.shadowBlur = 24; texte(g, txt, w / 2, h / 2 + 6, taille, coul, "center", 900); }));
}

// ---------- meubles (statiques, coordonnées monde) ----------
const M = { bois: matC("#8a5a34", .7), boisC: matC("#c08a5a", .7), boisF: matC("#4a2e1a", .7), blanc: matC("#ecebe6", .6), gris: matC("#8a8a90", .6), noir: matC("#1c1c20", .6), metal: matC("#b8bcc4", .35, .6) };
export { M as MAT };
export function lit(x, z, ry = 0, drap = "#5a6ab0", w = 1.3, l = 2.2) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
  bloc(g, w + .1, .35, l + .1, M.bois, 0, .25, 0, .04); bloc(g, w, .25, l, M.blanc, 0, .52, 0, .06);
  bloc(g, w + .02, .12, l * .7, matC(drap, .85), 0, .66, l * .15, .05); bloc(g, w * .7, .16, .4, M.blanc, 0, .7, -l / 2 + .32, .07);
  bloc(g, w + .1, .9, .1, M.bois, 0, .55, -l / 2 - .02, .03); return g;
}
export function armoire(x, z, ry = 0, coul = "#8a5a34", w = 1.3, h = 2.1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); const m = matC(coul, .7);
  bloc(g, w, h, .6, m, 0, h / 2, 0, .03); bloc(g, .06, h - .2, .02, M.boisF, 0, h / 2, .31, .01);
  const pg = pivot(g, -w / 2, 0, .31), pd = pivot(g, w / 2, 0, .31);
  bloc(pg, w / 2 - .02, h - .1, .05, m, w / 4, h / 2, .02, .02); bloc(pd, w / 2 - .02, h - .1, .05, m, -w / 4, h / 2, .02, .02);
  bloc(pg, .04, .2, .04, M.metal, w / 2 - .1, h / 2, .06, .01); bloc(pd, .04, .2, .04, M.metal, -w / 2 + .1, h / 2, .06, .01);
  const fond = bloc(g, w - .1, h - .1, .02, matC("#050505", 1), 0, h / 2, .2); g.pg = pg; g.pd = pd; return g;
}
export function table(x, z, w = 1.4, d = .9, coul = "#8a5a34", h = .78) {
  const m = matC(coul, .6); stat(BOX(w, .06, d), m, x, h, z); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) stat(BOX(.07, h, .07), m, x + a * (w / 2 - .08), h / 2, z + b * (d / 2 - .08));
}
export function chaise(x, z, ry = 0, coul = "#6a4a2a") {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); const m = matC(coul, .7);
  bloc(g, .46, .06, .46, m, 0, .46, 0, .02); bloc(g, .46, .5, .06, m, 0, .72, -.2, .02); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) bloc(g, .05, .46, .05, m, a * .19, .23, b * .19, .01); return g;
}
export function canape(x, z, ry = 0, coul = "#6a3a3a", w = 2.2) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); const m = matC(coul, .9);
  bloc(g, w, .42, .9, m, 0, .21, 0, .08); bloc(g, w, .55, .25, m, 0, .65, -.33, .1); for (const s of [-1, 1]) bloc(g, .22, .62, .9, m, s * (w / 2 - .11), .4, 0, .08);
  for (let i = 0; i < 2; i++) bloc(g, w / 2 - .25, .14, .7, matC(coul, .95), (i - .5) * (w / 2 - .2), .48, .05, .06); return g;
}
export function lampe(x, y, z, coul = 0xffd8a0, pied = true) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  if (pied) { bloc(g, .3, .04, .3, M.noir, 0, y - .9, 0, .01); bloc(g, .04, .9, .04, M.noir, 0, y - .45, 0, .01); }
  const ab = new THREE.Mesh(new THREE.CylinderGeometry(.15, .24, .3, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xf0e0c0, emissive: coul, emissiveIntensity: .9, side: THREE.DoubleSide })); ab.position.y = y; g.add(ab);
  g.ampoule = V(x, y, z); g.abat = ab; return g;
}
export function etagere(x, z, ry = 0, w = 1.8, h = 2.2, livres = true, coul = "#6a4022") {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); const m = matC(coul, .7);
  bloc(g, w, h, .05, m, 0, h / 2, -.2); for (const s of [-1, 1]) bloc(g, .05, h, .4, m, s * w / 2, h / 2, 0);
  const n = Math.round(h / .45);
  for (let i = 0; i <= n; i++) { const y = .05 + i * (h - .1) / n; bloc(g, w, .04, .4, m, 0, y, 0, .01);
    if (livres && i < n) { let xx = -w / 2 + .08; let k = 0; while (xx < w / 2 - .1) { const lw = .05 + hash(i * 31 + k) * .05, lh = .25 + hash(i * 7 + k * 3) * .12; if (hash(k * 13 + i) > .1) bloc(g, lw, lh, .28, matC(["#8a2a2a", "#2a4a8a", "#2a6a3a", "#c8a040", "#5a2a6a", "#d8d0c0", "#3a3a3a"][(k + i * 3) % 7], .8), xx + lw / 2, y + .02 + lh / 2, 0, .005); xx += lw + .005; k++; } } }
  return g;
}
export function tele(x, y, z, ry = 0, w = 1.2) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; scene.add(g);
  bloc(g, w, w * .58, .06, M.noir, 0, 0, 0, .02); const e = new THREE.Mesh(new THREE.PlaneGeometry(w * .95, w * .53), new THREE.MeshBasicMaterial({ color: 0x0a0c12 })); e.position.z = .035; g.add(e); g.ecran = e; return g;
}
export function cadre(x, y, z, ry, w, h, couleurs) {
  const t = tex(toile(128, 96, (g) => { const d = g.createLinearGradient(0, 0, 128, 96); d.addColorStop(0, couleurs[0]); d.addColorStop(1, couleurs[1]); g.fillStyle = d; g.fillRect(0, 0, 128, 96); g.fillStyle = "rgba(255,255,255,.3)"; g.beginPath(); g.arc(90, 30, 14, 0, 7); g.fill(); g.fillStyle = "rgba(0,0,0,.25)"; g.beginPath(); g.moveTo(0, 96); g.lineTo(50, 40); g.lineTo(128, 96); g.fill(); }));
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; scene.add(g); bloc(g, w + .08, h + .08, .04, M.boisF, 0, 0, 0, .01);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t })); p.position.z = .025; g.add(p); return g;
}
export function plante(x, z, k = 1) {
  stat(new THREE.CylinderGeometry(.18 * k, .14 * k, .35 * k, 10), matC("#b05a3a", .8), x, .17 * k, z);
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; stat(BOX(.12 * k, .55 * k, .03), matC("#3a8a3a", .7), x + Math.cos(a) * .08 * k, .55 * k, z + Math.sin(a) * .08 * k, Math.sin(a) * .4, a, Math.cos(a) * .4); }
}
export function porte(x, z, ry = 0, coul = "#6a4a2a", w = .95, h = 2.1, num = null) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
  bloc(g, w + .16, h + .08, .1, matC("#e8e2d8", .6), 0, (h + .08) / 2, -.03, .01);
  const p = pivot(g, -w / 2, 0, .03); bloc(p, w, h, .06, matC(coul, .6), w / 2, h / 2, 0, .02); bloc(p, .06, .06, .1, M.metal, w - .12, h * .48, .05, .02);
  if (num) { const pl = new THREE.Mesh(new THREE.PlaneGeometry(.26, .12), new THREE.MeshStandardMaterial({ map: texPanneau(num, "#d8b048", "#2a1a0a", 256, 120, 80) })); pl.position.set(w / 2, h * .78, .04); p.add(pl); }
  g.battant = p; return g;
}
export function fenetre(x, y, z, ry, w, h, ciel = "nuit") {
  const t = tex(toile(256, 256, (g) => {
    const d = g.createLinearGradient(0, 0, 0, 256);
    if (ciel === "nuit") { d.addColorStop(0, "#050a1e"); d.addColorStop(1, "#1a2a50"); } else if (ciel === "soir") { d.addColorStop(0, "#3a3a7a"); d.addColorStop(1, "#ff9a60"); } else { d.addColorStop(0, "#5a9ae0"); d.addColorStop(1, "#d8ecff"); }
    g.fillStyle = d; g.fillRect(0, 0, 256, 256);
    if (ciel === "nuit") { g.fillStyle = "#fff"; for (let i = 0; i < 40; i++) g.fillRect(hash(i) * 256, hash(i + 5) * 160, 2, 2); g.fillStyle = "#f4f0d8"; g.beginPath(); g.arc(190, 60, 20, 0, 7); g.fill(); }
    g.fillStyle = ciel === "nuit" ? "#0a0e1a" : "#5a7a5a"; for (let i = 0; i < 8; i++) { const hh = 50 + hash(i * 3) * 70; g.fillRect(i * 34, 256 - hh, 30, hh); if (ciel === "nuit") { g.fillStyle = "#ffd890"; for (let j = 0; j < 4; j++) if (hash(i * 9 + j) > .5) g.fillRect(i * 34 + 6 + (j % 2) * 12, 256 - hh + 10 + Math.floor(j / 2) * 18, 6, 8); g.fillStyle = "#0a0e1a"; } }
  }));
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; scene.add(g);
  const vit = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, color: ciel === "nuit" ? 0x8899bb : 0xffffff })); g.add(vit);
  const m = matC("#f0ece4", .6); bloc(g, w + .14, .08, .14, m, 0, -h / 2, .02, .01); bloc(g, w + .14, .08, .08, m, 0, h / 2, .02, .01);
  for (const s of [-1, 0, 1]) bloc(g, .06, h, .08, m, s * w / 2, 0, .02, .01); bloc(g, w, .05, .06, m, 0, 0, .02, .01);
  g.vitre = vit; return g;
}

// ---------- animaux et créatures (dynamiques) ----------
export class Animal {
  constructor(type, o = {}) {
    this.type = type; this.o = o; this.g = dyn(G()); this.c = new THREE.Group(); this.g.add(this.c); const k = o.k || 1; this.c.scale.setScalar(k);
    const coul = matC(o.coul || ({ chien: "#c08a4a", chat: "#e09040", oiseau: "#2ab05a", poupee: "#f4e0d0" })[type] || "#888", .75);
    const clair = matC(o.coul2 || "#f2e8d8", .8), noir = matC("#151515", .5);
    this.pattes = []; this.yeux = [];
    const oeil = (par, x, y, z, r = .05) => { const e = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), noir); e.position.set(x, y, z); par.add(e); const b = new THREE.Mesh(new THREE.SphereGeometry(r * .35, 6, 4), matLum(0xffffff, 1)); b.position.set(x + r * .3, y + r * .35, z + r * .7); par.add(b); this.yeux.push(e); return e; };
    if (type === "chien" || type === "chat") {
      const ch = type === "chat", L = ch ? .55 : .75, H = ch ? .32 : .42;
      bloc(this.c, ch ? .3 : .4, H * .8, L, coul, 0, H + .12, 0, .06);
      for (const [x, z] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const p = pivot(this.c, x * (ch ? .1 : .13), H, z * L * .38); bloc(p, ch ? .09 : .12, H, ch ? .09 : .12, coul, 0, -H / 2, 0, .02); this.pattes.push(p); }
      this.tp = pivot(this.c, 0, H + .3, L / 2); bloc(this.tp, ch ? .32 : .36, ch ? .28 : .32, ch ? .28 : .34, coul, 0, 0, .05, .05);
      if (!ch) { bloc(this.tp, .2, .15, .2, clair, 0, -.06, .25, .04); bloc(this.tp, .08, .06, .05, noir, 0, -.01, .35, .02); for (const s of [-1, 1]) { const o2 = bloc(this.tp, .1, .22, .06, matC(o.oreilles || "#7a4a2a", .8), s * .17, .02, 0, .02); o2.rotation.z = s * .3; } }
      else { bloc(this.tp, .12, .08, .06, clair, 0, -.07, .2, .02); for (const s of [-1, 1]) { const c2 = new THREE.Mesh(new THREE.ConeGeometry(.07, .14, 4), coul); c2.position.set(s * .1, .19, 0); this.tp.add(c2); } }
      oeil(this.tp, -.08, .04, .19, ch ? .045 : .04); oeil(this.tp, .08, .04, .19, ch ? .045 : .04);
      this.queue = pivot(this.c, 0, H + .2, -L / 2); bloc(this.queue, .07, .07, ch ? .45 : .3, coul, 0, 0, ch ? -.22 : -.15, .02);
      if (o.collier) bloc(this.tp, .38, .06, .36, matC(o.collier, .5), 0, -.17, 0, .02);
    } else if (type === "oiseau") {
      bloc(this.c, .22, .24, .3, coul, 0, .25, 0, .08); this.tp = pivot(this.c, 0, .42, .08); bloc(this.tp, .18, .18, .18, coul, 0, 0, 0, .06);
      const bec = new THREE.Mesh(new THREE.ConeGeometry(.04, .12, 4), matC(o.bec || "#f0b020", .5)); bec.rotation.x = Math.PI / 2; bec.position.set(0, -.02, .14); this.tp.add(bec);
      oeil(this.tp, -.07, .03, .07, .03); oeil(this.tp, .07, .03, .07, .03);
      this.ailes = [-1, 1].map(s => { const p = pivot(this.c, s * .11, .32, 0); bloc(p, .04, .2, .26, matC(o.aile || "#1a8ac8", .7), s * .02, -.08, -.02, .02); return p; });
      bloc(this.c, .12, .04, .25, matC(o.aile || "#1a8ac8", .7), 0, .18, -.22, .01); for (const s of [-1, 1]) bloc(this.c, .03, .12, .03, matC("#e0a040", .6), s * .05, .07, 0, .01);
    } else if (type === "poupee") {
      const robe = matC(o.robe || "#d8a0b0", .8), peau = matC("#f6e8e0", .3);
      bloc(this.c, .3, .3, .2, robe, 0, .35, 0, .04); bloc(this.c, .42, .14, .3, robe, 0, .22, 0, .05);
      for (const s of [-1, 1]) { bloc(this.c, .08, .2, .08, peau, s * .2, .38, 0, .03); bloc(this.c, .08, .16, .08, peau, s * .07, .08, .04, .03); }
      this.tp = pivot(this.c, 0, .52, 0); bloc(this.tp, .3, .3, .28, peau, 0, .14, 0, .06);
      const v = new THREE.Mesh(new THREE.PlaneGeometry(.28, .28), new THREE.MeshStandardMaterial({ map: texPoupee(o.expr || "neutre"), transparent: true, polygonOffset: true, polygonOffsetFactor: -2 })); v.position.set(0, .14, .142); this.tp.add(v); this.vis = v;
      const ch = matC(o.cheveux || "#e0b050", .7); bloc(this.tp, .34, .1, .32, ch, 0, .32, 0, .04); bloc(this.tp, .34, .3, .08, ch, 0, .16, -.14, .03); for (const s of [-1, 1]) bloc(this.tp, .08, .32, .2, ch, s * .17, .12, -.03, .03);
      bloc(this.tp, .12, .06, .04, matC("#c83a5a", .6), .1, .36, .1, .01);
    } else if (type === "baleine") {
      bloc(this.c, 3, 2.2, 8, matC("#3a4a6a", .5), 0, 0, 0, .8); bloc(this.c, 2.6, .9, 7, matC("#c8d0d8", .6), 0, -.8, .2, .4);
      this.queue = pivot(this.c, 0, 0, -4); bloc(this.queue, 4, .3, 1.4, matC("#3a4a6a", .5), 0, 0, -1, .1); oeil(this.c, -1.4, .1, 2.5, .15); oeil(this.c, 1.4, .1, 2.5, .15);
    }
  }
  set(e) {
    const o = Object.assign({ x: 0, y: 0, z: 0, ry: 0, marche: null, tete: [0, 0], queue: 0, saut: 0, vol: null, expr: null }, e);
    this.g.visible = true; this.g.position.set(o.x, o.y + o.saut, o.z); this.g.rotation.set(0, o.ry, 0);
    if (o.marche !== null) this.pattes.forEach((p, i) => p.rotation.x = Math.sin(o.marche + (i % 3 ? Math.PI : 0)) * .5); else this.pattes.forEach(p => p.rotation.x = 0);
    if (this.tp) this.tp.rotation.set(o.tete[0], o.tete[1], 0);
    if (this.queue) this.queue.rotation.y = Math.sin(o.queue) * .5;
    if (this.ailes) this.ailes.forEach((a, i) => a.rotation.z = (i ? -1 : 1) * (o.vol !== null ? .2 + Math.sin(o.vol) * .9 : .05));
    if (this.vis && o.expr && o.expr !== this.expr) { this.expr = o.expr; this.vis.material.map = texPoupee(o.expr); }
    return this;
  }
}
const PFACES = new Map();
function texPoupee(e) {
  if (PFACES.has(e)) return PFACES.get(e);
  const t = tex(toile(128, 128, (g) => {
    g.clearRect(0, 0, 128, 128); g.fillStyle = "rgba(255,120,140,.45)"; for (const x of [30, 98]) { g.beginPath(); g.arc(x, 84, 11, 0, 7); g.fill(); }
    for (const x of [42, 86]) { g.fillStyle = "#fff"; g.beginPath(); g.ellipse(x, 60, 14, 16, 0, 0, 7); g.fill(); g.fillStyle = e === "mechant" ? "#000" : "#2a6ab0"; g.beginPath(); g.arc(x, 62, e === "mechant" ? 13 : 9, 0, 7); g.fill(); g.fillStyle = "#000"; g.beginPath(); g.arc(x, 62, 4, 0, 7); g.fill(); }
    g.strokeStyle = "#1a1010"; g.lineWidth = 3; for (const x of [42, 86]) for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x + k * 5, 44); g.lineTo(x + k * 7, 37); g.stroke(); }
    g.fillStyle = "#b02a3a"; g.beginPath();
    if (e === "sourire" || e === "mechant") { g.moveTo(44, 92); g.quadraticCurveTo(64, 116, 84, 92); g.quadraticCurveTo(64, 102, 44, 92); } else { g.ellipse(64, 96, 7, 5, 0, 0, 7); }
    g.fill(); g.strokeStyle = "rgba(0,0,0,.25)"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(20, 20); g.lineTo(34, 40); g.lineTo(30, 52); g.stroke();
  }));
  PFACES.set(e, t); return t;
}

// ---------- silhouettes (ombres aux yeux brillants) ----------
export function ombre(o = {}) {
  const p = new Perso({ face: "garcon", peau: o.peau ?? 0x08080c, haut: o.haut ?? 0x0a0a10, bas: o.haut ?? 0x0a0a10, chaus: 0x050505, type: "manteau", coiffure: o.coiffure || "court", cheveux: 0x050505, cheveux2: 0x050508, taille: o.taille || 1, gants: o.peau ?? 0x08080c });
  p.vis.visible = false;
  const y = new THREE.Group(); p.tp.add(y); for (const x of [-.1, .1]) { const e = new THREE.Mesh(new THREE.PlaneGeometry(.09, .05), matLum(o.yeux ?? 0xd8f0ff, 2.2)); e.position.set(x, .34, .305); y.add(e); }
  p.yeuxOmbre = y; return p;
}

// ---------- inserts : objets tenus ou posés, filmés de près ----------
export function objet(n, o = {}) {
  const g = dyn(G()), k = o.k || 1; g.scale.setScalar(k); g.nom = n;
  const plaque = (w, h, map, d = .01, mat) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat || new THREE.MeshStandardMaterial({ map, roughness: .6 })); p.position.z = d; g.add(p); return p; };
  switch (n) {
    case "telephone": { bloc(g, .17, .34, .02, M.noir, 0, 0, 0, .02); g.ecran = plaque(.155, .31, null, .011, new THREE.MeshBasicMaterial({ map: texEcran(o), toneMapped: false })); break; }
    case "led": case "panneau": { const w = o.w || 1.6, h = o.h || .5; bloc(g, w + .1, h + .1, .08, M.noir, 0, 0, -.04, .02); g.ecran = plaque(w, h, null, .002, new THREE.MeshBasicMaterial({ map: texPanneau(o.txt || "", o.fond || "#080808", o.col || "#ff3b2f", 512, Math.round(512 * h / w), Math.min(140, 512 * h / w * .62)), toneMapped: false })); break; }
    case "lettre": case "contrat": case "enveloppe": case "livre": case "ardoise": {
      const w = .42, h = .56; if (n === "livre") bloc(g, w * 2 + .04, h + .04, .04, matC("#5a2a2a", .7), 0, 0, -.025, .01);
      if (n === "ardoise") bloc(g, w + .06, h + .06, .03, M.bois, 0, 0, -.02, .01);
      g.ecran = plaque(w, h, texPapier(Object.assign({ fond: n === "ardoise" ? "#2a3a32" : n === "enveloppe" ? "#e8d8b0" : "#f4ecd8", coul: n === "ardoise" ? "#f0f0e8" : "#2a2420", main: n !== "contrat" }, o)), .005);
      if (n === "livre") { const p2 = plaque(w, h, texPapier({ txt: o.txt2 || "", main: true }), .005); p2.position.x = w / 2 + .01; g.ecran.position.x = -w / 2 - .01; }
      break; }
    case "photo": { bloc(g, .62, .46, .01, matC("#f4f0e8", .8), 0, 0, -.006, .003); g.ecran = plaque(.56, .38, texPhoto(o), .001); break; }
    case "montre": { const d = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .04, 32), matC("#d8b048", .25, .8)); d.rotation.x = Math.PI / 2; g.add(d);
      const f = new THREE.Mesh(new THREE.CircleGeometry(.1, 32), new THREE.MeshStandardMaterial({ map: tex(toile(128, 128, (x) => { x.fillStyle = "#f4ecd8"; x.fillRect(0, 0, 128, 128); x.fillStyle = "#222"; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; x.fillRect(64 + Math.cos(a) * 50 - 2, 64 + Math.sin(a) * 50 - 2, 4, 4); } })) })); f.position.z = .021; g.add(f);
      g.aig = [pivot(g, 0, 0, .025), pivot(g, 0, 0, .026)]; bloc(g.aig[0], .008, .07, .004, M.noir, 0, .035, 0, .002); bloc(g.aig[1], .006, .09, .004, matC("#a02020", .5), 0, .045, 0, .002);
      const an = new THREE.Mesh(new THREE.TorusGeometry(.03, .008, 6, 16), matC("#d8b048", .25, .8)); an.position.y = .15; g.add(an); break; }
    case "talkie": { bloc(g, .14, .28, .07, matC(o.coul || "#2a2a2e", .5), 0, 0, 0, .02); bloc(g, .02, .14, .02, M.noir, .04, .2, 0, .01);
      for (let i = 0; i < 5; i++) bloc(g, .1, .008, .01, matC("#555", .5), 0, .06 - i * .018, .036, .002); g.voyant = bloc(g, .025, .025, .01, matLum(0xff3020, 2), -.04, .11, .036, .005); break; }
    case "colis": { bloc(g, .5, .38, .4, matC("#c09060", .85), 0, .19, 0, .02); bloc(g, .52, .06, .1, matC("#d8c8a0", .6), 0, .39, 0, .01); break; }
    case "console": { bloc(g, .5, .22, .05, matC(o.coul || "#2a2a3a", .4), 0, 0, 0, .05); g.ecran = plaque(.24, .15, null, .026, new THREE.MeshBasicMaterial({ map: texEcran(Object.assign({ taille: 30 }, o)), toneMapped: false })); break; }
    case "bague": { const a = new THREE.Mesh(new THREE.TorusGeometry(.05, .012, 10, 24), matC("#e8c048", .2, .9)); g.add(a); const d = new THREE.Mesh(new THREE.OctahedronGeometry(.025), new THREE.MeshPhysicalMaterial({ color: 0xd8f0ff, roughness: 0, transmission: .5, emissive: 0x4080ff, emissiveIntensity: .4 })); d.position.y = .06; g.add(d); break; }
    case "badge": case "carte": { bloc(g, .3, .2, .01, matC("#e8e8e8", .5), 0, 0, 0, .01); g.ecran = plaque(.28, .18, texPapier(Object.assign({ fond: "#dfe8f4", taille: 60 }, o)), .006); break; }
    case "boussole": { const d = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .04, 32), matC("#b88a3a", .3, .7)); d.rotation.x = Math.PI / 2; g.add(d); const f = new THREE.Mesh(new THREE.CircleGeometry(.085, 32), matC("#f4ecd8", .6)); f.position.z = .021; g.add(f); g.aig = [pivot(g, 0, 0, .025)]; bloc(g.aig[0], .012, .14, .004, matC("#c82a2a", .5), 0, 0, 0, .002); break; }
    case "gourde": { const b = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .26, 16), matC(o.coul || "#3a7a5a", .4, .3)); g.add(b); bloc(g, .05, .05, .05, M.noir, 0, .15, 0, .01); break; }
    case "ballon": { const b = new THREE.Mesh(new THREE.SphereGeometry(.12, 20, 14), matC(o.coul || "#f4f4f4", .5)); g.add(b); break; }
    case "lampeTorche": { const b = new THREE.Mesh(new THREE.CylinderGeometry(.03, .04, .22, 12), M.noir); b.rotation.x = Math.PI / 2; g.add(b); bloc(g, .07, .07, .02, matLum(0xfff2c0, 2), 0, 0, .12, .01); break; }
    case "bocal": { const b = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .22, 20), new THREE.MeshPhysicalMaterial({ color: 0xe0f0ff, transparent: true, opacity: .35, roughness: .05 })); g.add(b); const l = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), matLum(o.lueur || 0x8ad8ff, 2)); g.add(l); g.lumi = l; bloc(g, .21, .03, .21, M.metal, 0, .12, 0, .01); break; }
    case "plante": { stat; const p = new THREE.Mesh(new THREE.CylinderGeometry(.08, .06, .12, 12), matC("#b05a3a", .8)); g.add(p); for (let i = 0; i < 5; i++) { const f = bloc(g, .05, .14, .01, matC("#3a9a3a", .6), Math.cos(i) * .03, .12, Math.sin(i) * .03, .005); f.rotation.set(Math.sin(i) * .5, i, Math.cos(i) * .5); } break; }
    case "cloche": { const c = new THREE.Mesh(new THREE.CylinderGeometry(.04, .12, .16, 16, 1, true), matC("#d8b048", .25, .8)); c.material.side = THREE.DoubleSide; g.add(c); break; }
    case "bebe": { bloc(g, .3, .22, .5, matC(o.coul || "#f4d8e8", .9), 0, 0, 0, .1); bloc(g, .2, .2, .2, matC("#f2c8a0", .6), 0, .04, .28, .06); break; }
    case "lanterne": { bloc(g, .16, .22, .16, matLum(0xffb050, 2.2), 0, 0, 0, .02); bloc(g, .2, .03, .2, M.noir, 0, .13, 0, .01); break; }
    case "planMaison": { g.ecran = plaque(.56, .42, texPlan(o), .005); bloc(g, .6, .46, .01, matC("#e8e0c8", .9), 0, 0, -.004, .002); break; }
    default: bloc(g, .2, .2, .2, matC("#888", .5), 0, 0, 0, .02);
  }
  return g;
}
function texPlan(o) {
  // plan de la maison ; avec o.visage, les pièces dessinent un visage
  return tex(toile(512, 384, (g, w, h) => {
    g.fillStyle = "#1a3a6a"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(255,255,255,.12)"; g.lineWidth = 1; for (let x = 0; x < w; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.strokeStyle = "#e8f0ff"; g.lineWidth = 4; const n = o.pieces || 3;
    const R = [[200, 150, 110, 80], [312, 150, 80, 80], [200, 232, 192, 50], [120, 150, 78, 80], [130, 70, 90, 70], [292, 70, 90, 70], [180, 290, 152, 50], [400, 150, 60, 80], [60, 150, 58, 80]];
    if (o.visage) { g.strokeStyle = "#ffd0c0"; g.beginPath(); g.ellipse(256, 190, 200, 170, 0, 0, 7); g.stroke(); g.strokeStyle = "#e8f0ff";
      for (const [x, y] of [[170, 140], [342, 140]]) { g.strokeRect(x - 45, y - 30, 90, 60); g.fillStyle = "rgba(255,255,255,.2)"; g.fillRect(x - 15, y - 15, 30, 30); }
      g.strokeRect(236, 170, 40, 70); g.strokeStyle = "#ff6a5a"; g.lineWidth = 6; g.strokeRect(176, 270, 160, 46); texte(g, "7", 256, 293, 34, "#ff6a5a"); }
    else for (let i = 0; i < Math.min(n, R.length); i++) { const [x, y, ww, hh] = R[i]; g.strokeRect(x - ww / 2, y - hh / 2, ww, hh); texte(g, String(i + 1), x, y, 26, "#e8f0ff", "center", 700, "system-ui"); }
    if (o.titre) texte(g, o.titre, w / 2, 26, 26, "#e8f0ff", "center", 700, "system-ui");
  }));
}
function texPhoto(o) {
  // photo de classe ou de famille : rangées de petits personnages
  return tex(toile(512, 348, (g, w, h) => {
    g.fillStyle = o.sepia ? "#b8a078" : "#8ab0d0"; g.fillRect(0, 0, w, h); g.fillStyle = o.sepia ? "#8a7050" : "#c8b890"; g.fillRect(0, h * .55, w, h * .45);
    const rangs = o.rangs || [9, 9, 8]; const flou = o.intrus;
    rangs.forEach((n, r) => { for (let i = 0; i < n; i++) {
      const x = (i + .5 + (r % 2) * .3) * w / (n + .3), y = 80 + r * 80, s = 1 + r * .08;
      g.fillStyle = ["#d83a3a", "#3a8ad8", "#3aa85a", "#e0a020", "#8a4ac8", "#e8e8e8"][(i + r * 3) % 6]; g.fillRect(x - 16 * s, y + 18 * s, 32 * s, 40 * s);
      g.fillStyle = ["#f2c8a0", "#d8a070", "#8a5a3a", "#f6d2b0"][(i * 7 + r) % 4]; g.fillRect(x - 13 * s, y - 10 * s, 26 * s, 26 * s);
      g.fillStyle = ["#2a1a12", "#5a3a1a", "#d8b060", "#111"][(i * 5 + r) % 4]; g.fillRect(x - 14 * s, y - 14 * s, 28 * s, 8 * s);
      g.fillStyle = "#111"; g.fillRect(x - 7 * s, y, 3, 4); g.fillRect(x + 4 * s, y, 3, 4);
    } });
    if (flou) { const [ix, iy, net] = flou; const x = ix * w, y = iy * h, s = 1 + iy * .4; g.save(); if (!net) g.filter = "blur(4px)";
      g.fillStyle = "#e8e8f0"; g.fillRect(x - 17 * s, y + 18 * s, 34 * s, 44 * s); g.fillStyle = "#e8e4e0"; g.fillRect(x - 13 * s, y - 10 * s, 26 * s, 26 * s);
      g.fillStyle = "#111"; g.fillRect(x - 16 * s, y - 16 * s, 32 * s, 12 * s); g.fillRect(x - 16 * s, y - 16 * s, 6 * s, 50 * s); g.fillRect(x + 10 * s, y - 16 * s, 6 * s, 50 * s);
      if (net) { g.fillStyle = "#000"; g.fillRect(x - 8 * s, y - 1, 5 * s, 6 * s); g.fillRect(x + 3 * s, y - 1, 5 * s, 6 * s); } g.restore(); }
    if (o.sepia) { g.fillStyle = "rgba(90,60,20,.25)"; g.fillRect(0, 0, w, h); }
    if (o.legende) texte(g, o.legende, w / 2, h - 18, 22, "#fff", "center", 700, "system-ui");
  }));
}
export function majTexture(o, map) { if (o.ecran) { o.ecran.material.map = map; o.ecran.material.needsUpdate = true; } }
export { texPhoto };
