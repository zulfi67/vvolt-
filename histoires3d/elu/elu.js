// « L'élu » — court métrage 3D vertical (Three.js), rendu image par image par HyperFrames.
// Village en blocs, personnages cubiques, pouvoirs en particules, monstre géant.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { Line2 } from "three/addons/lines/Line2.js";
import { LineMaterial } from "three/addons/lines/LineMaterial.js";
import { LineGeometry } from "three/addons/lines/LineGeometry.js";

const W = 1080, H = 1920;
const NARR = window.NARR, PLANS = window.PLANS, DUREE = window.DUREE;
const PL = Object.fromEntries(PLANS.map(p => [p.scene, p]));

// ---------- outils ----------
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const lisse = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const expoOut = t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
const doux = t => .5 - .5 * Math.cos(Math.PI * clamp(t));
const hash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const R = rng(42);
const choix = a => a[Math.floor(R() * a.length)];
function motT(debut, scene, defaut) {      // instant où un mot de la narration commence, dans une scène
  const p = PL[scene];
  for (const n of NARR) for (const m of n.mots) if (m[1] >= p.a - .01 && m[1] < p.b && m[0].toLowerCase().startsWith(debut.toLowerCase())) return m[1];
  return p.a + (defaut ?? .5) * (p.b - p.a);
}

// ---------- rendu ----------
const canvas = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, W / H, .1, 500);

// ---------- textures dessinées ----------
function toile(w, h, f) { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); return c; }
function tex(c, rep) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; }
const hex = n => "#" + n.toString(16).padStart(6, "0");
function nuance(col, k) { const c = new THREE.Color(col); c.offsetHSL(0, 0, k); return "#" + c.getHexString(); }

const texPoint = new THREE.CanvasTexture(toile(64, 64, (g) => {
  const d = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  d.addColorStop(0, "rgba(255,255,255,1)"); d.addColorStop(.35, "rgba(255,255,255,.75)"); d.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = d; g.fillRect(0, 0, 64, 64);
}));

const texPaves = tex(toile(1024, 1024, (g, w, h) => {
  g.fillStyle = "#4e4458"; g.fillRect(0, 0, w, h);
  const r = rng(3); let y = 0;
  while (y < h) {
    const rh = 90 + r() * 60; let x = -r() * 120;
    while (x < w) {
      const rw = 110 + r() * 110, v = r();
      g.fillStyle = `hsl(${280 + r() * 30},${10 + r() * 10}%,${46 + v * 16}%)`;
      g.beginPath(); g.roundRect(x + 5, y + 5, rw - 10, rh - 10, 14); g.fill();
      g.fillStyle = "rgba(255,255,255,.08)"; g.beginPath(); g.roundRect(x + 10, y + 8, rw - 22, 10, 5); g.fill();
      x += rw;
    }
    y += rh;
  }
}), [4, 40]);

function texTuiles() {
  return tex(toile(256, 256, (g, w, h) => {
    g.fillStyle = "#262a44"; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 32) { g.fillStyle = "#353b5e"; g.fillRect(x + 4, 0, 18, h); g.fillStyle = "#1b1e33"; g.fillRect(x + 24, 0, 6, h); }
    for (let y = 0; y < h; y += 64) { g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, y, w, 6); }
  }), [3, 3]);
}
const matTuiles = new THREE.MeshStandardMaterial({ map: texTuiles(), roughness: .6, metalness: .1 });
const matBois = new THREE.MeshStandardMaterial({ color: 0x8a4e2a, roughness: .7 });
const matBoisFonce = new THREE.MeshStandardMaterial({ color: 0x4a2a1a, roughness: .75 });
const matPierre = new THREE.MeshStandardMaterial({ color: 0x8c8496, roughness: .9 });
const cacheMat = new Map();
function matC(col, rough = .75) { const k = col + ":" + rough; if (!cacheMat.has(k)) cacheMat.set(k, new THREE.MeshStandardMaterial({ color: col, roughness: rough })); return cacheMat.get(k); }

// façade du rez-de-chaussée : boiseries, portes en papier lumineux, rideau, enseigne
function facadeRdc(coul, rideau, w) {
  const cw = 512, ch = Math.round(512 * 3.4 / w);
  const dess = (g, lum) => {
    g.fillStyle = lum ? "#000" : coul; g.fillRect(0, 0, cw, ch);
    if (!lum) { g.fillStyle = "rgba(0,0,0,.12)"; for (let i = 0; i < 40; i++) g.fillRect(R() * cw, R() * ch * .9, 30 + R() * 50, 2); }
    const bois = lum ? "#000" : "#3e2416";
    g.fillStyle = lum ? "#000" : "#5d5868"; g.fillRect(0, ch - 26, cw, 26);
    g.fillStyle = bois; g.fillRect(0, 0, 22, ch); g.fillRect(cw - 22, 0, 22, ch); g.fillRect(0, 0, cw, 18);
    const dx = cw * .27, dw = cw * .46, dy = ch * .3;
    // portes coulissantes
    g.fillStyle = lum ? "#ffb35a" : "#ffe6b0"; g.fillRect(dx, dy, dw, ch - dy - 26);
    g.fillStyle = bois; g.lineWidth = 6; g.strokeStyle = bois;
    for (let i = 0; i <= 4; i++) g.fillRect(dx + i * dw / 4 - 3, dy, 6, ch - dy - 26);
    for (let j = 0; j <= 5; j++) g.fillRect(dx, dy + j * (ch - dy - 26) / 5 - 2, dw, 4);
    g.lineWidth = 12; g.strokeRect(dx, dy, dw, ch - dy - 26);
    // fenêtres latérales
    for (const fx of [40, cw - 40 - cw * .17]) {
      const fw = cw * .17, fy = ch * .36, fh = ch * .33;
      g.fillStyle = lum ? "#ff9e40" : "#ffdca0"; g.fillRect(fx, fy, fw, fh);
      g.fillStyle = bois; for (let i = 0; i <= 3; i++) g.fillRect(fx + i * fw / 3 - 2, fy, 4, fh); for (let j = 0; j <= 3; j++) g.fillRect(fx, fy + j * fh / 3 - 2, fw, 4);
      g.lineWidth = 8; g.strokeRect(fx, fy, fw, fh);
    }
    // rideau (noren)
    if (!lum) {
      g.fillStyle = rideau; for (let i = 0; i < 3; i++) g.fillRect(dx + i * dw / 3 + 3, dy - 4, dw / 3 - 6, ch * .17);
      g.fillStyle = "rgba(255,255,255,.85)"; g.beginPath(); g.arc(dx + dw / 2, dy + ch * .07, ch * .045, 0, 7); g.fill();
      g.fillStyle = rideau; g.beginPath(); g.arc(dx + dw / 2, dy + ch * .07, ch * .022, 0, 7); g.fill();
    }
  };
  const map = tex(toile(cw, ch, g => dess(g, false))), em = tex(toile(cw, ch, g => dess(g, true)));
  return new THREE.MeshStandardMaterial({ map, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: .75, roughness: .8 });
}
function facadeEtage(coul, w) {
  const cw = 512, ch = Math.round(512 * 2.8 / w);
  const dess = (g, lum) => {
    g.fillStyle = lum ? "#000" : coul; g.fillRect(0, 0, cw, ch);
    const bois = lum ? "#000" : "#3e2416";
    g.fillStyle = bois; g.fillRect(0, 0, 20, ch); g.fillRect(cw - 20, 0, 20, ch); g.fillRect(0, ch - 16, cw, 16);
    const n = 3, m = 34, fw = (cw - 2 * m - (n - 1) * 26) / n;
    for (let i = 0; i < n; i++) {
      const fx = m + i * (fw + 26), fy = ch * .2, fh = ch * .58, allume = hash(fx + cw * coul.length) > .35;
      g.fillStyle = lum ? (allume ? "#ffa040" : "#000") : (allume ? "#ffdca0" : "#c9b48a"); g.fillRect(fx, fy, fw, fh);
      g.fillStyle = bois; for (let k = 0; k <= 4; k++) g.fillRect(fx + k * fw / 4 - 2, fy, 4, fh); for (let j = 0; j <= 4; j++) g.fillRect(fx, fy + j * fh / 4 - 2, fw, 4);
      g.strokeStyle = bois; g.lineWidth = 9; g.strokeRect(fx, fy, fw, fh);
    }
  };
  const map = tex(toile(cw, ch, g => dess(g, false))), em = tex(toile(cw, ch, g => dess(g, true)));
  return new THREE.MeshStandardMaterial({ map, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: .7, roughness: .8 });
}
const matRampe = new THREE.MeshStandardMaterial({
  map: tex(toile(512, 96, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.fillStyle = "#7a4424";
    g.fillRect(0, 0, w, 14); g.fillRect(0, h - 12, w, 12);
    for (let x = 6; x < w; x += 22) g.fillRect(x, 0, 9, h);
  }), [2, 1]), transparent: true, alphaTest: .5, side: THREE.DoubleSide, roughness: .7,
});
function texEnseigne(txt, fond = "#2a1610", enc = "#f3c25a") {
  return tex(toile(512, 160, (g, w, h) => {
    g.fillStyle = fond; g.beginPath(); g.roundRect(0, 0, w, h, 18); g.fill();
    g.strokeStyle = enc; g.lineWidth = 8; g.beginPath(); g.roundRect(10, 10, w - 20, h - 20, 12); g.stroke();
    g.fillStyle = "#fff4dc"; g.font = "900 96px Lilita, 'Arial Black', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(txt, w / 2, h / 2 + 6);
  }));
}

// ---------- géométrie statique fusionnée (moins d'appels de dessin) ----------
const STAT = new Map();
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
function stat(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _m.compose(V(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), V(sx, sy, sz));
  let g = geo.index ? geo.toNonIndexed() : geo.clone(); g.applyMatrix4(_m);
  for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(k)) g.deleteAttribute(k);
  g.clearGroups();
  if (!STAT.has(mat)) STAT.set(mat, []); STAT.get(mat).push(g);
}
function figeStatique() {
  for (const [m, gs] of STAT) {
    const mesh = new THREE.Mesh(mergeGeometries(gs), m); mesh.castShadow = mesh.receiveShadow = true; scene.add(mesh);
  }
}
const BOX = (w, h, d) => new THREE.BoxGeometry(w, h, d);

// ---------- ciel, brouillard, lumières ----------
const ciel = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 24), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uR: { value: 0 } },
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position = p.xyww; }`,
  fragmentShader: `uniform float uR; varying vec3 vP;
    vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
    void main(){
      float h = vP.y;
      vec3 haut = mix(vec3(.20,.12,.44), vec3(.36,.07,.14), uR);
      vec3 mil  = mix(vec3(.66,.36,.74), vec3(.70,.14,.14), uR);
      vec3 hor  = mix(vec3(1.0,.66,.56), vec3(1.0,.32,.14), uR);
      vec3 c = h > .16 ? mix(mil, haut, smoothstep(.16,.8,h)) : mix(hor, mil, smoothstep(-.04,.16,h));
      float s = max(0., dot(vP, normalize(vec3(0.,.07,-1.))));
      c += mix(vec3(1.,.62,.42), vec3(1.,.28,.08), uR) * (pow(s,60.)*1.2 + pow(s,8.)*.35);
      gl_FragColor = vec4(lin(c), 1.);
    }`,
}));
scene.add(ciel);
scene.fog = new THREE.Fog(0xa86aa0, 30, 150);
scene.background = null;
const hemi = new THREE.HemisphereLight(0xc9b0ff, 0x6a3a50, 1.35); scene.add(hemi);
const cle = new THREE.DirectionalLight(0xffd6c0, 2.3); cle.castShadow = true;
cle.shadow.mapSize.set(2048, 2048); Object.assign(cle.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 80 });
cle.shadow.bias = -.0004; cle.shadow.normalBias = .03; cle.shadow.radius = 3;
scene.add(cle, cle.target);
const contre = new THREE.DirectionalLight(0xff8a70, 1.6); contre.position.set(0, 10, -60); scene.add(contre);
const lumOr = new THREE.PointLight(0xffc040, 0, 14, 1.6); scene.add(lumOr);
const lumFeu = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xff7a20, 0, 10, 1.8); scene.add(l); return l; });
const lumEclair = new THREE.PointLight(0x9fd0ff, 0, 30, 1.2); scene.add(lumEclair);

// ---------- village ----------
const sol = new THREE.Mesh(new THREE.PlaneGeometry(40, 260), new THREE.MeshStandardMaterial({ map: texPaves, roughness: .82, metalness: .05 }));
sol.rotation.x = -Math.PI / 2; sol.position.z = -60; sol.receiveShadow = true; scene.add(sol);
texPaves.repeat.set(10, 65);

const LANT_R = [], LANT_C = [];       // lanternes rouges / crème : [x, y, z, échelle, phase]
const COULEURS = ["#c8302a", "#2d4fa8", "#d9822b", "#2a8a7a", "#c8302a", "#2d4fa8", "#7a3aa0", "#c0402a"];
const RIDEAUX = ["#1d2f6e", "#8a1a1a", "#f2f2f2", "#1a1a1a", "#2a6a3a"];
const ENSEIGNES = { "-1:-2": "KAÏ", "1:-8": "HANA", "-1:-14": "RIKU", "1:-20": "PAIN", "-1:-26": "THÉ", "1:2": "RAMEN" };
const statFace = [];
function maison(s, zc, w, coul, nom) {
  const rot = s < 0 ? Math.PI / 2 : -Math.PI / 2;
  stat(BOX(4, 3.4, w), matC(coul, .85), s * 7, 1.7, zc);
  const f1 = new THREE.Mesh(new THREE.PlaneGeometry(w, 3.4), facadeRdc(coul, choix(RIDEAUX), w));
  f1.position.set(s * 4.98, 1.7, zc); f1.rotation.y = rot; f1.receiveShadow = true; scene.add(f1);
  stat(BOX(1.3, .2, w + .2), matBois, s * 4.45, 3.45, zc);                    // balcon
  const r = new THREE.Mesh(new THREE.PlaneGeometry(w + .2, .78), matRampe); r.position.set(s * 3.85, 3.94, zc); r.rotation.y = rot; scene.add(r);
  stat(BOX(.12, .1, w + .24), matBoisFonce, s * 3.85, 4.35, zc);
  const c2 = nuance(coul, -.04);
  stat(BOX(3.6, 2.8, w - .2), matC(c2, .85), s * 7, 4.95, zc);               // étage
  const f2 = new THREE.Mesh(new THREE.PlaneGeometry(w - .2, 2.8), facadeEtage(c2, w));
  f2.position.set(s * 5.18, 4.95, zc); f2.rotation.y = rot; f2.receiveShadow = true; scene.add(f2);
  // toit
  stat(BOX(5.6, .22, w + .7), matTuiles, s * 6.9, 6.42, zc);
  stat(BOX(3.3, .3, w + .7), matTuiles, s * 5.75, 6.95, zc, 0, 0, s * .45);
  stat(BOX(3.3, .3, w + .7), matTuiles, s * 8.75, 6.95, zc, 0, 0, -s * .45);
  stat(BOX(.36, .36, w + .9), matBoisFonce, s * 7.25, 7.68, zc);
  for (const e of [-1, 1]) stat(BOX(.7, .16, .34), matTuiles, s * 4.2, 6.5, zc + e * (w / 2 + .25), 0, 0, -s * .55);
  // poutres
  stat(BOX(.14, 3.4, .14), matBoisFonce, s * 4.92, 1.7, zc - w / 2 + .07); stat(BOX(.14, 3.4, .14), matBoisFonce, s * 4.92, 1.7, zc + w / 2 - .07);
  stat(BOX(1.6, .16, 1.0), matPierre, s * 4.6, .08, zc);                     // marche
  LANT_R.push([s * 4.55, 2.85, zc - w * .3, .9, R() * 6], [s * 4.55, 2.85, zc + w * .3, .9, R() * 6]);
  if (nom) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .47), new THREE.MeshStandardMaterial({ map: texEnseigne(nom), side: THREE.DoubleSide, roughness: .6, emissive: 0x332010, emissiveIntensity: .3 }));
    p.position.set(s * 4.2, 3.0, zc + w / 2 - .25); scene.add(p);
    stat(BOX(1.2, .05, .05), matBoisFonce, s * 4.4, 3.27, zc + w / 2 - .25);
  }
}
for (const s of [-1, 1]) {
  let z = 16 + (s > 0 ? 2.5 : 0), k = 0;
  while (z > -37) {
    const w = 4.6 + R() * 1.4, zc = z - w / 2;
    let nom = null; for (const key in ENSEIGNES) { const [ss, zz] = key.split(":").map(Number); if (ss === s && Math.abs(zc - zz) < w / 2 + .3) nom = ENSEIGNES[key]; }
    maison(s, zc, w, COULEURS[(k * 3 + (s > 0 ? 1 : 0)) % COULEURS.length], nom);
    z -= w + .5; k++;
  }
}
// guirlandes de lanternes au-dessus de la rue
const fils = [];
for (let z = 12; z > -36; z -= 4.2) {
  const z2 = z - 1.2 + R() * .6, pts = [];
  for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push(V(lerp(-4.9, 4.9, u), 5.9 - Math.sin(Math.PI * u) * .9, lerp(z, z2, u))); }
  fils.push(pts);
  for (let i = 1; i < 6; i++) { const u = i / 6, p = V(lerp(-4.9, 4.9, u), 5.9 - Math.sin(Math.PI * u) * .9 - .38, lerp(z, z2, u)); (i % 2 ? LANT_R : LANT_C).push([p.x, p.y, p.z, .8 + R() * .3, R() * 6]); }
}
{
  const geo = []; for (const pts of fils) for (let i = 0; i < pts.length - 1; i++) geo.push(pts[i].x, pts[i].y, pts[i].z, pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(geo, 3));
  scene.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x1a1018 })));
}
const geoLant = new THREE.CylinderGeometry(.22, .22, .44, 14, 1); geoLant.scale(1, 1, 1);
const sphLant = new THREE.SphereGeometry(.26, 16, 10); sphLant.scale(1, .95, 1);
function lanternes(liste, coul, em) {
  const m = new THREE.InstancedMesh(sphLant, new THREE.MeshStandardMaterial({ color: coul, emissive: em, emissiveIntensity: 1.1, roughness: .5 }), liste.length);
  const c = new THREE.InstancedMesh(new THREE.CylinderGeometry(.13, .13, .62, 10), matBoisFonce, liste.length);
  scene.add(m, c); return { m, c, liste };
}
const LR = lanternes(LANT_R, 0xd8262a, 0xff3a1c), LC = lanternes(LANT_C, 0xf6e6c4, 0xffc070);
const _o = new THREE.Object3D();
function majLanternes(t, scint) {
  for (const L of [LR, LC]) {
    L.liste.forEach(([x, y, z, s, ph], i) => {
      _o.position.set(x, y, z); _o.rotation.set(Math.sin(t * 1.3 + ph) * .06, 0, Math.sin(t * 1.1 + ph) * .08); _o.scale.setScalar(s); _o.updateMatrix();
      L.m.setMatrixAt(i, _o.matrix); _o.scale.set(s, s * .82, s); _o.updateMatrix(); L.c.setMatrixAt(i, _o.matrix);
    });
    L.m.instanceMatrix.needsUpdate = L.c.instanceMatrix.needsUpdate = true;
    L.m.material.emissiveIntensity = 1.1 * scint;
  }
}
// torii (la grande porte) — objets séparés pour pouvoir la briser
const torii = new THREE.Group(); scene.add(torii); torii.position.z = -40;
const rougeT = new THREE.MeshStandardMaterial({ color: 0xc8221e, roughness: .55 }), noirT = new THREE.MeshStandardMaterial({ color: 0x1a1214, roughness: .6 });
function piece(g, m, x, y, z, par = torii) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; par.add(o); return o; }
const piliers = [-3.6, 3.6].map(x => {
  const p = new THREE.Group(); p.position.set(x, 0, 0); torii.add(p);
  piece(new THREE.CylinderGeometry(.36, .42, 7.4, 20), rougeT, 0, 3.7, 0, p); piece(new THREE.CylinderGeometry(.5, .5, .6, 20), noirT, 0, .3, 0, p); return p;
});
const nuki = piece(new RoundedBoxGeometry(9.4, .42, .42, 2, .05), rougeT, 0, 5.9, 0);
const kasagi = new THREE.Group(); kasagi.position.set(0, 7.0, 0); torii.add(kasagi);
piece(new RoundedBoxGeometry(10.6, .4, .62, 2, .06), rougeT, 0, 0, 0, kasagi);
piece(new RoundedBoxGeometry(11.6, .42, .8, 2, .08), noirT, 0, .4, 0, kasagi);
for (const e of [-1, 1]) piece(new RoundedBoxGeometry(1.6, .42, .8, 2, .08), noirT, e * 6.2, .62, 0, kasagi).rotation.z = e * .28;
piece(new RoundedBoxGeometry(.9, 1.1, .16, 2, .04), noirT, 0, -.7, .1, kasagi);
// au-delà : escalier, pagode, cerisiers, montagnes
for (let i = 0; i < 10; i++) stat(BOX(10, .3, 1.2), matPierre, 0, .15 + i * .3, -43 - i * 1.2);
stat(BOX(14, 3, 20), matPierre, 0, 1.5, -64);
{
  const pag = new THREE.Group(); pag.position.set(0, 3, -72); scene.add(pag);
  for (let i = 0; i < 5; i++) {
    const s = 1 - i * .16, y = i * 3.2;
    piece(BOX(7 * s, 2.6, 7 * s), matC("#8a2a24", .8), 0, y + 1.3, 0, pag);
    piece(new THREE.ConeGeometry(7.2 * s, 1.6, 4, 1), matTuiles, 0, y + 3.0, 0, pag).rotation.y = Math.PI / 4;
    const f = piece(new THREE.PlaneGeometry(5 * s, 1.2), new THREE.MeshBasicMaterial({ color: 0xffb860 }), 0, y + 1.4, 3.5 * s + .01, pag);
  }
  piece(new THREE.CylinderGeometry(.08, .12, 4, 8), matC("#c8a050", .4), 0, 18.4, 0, pag);
}
function arbre(x, z, s) {
  stat(new THREE.CylinderGeometry(.18 * s, .28 * s, 2.6 * s, 7), matC("#4a2a24", .9), x, 1.3 * s, z);
  for (let i = 0; i < 6; i++) stat(new THREE.IcosahedronGeometry((.9 + R() * .6) * s, 0), matC(i % 2 ? "#ff9ec8" : "#f7b6d6", .8), x + (R() - .5) * 2 * s, (2.8 + R() * 1.4) * s, z + (R() - .5) * 2 * s);
}
for (const [x, z, s] of [[-7.5, -41, 1.3], [7.8, -42, 1.4], [-9, -47, 1.6], [9.5, -49, 1.5], [-6.5, -52, 1.2], [6, -55, 1.3], [-11, -38, 1.2], [11, -37, 1.1]]) arbre(x, z, s);
for (let i = 0; i < 9; i++) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(30 + R() * 30, 40 + R() * 40, 5), new THREE.MeshStandardMaterial({ color: 0x5a3a78, roughness: 1, flatShading: true }));
  m.position.set(-150 + i * 38, 10, -170 - R() * 40); scene.add(m);
}
figeStatique();
// pétales qui tombent (élément vivant)
const NPET = 260, petales = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: 0xffb0d8, size: .09, map: texPoint, transparent: true, depthWrite: false }));
petales.geometry.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(NPET * 3), 3)); scene.add(petales);
function majPetales(t) {
  const a = petales.geometry.attributes.position.array;
  for (let i = 0; i < NPET; i++) {
    const y0 = hash(i * 3.1) * 12, sp = .5 + hash(i * 7.7) * .5;
    a[i * 3] = (hash(i) - .5) * 14 + Math.sin(t * .8 + i) * .5;
    a[i * 3 + 1] = ((y0 - t * sp) % 12 + 12) % 12;
    a[i * 3 + 2] = 10 - hash(i * 1.7) * 55 + Math.cos(t * .6 + i) * .4;
  }
  petales.geometry.attributes.position.needsUpdate = true;
}

// ---------- personnages en blocs ----------
const FACES = new Map();
function texVisage(type, e) {
  const k = type + "|" + e; if (FACES.has(k)) return FACES.get(k);
  const c = toile(256, 256, (g) => {
    g.clearRect(0, 0, 256, 256); g.lineCap = "round"; g.lineJoin = "round";
    const N = "#1b1414", ex = [84, 172], ey = 118;
    const sourcils = (a, h = 0) => { g.strokeStyle = N; g.lineWidth = 9; for (const [i, x] of ex.entries()) { const s = i ? -1 : 1; g.beginPath(); g.moveTo(x - 20, 82 - h - s * a * 10); g.lineTo(x + 20, 82 - h + s * a * 10); g.stroke(); } };
    const yeux = (rx = 13, ry = 21) => { for (const x of ex) { g.fillStyle = N; g.beginPath(); g.ellipse(x, ey, rx, ry, 0, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(x + rx * .3, ey - ry * .4, rx * .38, 0, 7); g.fill(); } };
    const joues = () => { g.fillStyle = "rgba(255,110,120,.35)"; for (const x of [56, 200]) { g.beginPath(); g.ellipse(x, 160, 18, 10, 0, 0, 7); g.fill(); } };
    const bouche = (f) => { g.strokeStyle = N; g.fillStyle = "#5a1414"; g.lineWidth = 8; f(); };
    if (type === "fille") { g.strokeStyle = N; g.lineWidth = 5; for (const x of ex) { g.beginPath(); g.moveTo(x + 10, ey - 18); g.lineTo(x + 20, ey - 26); g.stroke(); } joues(); }
    if (type === "vieux") { g.fillStyle = "#e8e8e8"; g.beginPath(); g.ellipse(100, 168, 30, 14, -.2, 0, 7); g.ellipse(156, 168, 30, 14, .2, 0, 7); g.fill(); }
    switch (e) {
      case "joie": sourcils(0, 4); yeux(); bouche(() => { g.beginPath(); g.moveTo(92, 160); g.quadraticCurveTo(128, 214, 164, 160); g.closePath(); g.fill(); g.stroke(); }); break;
      case "rire":
        sourcils(-.2, 6); g.strokeStyle = N; g.lineWidth = 10; for (const x of ex) { g.beginPath(); g.moveTo(x - 16, ey + 6); g.lineTo(x, ey - 10); g.lineTo(x + 16, ey + 6); g.stroke(); }
        bouche(() => { g.beginPath(); g.moveTo(84, 154); g.quadraticCurveTo(128, 236, 172, 154); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#ff7a8a"; g.beginPath(); g.ellipse(128, 192, 20, 10, 0, 0, 7); g.fill(); }); break;
      case "triste": sourcils(-.7, 2); yeux(12, 18); bouche(() => { g.beginPath(); g.moveTo(104, 180); g.quadraticCurveTo(128, 160, 152, 180); g.stroke(); }); break;
      case "peur":
        sourcils(-.6, 10); for (const x of ex) { g.fillStyle = "#fff"; g.strokeStyle = N; g.lineWidth = 5; g.beginPath(); g.arc(x, ey, 22, 0, 7); g.fill(); g.stroke(); g.fillStyle = N; g.beginPath(); g.arc(x, ey + 2, 8, 0, 7); g.fill(); }
        bouche(() => { g.beginPath(); g.ellipse(128, 182, 16, 22, 0, 0, 7); g.fill(); g.stroke(); }); break;
      case "effort":
        sourcils(.8, 0); g.strokeStyle = N; g.lineWidth = 10; for (const [i, x] of ex.entries()) { const s = i ? -1 : 1; g.beginPath(); g.moveTo(x - 14 * s, ey - 12); g.lineTo(x + 12 * s, ey); g.lineTo(x - 14 * s, ey + 12); g.stroke(); }
        bouche(() => { g.fillStyle = "#fff"; g.beginPath(); g.roundRect(94, 162, 68, 30, 8); g.fill(); g.stroke(); g.lineWidth = 4; for (let x = 108; x < 160; x += 14) { g.beginPath(); g.moveTo(x, 162); g.lineTo(x, 192); g.stroke(); } g.beginPath(); g.moveTo(94, 177); g.lineTo(162, 177); g.stroke(); });
        g.fillStyle = "#8fd0ff"; g.beginPath(); g.moveTo(214, 60); g.quadraticCurveTo(228, 86, 214, 92); g.quadraticCurveTo(200, 86, 214, 60); g.fill(); break;
      case "colere": case "determine":
        sourcils(.9, 0); yeux(13, e === "colere" ? 16 : 19); bouche(() => { g.beginPath(); g.moveTo(104, 176); g.lineTo(152, 172); g.stroke(); }); break;
      case "cri":
        sourcils(.8, 0); yeux(13, 18); bouche(() => { g.beginPath(); g.moveTo(92, 156); g.lineTo(164, 156); g.quadraticCurveTo(160, 212, 128, 212); g.quadraticCurveTo(96, 212, 92, 156); g.fill(); g.stroke(); }); break;
      case "moque":
        g.strokeStyle = N; g.lineWidth = 9; g.beginPath(); g.moveTo(64, 92); g.lineTo(104, 88); g.stroke(); g.beginPath(); g.moveTo(152, 76); g.lineTo(192, 84); g.stroke();
        for (const x of ex) { g.fillStyle = N; g.beginPath(); g.ellipse(x, ey + 4, 13, 14, 0, 0, Math.PI); g.fill(); g.lineWidth = 7; g.beginPath(); g.moveTo(x - 17, ey + 2); g.lineTo(x + 17, ey + 2); g.stroke(); }
        bouche(() => { g.beginPath(); g.moveTo(100, 176); g.quadraticCurveTo(140, 188, 164, 164); g.stroke(); }); break;
      case "surpris": sourcils(-.3, 14); yeux(15, 24); bouche(() => { g.beginPath(); g.ellipse(128, 182, 11, 14, 0, 0, 7); g.fill(); g.stroke(); }); break;
      case "ferme": sourcils(.5, 0); g.strokeStyle = N; g.lineWidth = 9; for (const x of ex) { g.beginPath(); g.moveTo(x - 16, ey + 2); g.lineTo(x + 16, ey + 2); g.stroke(); } bouche(() => { g.beginPath(); g.moveTo(106, 176); g.lineTo(150, 176); g.stroke(); }); break;
      case "eveil":
        sourcils(.9, 0);
        for (const x of ex) { g.shadowColor = "#ffcc33"; g.shadowBlur = 24; g.fillStyle = "#ffd84a"; g.beginPath(); g.ellipse(x, ey, 15, 20, 0, 0, 7); g.fill(); g.shadowBlur = 0; g.fillStyle = "#fffbe8"; g.beginPath(); g.ellipse(x, ey, 7, 11, 0, 0, 7); g.fill(); }
        bouche(() => { g.beginPath(); g.moveTo(106, 176); g.lineTo(150, 174); g.stroke(); }); break;
      case "fier": sourcils(.4, 2); yeux(); bouche(() => { g.beginPath(); g.moveTo(98, 166); g.quadraticCurveTo(132, 196, 162, 160); g.stroke(); }); break;
      default: sourcils(0, 2); yeux(); bouche(() => { g.beginPath(); g.moveTo(104, 168); g.quadraticCurveTo(128, 186, 152, 168); g.stroke(); });
    }
  });
  const t = tex(c); FACES.set(k, t); return t;
}
function texTorse(coul, type) {
  return tex(toile(128, 128, (g, w, h) => {
    g.fillStyle = coul; g.fillRect(0, 0, w, h);
    if (type === "sweat") { g.fillStyle = "rgba(0,0,0,.18)"; g.fillRect(28, 78, 72, 34); g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 4; g.beginPath(); g.moveTo(52, 0); g.lineTo(50, 40); g.moveTo(76, 0); g.lineTo(78, 40); g.stroke(); }
    if (type === "tshirt") { g.fillStyle = "rgba(255,255,255,.85)"; g.beginPath(); g.arc(64, 60, 18, 0, 7); g.fill(); g.fillStyle = coul; g.beginPath(); g.arc(64, 60, 9, 0, 7); g.fill(); }
    if (type === "tablier") { g.fillStyle = "#ffffff"; g.fillRect(24, 20, 80, 108); g.fillStyle = "#e0d8c8"; g.fillRect(40, 70, 48, 22); }
    if (type === "robe") { g.fillStyle = "rgba(255,255,255,.7)"; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(16 + (i % 3) * 48, 18 + Math.floor(i / 3) * 44, 6, 0, 7); g.fill(); } }
    if (type === "kimono") { g.fillStyle = "rgba(255,255,255,.9)"; g.beginPath(); g.moveTo(40, 0); g.lineTo(64, 70); g.lineTo(88, 0); g.lineTo(76, 0); g.lineTo(64, 44); g.lineTo(52, 0); g.fill(); g.fillStyle = "#2a1a10"; g.fillRect(0, 84, w, 18); }
  }));
}
function pivot(par, x, y, z) { const o = new THREE.Group(); o.position.set(x, y, z); par.add(o); return o; }
function bloc(par, w, h, d, m, x, y, z, r = .025) { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, r), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; }
const PERSOS = [];
class Perso {
  constructor(o) {
    this.o = o; PERSOS.push(this);
    this.g = new THREE.Group(); scene.add(this.g);
    this.c = new THREE.Group(); this.c.scale.setScalar(o.taille || 1); this.g.add(this.c);
    const peau = matC(hex(o.peau), .6), haut = matC(hex(o.haut), .8), bas = matC(hex(o.bas), .85), ch = matC("#2a2228", .7);
    this.jg = pivot(this.c, -.155, .8, 0); this.jd = pivot(this.c, .155, .8, 0);
    for (const j of [this.jg, this.jd]) { bloc(j, .3, .74, .3, bas, 0, -.37, 0); bloc(j, .32, .14, .36, ch, 0, -.73, .02); }
    this.t = pivot(this.c, 0, .8, 0);
    const front = new THREE.MeshStandardMaterial({ map: texTorse(hex(o.haut), o.type), roughness: .8 });
    const torse = new THREE.Mesh(new THREE.BoxGeometry(.62, .8, .32), [haut, haut, haut, haut, front, haut]); torse.position.y = .4; torse.castShadow = true; this.t.add(torse);
    if (o.type === "robe") bloc(this.t, .74, .3, .42, haut, 0, .02, 0);
    this.bg = pivot(this.t, -.47, .72, 0); this.bd = pivot(this.t, .47, .72, 0);
    for (const b of [this.bg, this.bd]) {
      const manche = o.type === "tshirt" || o.type === "robe" ? .32 : .62;
      bloc(b, .3, manche, .3, haut, 0, -manche / 2 + .06, 0); bloc(b, .28, .76 - manche, .28, peau, 0, -manche - (.76 - manche) / 2 + .06, 0);
      b.main = pivot(b, 0, -.72, 0);
    }
    this.tp = pivot(this.t, 0, .8, 0);
    bloc(this.tp, .6, .6, .6, peau, 0, .31, 0, .07);
    this.visMat = new THREE.MeshStandardMaterial({ map: texVisage(o.face, "neutre"), transparent: true, roughness: .7, polygonOffset: true, polygonOffsetFactor: -2 });
    this.vis = new THREE.Mesh(new THREE.PlaneGeometry(.56, .56), this.visMat); this.vis.position.set(0, .31, .302); this.tp.add(this.vis);
    this.lueur = new THREE.Group(); this.tp.add(this.lueur); this.lueur.visible = false;
    for (const x of [-.097, .097]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.075, .095), new THREE.MeshBasicMaterial({ color: 0xffe070, toneMapped: false, transparent: true, opacity: .95 })); p.position.set(x, .33, .306); this.lueur.add(p); }
    this.cheveux = pivot(this.tp, 0, 0, 0); this.coiffure(o);
    this.expr = "neutre";
  }
  coiffure(o) {
    const m = matC(hex(o.cheveux), .7), h = this.cheveux;
    const cap = () => { bloc(h, .66, .18, .66, m, 0, .64, 0, .04); bloc(h, .66, .4, .14, m, 0, .45, -.27, .03); };
    switch (o.coiffure) {
      case "meche": cap(); for (let i = 0; i < 4; i++) { const b = bloc(h, .2, .18, .14, m, -.21 + i * .14, .55, .28, .03); b.rotation.z = (i - 1.5) * .25; b.rotation.x = -.3; }
        bloc(h, .1, .24, .5, m, -.33, .5, 0); bloc(h, .1, .24, .5, m, .33, .5, 0); for (let i = 0; i < 3; i++) { const b = bloc(h, .18, .2, .18, m, -.16 + i * .16, .76, -.05 + (i % 2) * .1, .03); b.rotation.z = (i - 1) * .5; } break;
      case "pics": bloc(h, .64, .14, .64, m, 0, .63, 0, .03); bloc(h, .64, .36, .12, m, 0, .45, -.27);
        for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, b = bloc(h, .16, .34, .16, m, Math.cos(a) * .2, .78, Math.sin(a) * .2, .02); b.rotation.set(Math.sin(a) * .7, 0, -Math.cos(a) * .7); }
        for (let i = 0; i < 4; i++) { const b = bloc(h, .14, .22, .1, m, -.21 + i * .14, .58, .3, .02); b.rotation.x = -.6; } break;
      case "couettes": cap(); bloc(h, .66, .14, .1, m, 0, .58, .29, .03);
        for (const s of [-1, 1]) { const p = bloc(h, .22, .42, .22, m, s * .42, .42, -.08, .06); p.rotation.z = s * .35; bloc(h, .12, .08, .12, matC("#ffe23a", .5), s * .37, .6, -.08); } break;
      case "chignons": cap(); bloc(h, .66, .12, .1, m, 0, .58, .29, .03); for (const s of [-1, 1]) bloc(h, .24, .24, .24, m, s * .24, .78, -.04, .08); break;
      case "long": cap(); bloc(h, .7, .62, .16, m, 0, .28, -.28, .04); bloc(h, .12, .62, .5, m, -.34, .3, -.04); bloc(h, .12, .62, .5, m, .34, .3, -.04); bloc(h, .66, .12, .1, m, 0, .58, .29); break;
      case "casquette": { const k = matC(hex(o.cheveux2 || 0xe03a3a), .6); bloc(h, .66, .22, .66, k, 0, .66, 0, .05); bloc(h, .5, .05, .3, k, 0, .58, .42, .02); bloc(h, .66, .3, .12, m, 0, .42, -.28); break; }
      case "chef": bloc(h, .62, .18, .62, matC("#ffffff", .8), 0, .66, 0, .04); { const t = new THREE.Mesh(new THREE.SphereGeometry(.42, 16, 12), matC("#ffffff", .8)); t.scale.set(1, .7, 1); t.position.y = .95; t.castShadow = true; h.add(t); } break;
      case "court": cap(); bloc(h, .66, .12, .1, m, 0, .6, .29, .03); break;
      default: break;
    }
  }
  set(e) {
    const o = Object.assign({ x: 0, y: 0, z: 0, ry: 0, marche: null, amp: .7, bg: [0, -.06], bd: [0, .06], tete: [0, 0], penche: 0, saut: 0, expr: null, tremble: 0, jambes: null, roulis: 0 }, e);
    this.g.visible = true;
    this.g.position.set(o.x + (o.tremble ? (hash(o.tremble * 91 + this.o.id) - .5) * .03 : 0), o.y + o.saut, o.z);
    this.g.rotation.set(0, o.ry, o.roulis);
    let jg = 0, jd = 0, bob = 0, bgx = o.bg[0], bdx = o.bd[0];
    if (o.marche !== null) { const s = Math.sin(o.marche); jg = s * o.amp; jd = -s * o.amp; bob = Math.abs(Math.cos(o.marche)) * .06 * o.amp; if (o.bg[0] === 0) bgx = -s * o.amp * .9; if (o.bd[0] === 0) bdx = s * o.amp * .9; }
    if (o.jambes) { jg = o.jambes[0]; jd = o.jambes[1]; }
    this.jg.rotation.set(jg, 0, o.jambes?.[2] || 0); this.jd.rotation.set(jd, 0, -(o.jambes?.[2] || 0));
    this.c.position.y = bob;
    this.t.rotation.set(o.penche, 0, 0);
    this.bg.rotation.set(bgx, 0, o.bg[1]); this.bd.rotation.set(bdx, 0, o.bd[1]);
    this.tp.rotation.set(o.tete[0], o.tete[1], 0);
    if (o.expr && o.expr !== this.expr) { this.expr = o.expr; this.visMat.map = texVisage(this.o.face, o.expr); }
    this.lueur.visible = o.expr === "eveil";
    this.cheveux.rotation.x = (o.cheveuxLeves || 0) * .25; this.cheveux.position.y = Math.abs(o.cheveuxLeves || 0) * .12;
    return this;
  }
  main(cote) { this.g.updateMatrixWorld(true); return (cote === "g" ? this.bg : this.bd).main.getWorldPosition(new THREE.Vector3()); }
  tete() { this.g.updateMatrixWorld(true); return this.tp.localToWorld(V(0, .31, 0)); }
}

let nid = 0;
const P = (o) => new Perso(Object.assign({ id: nid++, face: "garcon", type: "tshirt" }, o));
const kai = P({ peau: 0xf2c8a0, haut: 0x8b909c, bas: 0x2b3550, cheveux: 0x2a1d18, coiffure: "meche", type: "sweat" });
const hana = P({ peau: 0xf6d2b4, haut: 0xd8322e, bas: 0x3a2a5a, cheveux: 0xf0602a, coiffure: "couettes", type: "kimono", face: "fille" });
const riku = P({ peau: 0xf0c49c, haut: 0x2f6fd8, bas: 0x1f2a55, cheveux: 0xf5d36a, coiffure: "pics", type: "sweat" });
const boul = P({ peau: 0xe8b890, haut: 0xf2efe8, bas: 0x5a4030, cheveux: 0xdddddd, coiffure: "chef", type: "tablier", face: "vieux" });
const fille = P({ taille: .72, peau: 0xf7d6b8, haut: 0xff7ab8, bas: 0xff7ab8, cheveux: 0x5a3020, coiffure: "chignons", type: "robe", face: "fille" });
const PEAUX = [0xf6d2b0, 0xeec09a, 0xd9a070, 0xb57a4e, 0x8d5a3a, 0x6a4028];
const HAUTS = [0xe8453c, 0x3a7ae0, 0x2fb36a, 0xf2b630, 0x9a4ae0, 0xff7a3a, 0x20b8c8, 0xf05a9a, 0x4a4a5a, 0xfafafa];
const CHEV = [0x1a1210, 0x3a2418, 0x6a3a1a, 0xc8902a, 0xf0d070, 0xd04020, 0x2a2a3a, 0x8a5aa0];
const COIF = ["court", "meche", "long", "casquette", "pics", "chignons", "couettes", "court", "chauve"];
const POUV = ["feu", "foudre", "glace", "pierre", "vent", "feu", "lumiere", "foudre"];
const foule = [];
for (let i = 0; i < 22; i++) {
  const co = choix(COIF), fem = ["long", "chignons", "couettes"].includes(co) || R() < .3;
  const p = P({ taille: i < 6 ? .8 : .95 + R() * .1, peau: choix(PEAUX), haut: choix(HAUTS), bas: choix([0x2a2a3a, 0x3a3a6a, 0x5a3a2a, 0x1f2a55, 0x6a6a72]),
    cheveux: choix(CHEV), cheveux2: choix(HAUTS), coiffure: co, type: choix(["tshirt", "sweat", "kimono"]), face: fem ? "fille" : "garcon" });
  p.pouv = POUV[i % POUV.length]; p.ph = R() * 6;
  // place dans la rue (vie du village)
  let x, z, ok = false;
  for (let k = 0; k < 40 && !ok; k++) { x = (R() - .5) * 7.2; z = 3 - R() * 30; ok = Math.hypot(x - -.6, z - -2) > 2.2 && Math.hypot(x - 1.9, z + 7.5) > 1.6 && Math.hypot(x + 1.9, z + 12.5) > 1.6 && Math.hypot(x - 2.4, z + 19.4) > 1.8 && foule.every(q => Math.hypot(q.x0 - x, q.z0 - z) > 1.3); }
  p.x0 = x; p.z0 = z; p.ry0 = (R() - .5) * 3; foule.push(p);
}
const enfants = foule.slice(0, 4);

// ---------- monstre ----------
class Monstre {
  constructor() {
    this.g = new THREE.Group(); scene.add(this.g); this.k = 2.6;
    this.c = new THREE.Group(); this.c.scale.setScalar(this.k); this.g.add(this.c);
    const peau = new THREE.MeshStandardMaterial({ color: 0x3b2063, roughness: .55 }), ventre = matC("#6a4a9a", .6), fonce = matC("#22123a", .6);
    const os = matC("#efe2c4", .5), lave = new THREE.MeshStandardMaterial({ color: 0x2a0a3a, emissive: 0xc040ff, emissiveIntensity: 2.2 });
    this.yeuxMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, .5, .2), toneMapped: false });
    this.jg = pivot(this.c, -.62, 1.5, 0); this.jd = pivot(this.c, .62, 1.5, 0);
    for (const j of [this.jg, this.jd]) { bloc(j, .9, 1.3, .9, peau, 0, -.62, 0, .1); bloc(j, 1.05, .34, 1.25, fonce, 0, -1.33, .12, .08); }
    this.t = pivot(this.c, 0, 1.5, 0);
    bloc(this.t, 2.5, 2.3, 1.6, peau, 0, 1.15, 0, .22); bloc(this.t, 1.6, 1.4, .2, ventre, 0, 1.0, .8, .08);
    for (const [x, y, rz] of [[-.8, 1.7, .4], [.9, .7, -.3], [.3, 1.9, -.8], [-1.0, .5, 1.2]]) { const f = bloc(this.t, .5, .07, .05, lave, x, y, .82, .01); f.rotation.z = rz; }
    for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(.22, .7, 5), os); s.position.set(0, .5 + i * .42, -.9); s.rotation.x = -1.2; this.t.add(s); }
    for (const sx of [-1, 1]) { bloc(this.t, .95, .6, 1.05, fonce, sx * 1.45, 2.1, 0, .12); for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(.12, .45, 5), os); s.position.set(sx * (1.3 + i * .15), 2.45, -.3 + i * .3); this.t.add(s); } }
    this.bras = [-1, 1].map(sx => {
      const p = pivot(this.t, sx * 1.6, 1.95, 0), a = pivot(p, 0, 0, 0);
      bloc(a, .75, 1.4, .75, peau, 0, -.7, 0, .1); bloc(a, .85, .95, .85, peau, 0, -1.65, 0, .1); const poing = bloc(a, 1.0, .9, 1.0, fonce, 0, -2.45, 0, .14);
      for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(.1, .3, 5), os); s.position.set(-.33 + i * .33, -.15, .55); s.rotation.x = Math.PI / 2; poing.add(s); }
      p.a = a; p.bout = pivot(a, 0, -2.5, 0); p.poing = poing; return p;
    });
    this.tp = pivot(this.t, 0, 2.3, 0);
    bloc(this.tp, 1.9, 1.3, 1.5, peau, 0, .95, .1, .2);
    for (const sx of [-1, 1]) { const c = new THREE.Mesh(new THREE.ConeGeometry(.22, 1.1, 8), os); c.position.set(sx * .75, 1.85, 0); c.rotation.z = -sx * .55; c.castShadow = true; this.tp.add(c); }
    const sourc = bloc(this.tp, 1.7, .24, .26, fonce, 0, 1.25, .86, .05);
    this.yeux = [-1, 1].map(sx => { const y = bloc(this.tp, .44, .2, .08, this.yeuxMat, sx * .42, 1.03, .87, .03); y.rotation.z = sx * .28; return y; });
    bloc(this.tp, 1.45, .55, .9, matC("#3a0612", .7), 0, .52, .38, .05);   // intérieur de la bouche
    for (let i = 0; i < 6; i++) { const d = new THREE.Mesh(new THREE.ConeGeometry(.08, .24, 4), os); d.position.set(-.6 + i * .24, .4, .82); d.rotation.x = Math.PI; this.tp.add(d); }
    this.mach = pivot(this.tp, 0, .38, -.3);
    bloc(this.mach, 1.65, .36, 1.35, peau, 0, -.18, .48, .1);
    for (let i = 0; i < 5; i++) { const d = new THREE.Mesh(new THREE.ConeGeometry(.08, .22, 4), os); d.position.set(-.5 + i * .25, .06, 1.08); this.mach.add(d); }
    this.bouche = pivot(this.tp, 0, .45, .7);
  }
  set(e) {
    const o = Object.assign({ poingK: 1, visible: true, x: 0, y: 0, z: -30, ry: 0, rx: 0, rz: 0, marche: null, mach: 0, penche: 0, tete: [0, 0], bg: [0, -.1], bd: [0, .1], cibleG: null, cibleD: null, yeux: 1, tremble: 0 }, e);
    this.g.visible = o.visible; if (!o.visible) return;
    this.g.position.set(o.x + (o.tremble ? Math.sin(o.tremble * 61) * .08 : 0), o.y, o.z); this.g.rotation.set(o.rx, o.ry, o.rz);
    let jg = 0, jd = 0, bob = 0;
    if (o.marche !== null) { const s = Math.sin(o.marche); jg = s * .45; jd = -s * .45; bob = Math.abs(Math.cos(o.marche)) * .08; }
    this.jg.rotation.x = jg; this.jd.rotation.x = jd; this.c.position.y = bob;
    this.t.rotation.set(o.penche, 0, o.marche !== null ? Math.sin(o.marche) * .05 : 0);
    this.tp.rotation.set(o.tete[0], o.tete[1], 0); this.mach.rotation.x = o.mach * .65;
    this.yeux.forEach(y => y.scale.set(1, o.yeux, 1));
    const vise = (b, cible, rot) => {
      b.a.scale.set(1, 1, 1);
      if (!cible) { b.quaternion.setFromEuler(_e.set(rot[0], 0, rot[1])); return; }
      this.g.updateMatrixWorld(true);
      const S = b.getWorldPosition(V(0, 0, 0)), d = cible.clone().sub(S), L = d.length();
      const qp = b.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
      b.quaternion.setFromUnitVectors(V(0, -1, 0), d.normalize().applyQuaternion(qp));
      b.a.scale.set(1, clamp(L / (2.5 * this.k), .6, 1.7), 1);
    };
    this.bras.forEach(b => b.poing.scale.setScalar(o.poingK));
    vise(this.bras[0], o.cibleG, o.bg); vise(this.bras[1], o.cibleD, o.bd);
  }
  bouchePos() { this.g.updateMatrixWorld(true); return this.bouche.getWorldPosition(V(0, 0, 0)); }
  poing(i) { this.g.updateMatrixWorld(true); return this.bras[i].bout.getWorldPosition(V(0, 0, 0)); }
  centre() { this.g.updateMatrixWorld(true); return this.t.localToWorld(V(0, 1.2, 0)); }
}
const monstre = new Monstre();
// éclats du monstre (explosion)
const NECL = 240;
const eclats = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 1, .08), new THREE.MeshStandardMaterial({ color: 0x3b2063, roughness: .5 }), NECL);
const eclatsLum = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0x2a0a3a, emissive: 0xd060ff, emissiveIntensity: 2.5 }), 60);
eclats.castShadow = true; scene.add(eclats, eclatsLum);

// ---------- effets : particules, éclairs, cristaux ----------
function matPoints(add) {
  return new THREE.ShaderMaterial({
    uniforms: { tex: { value: texPoint }, uE: { value: 1 } }, transparent: true, depthWrite: false,
    blending: add ? THREE.AdditiveBlending : THREE.NormalBlending,
    vertexShader: `attribute float taille; attribute vec4 coul; varying vec4 vC; uniform float uE;
      void main(){ vC = coul; vec4 mv = modelViewMatrix * vec4(position,1.); gl_PointSize = taille * uE / max(.05, -mv.z); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform sampler2D tex; varying vec4 vC; void main(){ float a = texture2D(tex, gl_PointCoord).a * vC.a; if (a < .003) discard; gl_FragColor = vec4(vC.rgb, a); }`,
  });
}
class Nuee {
  constructor(n, add) {
    this.n = n; this.i = 0; const g = new THREE.BufferGeometry();
    this.pos = new Float32Array(n * 3); this.col = new Float32Array(n * 4); this.tai = new Float32Array(n);
    g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3)); g.setAttribute("coul", new THREE.BufferAttribute(this.col, 4)); g.setAttribute("taille", new THREE.BufferAttribute(this.tai, 1));
    this.pts = new THREE.Points(g, matPoints(add)); this.pts.frustumCulled = false; this.pts.renderOrder = add ? 3 : 2; scene.add(this.pts);
  }
  ajoute(x, y, z, c, a, s) { if (this.i >= this.n) return; const i = this.i++; this.pos.set([x, y, z], i * 3); this.col.set([c.r, c.g, c.b, a], i * 4); this.tai[i] = s; }
  debut() { this.i = 0; }
  fin(uE) { const g = this.pts.geometry; g.setDrawRange(0, this.i); for (const k of ["position", "coul", "taille"]) g.attributes[k].needsUpdate = true; this.pts.material.uniforms.uE.value = uE; }
}
const NA = new Nuee(9000, true), NN = new Nuee(3000, false);
const C = (h) => new THREE.Color(h);
const FEU = [C(0xfff4c0), C(0xffb030), C(0xff5a10), C(0x8a1a08)], OR = [C(0xfffbe0), C(0xffd84a), C(0xffa020)], BLEU = [C(0xffffff), C(0x9fd8ff), C(0x3a8aff)];
const _c = new THREE.Color();
function grad(cs, u) { const f = clamp(u) * (cs.length - 1), i = Math.min(cs.length - 2, Math.floor(f)); return _c.copy(cs[i]).lerp(cs[i + 1], f - i); }
const hv = (i, k) => hash(i * 17.3 + k * 3.71);
// jet de flammes de o vers dir (ou vers une cible)
function feu(t, o, dir, { n = 160, v = 7, vie = .7, ouv = .5, taille = .5, cible = null, graine = 0, force = 1 } = {}) {
  for (let i = 0; i < n; i++) {
    const r1 = hv(i, graine + 1), r2 = hv(i, graine + 2), r3 = hv(i, graine + 3), r4 = hv(i, graine + 4);
    const age = ((t + r1 * vie) % vie), u = age / vie;
    let x, y, z;
    if (cible) { const k = Math.pow(u, .8), w = Math.sin(Math.PI * u) * ouv; x = lerp(o.x, cible.x, k) + (r2 - .5) * w * 2; y = lerp(o.y, cible.y, k) + (r3 - .5) * w * 2; z = lerp(o.z, cible.z, k) + (r4 - .5) * w * 2; }
    else { x = o.x + (dir.x * v + (r2 - .5) * ouv * v) * age; y = o.y + (dir.y * v + (r3 - .5) * ouv * v) * age + age * age * 2.5; z = o.z + (dir.z * v + (r4 - .5) * ouv * v) * age; }
    NA.ajoute(x, y, z, grad(FEU, u), (1 - u) * .9 * force, taille * (.5 + u * 1.6) * (.7 + r2 * .6));
  }
}
function bouleFeu(t, c, r = .3, n = 70, graine = 5) {
  for (let i = 0; i < n; i++) {
    const r1 = hv(i, graine), r2 = hv(i, graine + 1), r3 = hv(i, graine + 2), vie = .5, age = (t + r1 * vie) % vie, u = age / vie;
    const a = r2 * 6.283, b = r3 * 3.14, rr = r * (.4 + .6 * hv(i, graine + 3));
    NA.ajoute(c.x + Math.cos(a) * Math.sin(b) * rr, c.y + Math.cos(b) * rr + u * r * 1.8, c.z + Math.sin(a) * Math.sin(b) * rr, grad(FEU, u * .9), (1 - u) * .9, r * (1.1 - u * .5));
  }
  NA.ajoute(c.x, c.y, c.z, C(0xffe8a0), .9, r * 3);
}
function aura(t, c, force, h = 2.2, n = 220, graine = 9) {
  for (let i = 0; i < n * force; i++) {
    const r1 = hv(i, graine), r2 = hv(i, graine + 1), r3 = hv(i, graine + 2), vie = .9 + r3 * .4, age = (t + r1 * vie) % vie, u = age / vie;
    const a = r2 * 6.283 + t * .8, rr = .45 + .25 * Math.sin(u * 3 + i);
    NA.ajoute(c.x + Math.cos(a) * rr, c.y + u * h * (1 + r3 * .5), c.z + Math.sin(a) * rr, grad(OR, u), (1 - u) * .5 * Math.min(1, force * 1.5), .2 + (1 - u) * .16);
  }
  for (let i = 0; i < 30 * force; i++) { const a = hv(i, 77) * 6.283 + t * 2, b = hv(i, 78), rr = .9 + b * .7, y = ((hv(i, 79) * 3 + t * (1 + b)) % 3);
    NA.ajoute(c.x + Math.cos(a) * rr, c.y + y, c.z + Math.sin(a) * rr, OR[0], (1 - y / 3) * .9, .07); }
}
function etincelles(t, c, t0, { n = 120, v = 6, vie = 1.2, cs = OR, taille = .12, graine = 3, g = 6 } = {}) {
  const age = t - t0; if (age < 0 || age > vie) return;
  for (let i = 0; i < n; i++) {
    const a = hv(i, graine) * 6.283, b = Math.acos(2 * hv(i, graine + 1) - 1), s = v * (.4 + .6 * hv(i, graine + 2)), u = age / vie;
    NA.ajoute(c.x + Math.cos(a) * Math.sin(b) * s * age, c.y + Math.cos(b) * s * age - g * age * age / 2, c.z + Math.sin(a) * Math.sin(b) * s * age, grad(cs, u), (1 - u), taille * (1 - u * .5));
  }
}
function poussiere(t, c, t0, { n = 120, r = 3, h = 1.5, vie = 2.2, graine = 4, coul = 0xb8a0c8, taille = 1.1 } = {}) {
  const age = t - t0; if (age < 0 || age > vie) return; const u = age / vie, cc = C(coul);
  for (let i = 0; i < n; i++) { const a = hv(i, graine) * 6.283, d = r * (.3 + .7 * hv(i, graine + 1)) * (.4 + .6 * expoOut(u));
    NN.ajoute(c.x + Math.cos(a) * d, c.y + hv(i, graine + 2) * h * expoOut(u), c.z + Math.sin(a) * d, cc, (1 - u) * .5, taille * (.6 + u)); }
}
function vent(t, c, r = 1, h = 2, n = 90, graine = 11) {
  for (let i = 0; i < n; i++) { const u = (hv(i, graine) + t * .6) % 1, a = u * 18 + hv(i, graine + 1) * 6;
    NA.ajoute(c.x + Math.cos(a) * r * (.6 + u * .5), c.y + u * h, c.z + Math.sin(a) * r * (.6 + u * .5), C(0xd8f6ff), Math.sin(Math.PI * u) * .2, .1); }
}
function lumiere(t, c, n = 40, graine = 13) {
  for (let i = 0; i < n; i++) { const a = hv(i, graine) * 6.283 + t * 1.5, rr = .4 + hv(i, graine + 1) * .5;
    NA.ajoute(c.x + Math.cos(a) * rr, c.y + Math.sin(t * 2 + i) * .3, c.z + Math.sin(a) * rr, C(0xfff0a0), .7, .18); }
  NA.ajoute(c.x, c.y, c.z, C(0xfff4c0), .8, .9);
}
function lueur(c, coul, a, s) { NA.ajoute(c.x, c.y, c.z, C(coul), a, s); }

// éclairs
const ECL = [];
for (let i = 0; i < 12; i++) {
  const mk = (col, lw, op) => { const m = new LineMaterial({ color: col, linewidth: lw, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }); m.resolution.set(W, H); const l = new Line2(new LineGeometry(), m); l.frustumCulled = false; l.renderOrder = 4; scene.add(l); return l; };
  ECL.push({ c: mk(0xffffff, 5, 1), h: mk(0x6ab4ff, 18, .55) });
}
let necl = 0;
function eclair(a, b, graine, { amp = .12, seg = 14, lw = 1 } = {}) {
  if (necl >= ECL.length) return; const e = ECL[necl++]; const pts = [];
  const d = b.clone().sub(a), L = d.length(), p1 = V(-d.z, 0, d.x).normalize(); if (p1.lengthSq() < .01) p1.set(1, 0, 0); const p2 = d.clone().cross(p1).normalize();
  for (let i = 0; i <= seg; i++) {
    const u = i / seg, w = (i === 0 || i === seg) ? 0 : Math.sin(Math.PI * u) * amp * L;
    const q = a.clone().addScaledVector(d, u).addScaledVector(p1, (hv(i, graine) - .5) * 2 * w).addScaledVector(p2, (hv(i, graine + 9) - .5) * 2 * w);
    pts.push(q.x, q.y, q.z);
  }
  for (const l of [e.c, e.h]) { l.geometry.dispose(); l.geometry = new LineGeometry(); l.geometry.setPositions(pts); l.computeLineDistances(); l.visible = true; }
  e.c.material.linewidth = 5 * lw; e.h.material.linewidth = 18 * lw;
}
// cristaux de glace, pierres, brioches
function instances(geo, mat, n) { const m = new THREE.InstancedMesh(geo, mat, n); m.count = 0; m.castShadow = true; m.frustumCulled = false; scene.add(m); m.k = 0; return m; }
const glaces = instances(new THREE.OctahedronGeometry(.25, 0), new THREE.MeshStandardMaterial({ color: 0xbfeaff, emissive: 0x3aa8ff, emissiveIntensity: .8, roughness: .1, metalness: .2, transparent: true, opacity: .85 }), 120);
const pierres = instances(new THREE.DodecahedronGeometry(.25, 0), matC("#8a8090", .9), 60);
const brioches = instances(new THREE.SphereGeometry(.17, 14, 10), new THREE.MeshStandardMaterial({ color: 0xc8782a, roughness: .35 }), 12);
function poseInst(m, x, y, z, s, rx = 0, ry = 0, rz = 0, sy = 1) { if (m.k >= m.instanceMatrix.count) return; _o.position.set(x, y, z); _o.rotation.set(rx, ry, rz); _o.scale.set(s, s * sy, s); _o.updateMatrix(); m.setMatrixAt(m.k++, _o.matrix); }
function glace(t, c, r = .8, n = 8, graine = 2, croiss = 1) {
  for (let i = 0; i < n; i++) { const a = i / n * 6.283 + t * .9 + graine, y = Math.sin(t * 2 + i) * .15; poseInst(glaces, c.x + Math.cos(a) * r, c.y + y, c.z + Math.sin(a) * r, (.6 + hv(i, graine) * .7) * croiss, t + i, t * .5, 0, 1.8); }
  for (let i = 0; i < 16; i++) NA.ajoute(c.x + (hv(i, graine) - .5) * r * 2.4, c.y + ((hv(i, graine + 1) + t * .3) % 1) * 1.2 - .4, c.z + (hv(i, graine + 2) - .5) * r * 2.4, BLEU[1], .7, .08);
}
function rochers(t, c, r = 1, n = 5, graine = 3, s = 1) { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + t * .7; poseInst(pierres, c.x + Math.cos(a) * r, c.y + Math.sin(t * 1.7 + i) * .2, c.z + Math.sin(a) * r, (.7 + hv(i, graine) * .6) * s, t + i, t, i); } }
// anneaux d'onde de choc et rayon
const anneaux = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.85, 1, 72), new THREE.MeshBasicMaterial({ color: 0xffd060, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); m.visible = false; scene.add(m); return m; });
let nann = 0;
function anneau(c, t, t0, { r = 8, vie = .8, rx = -Math.PI / 2, coul = 0xffd060 } = {}) {
  const age = t - t0; if (age < 0 || age > vie || nann >= anneaux.length) return; const m = anneaux[nann++], u = age / vie;
  m.visible = true; m.position.copy(c); m.rotation.set(rx, 0, 0); m.scale.setScalar(.3 + expoOut(u) * r); m.material.opacity = (1 - u) * .9; m.material.color.set(coul);
}
const rayon = new THREE.Group(); scene.add(rayon); rayon.visible = false;
const texRayon = tex(toile(64, 256, (g, w, h) => { const d = g.createLinearGradient(0, 0, w, 0); d.addColorStop(0, "rgba(255,200,60,0)"); d.addColorStop(.5, "rgba(255,240,180,1)"); d.addColorStop(1, "rgba(255,200,60,0)"); g.fillStyle = d; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { g.fillStyle = "rgba(255,255,255,.25)"; g.fillRect(0, y, w, 6); } }));
texRayon.wrapT = THREE.RepeatWrapping;
const rayExt = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 24, 1, true), new THREE.MeshBasicMaterial({ map: texRayon, color: 0xffb030, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
const rayInt = new THREE.Mesh(new THREE.CylinderGeometry(.4, .4, 1, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff6d0, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
rayon.add(rayExt, rayInt);
function poseRayon(a, b, t, larg) {
  rayon.visible = true; const d = b.clone().sub(a), L = d.length();
  rayon.position.copy(a).addScaledVector(d, .5); rayon.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); rayon.scale.set(larg, L, larg);
  texRayon.offset.y = -t * 3; rayExt.scale.set(1 + Math.sin(t * 40) * .06, 1, 1 + Math.sin(t * 40) * .06);
}
// lanternes célestes (fin)
const celestes = instances(new THREE.CylinderGeometry(.2, .16, .38, 10), new THREE.MeshStandardMaterial({ color: 0xffe0a0, emissive: 0xffa040, emissiveIntensity: 1.6 }), 40);
function lanternesCelestes(t, t0) {
  const age = t - t0; if (age < 0) return;
  for (let i = 0; i < 40; i++) { const st = hv(i, 50) * 2.5, a = age - st; if (a < 0) continue;
    const x = (hv(i, 51) - .5) * 16, z = -8 - hv(i, 52) * 26, y = .8 + a * (.9 + hv(i, 53) * .6);
    poseInst(celestes, x + Math.sin(a + i) * .4, y, z, 1); lueur(V(x + Math.sin(a + i) * .4, y, z), 0xffb050, .35, 1.1); }
}

// ---------- post-traitement ----------
const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
const composer = new EffectComposer(renderer, rt); composer.setPixelRatio(1); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), .55, .45, .82); composer.addPass(bloom);
composer.addPass(new OutputPass());
const finition = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uDir: { value: new THREE.Vector2() }, uT: { value: 0 }, uRouge: { value: 0 }, uOr: { value: 0 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uDir; uniform float uT, uRouge, uOr; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + uT) * 43758.5453); }
    void main(){
      vec4 c;
      if (dot(uDir,uDir) < 1e-8) c = texture2D(tDiffuse, vUv);
      else { c = vec4(0.); for (int i = 0; i < 12; i++) c += texture2D(tDiffuse, vUv + uDir * (float(i)/11. - .5)); c /= 12.; }
      vec2 q = vUv - .5; float v = 1. - dot(q*vec2(1.,.6), q*vec2(1.,.6)) * 1.1;
      c.rgb *= mix(1., v, .55);
      c.rgb = mix(c.rgb, c.rgb * vec3(1.15,.8,.78), uRouge * (1. - v) * 1.4);
      c.rgb += vec3(1.,.8,.4) * uOr * (1. - v) * .35;
      c.rgb += (h(vUv*1000.) - .5) * .025;
      gl_FragColor = c;
    }`,
});
composer.addPass(finition);

// ---------- caméra ----------
const ciblePt = new THREE.Vector3();
function camSpec(t) {
  const p = PLANS.find(q => t >= q.a && t < q.b) || PLANS[PLANS.length - 1];
  const d = p.b - p.a, lt = t - p.a, sc = SCENES[p.scene];
  return Object.assign({ fov: 45, roll: 0 }, sc.cam(lt, d, clamp(lt / d)));
}
function plan(u, p0, p1, l0, l1, mvt = doux, f0 = 45, f1 = f0, r0 = 0, r1 = 0) {
  const k = mvt(clamp(u));
  return { p: p0.clone().lerp(p1, k), l: l0.clone().lerp(l1, k), fov: lerp(f0, f1, k), roll: lerp(r0, r1, k) };
}
function orbite(u, c, r, h, a0, a1, lh = 1.4, f = 45, mvt = doux) { const a = lerp(a0, a1, mvt(u)); return { p: V(c.x + Math.sin(a) * r, c.y + h, c.z - Math.cos(a) * r), l: V(c.x, c.y + lh, c.z), fov: f }; }
function sousPlan(u, coupe, A, B) { return u < coupe ? A(u / coupe) : B((u - coupe) / (1 - coupe)); }
const IMPACTS = [];
function secousse(t) { let s = 0; for (const [t0, a, dec] of IMPACTS) if (t >= t0 && t < t0 + 3) s += a * Math.exp(-(t - t0) * dec); return s; }
function appliqueCam(t) {
  const c = camSpec(t), s = secousse(t);
  camera.position.copy(c.p); ciblePt.copy(c.l);
  if (s > 0) { camera.position.x += Math.sin(t * 71) * s * .5; camera.position.y += Math.sin(t * 93 + 1) * s * .5; ciblePt.x += Math.sin(t * 57 + 2) * s * .3; }
  camera.position.y += Math.sin(t * 1.3) * .006;
  camera.up.set(0, 1, 0); camera.lookAt(ciblePt); camera.rotateZ(c.roll || 0);
  if (Math.abs(camera.fov - c.fov) > 1e-4) { camera.fov = c.fov; camera.updateProjectionMatrix(); }
}

// ---------- positions clés ----------
const KAI0 = V(-.6, 0, -2), HANA0 = V(1.9, 0, -7.5), RIKU0 = V(-1.9, 0, -12.5), BOUL0 = V(2.6, 0, -19.4);
const HEROS = V(.6, 0, -17.6), FILLEP = V(1.15, 0, -16.4), MZ = -24.5;
const tTorii = PL.monstre.a + 1.05, tAllume = motT("s'allument", "eveil", .6), tTous = motT("tous", "tous", .8);
const tCoup = motT("coup", "coup", .2), tCiel = motT("ciel", "coup", .85), tAvale = motT("avale", "feu", .8), tRire = motT("éclate", "foudre", .6);
const tRien = motT("Rien", "essai", .55), tTombe = motT("tombe", "fille", .3), tTitre = motT("l'élu", "elu", .5);
IMPACTS.push([tTorii, .45, 2.2], [PL.secret.a + .02, .55, 2.5], [tCoup, .3, 3], [tCiel, .6, 2]);

// ---------- scènes ----------
function vieVillage(t, opts = {}) {      // la foule dans la rue, avec pouvoirs
  const actifs = opts.actifs ?? 9;
  foule.forEach((p, i) => {
    if (opts.cache?.includes(p)) return;
    const dc = Math.hypot(p.x0 - camera.position.x, p.z0 - camera.position.z);
    if (dc < 2.4) return;
    const marche = i % 3 === 0, ph = t * 2.6 + p.ph, dz = marche ? Math.sin(t * .25 + p.ph) * 1.2 : 0;
    const lance = i < actifs + 6 && i >= 6 && opts.pouvoirs !== false && dc > 5.5;
    const e = { x: p.x0, z: p.z0 + dz, ry: marche ? (Math.cos(t * .25 + p.ph) > 0 ? 0 : Math.PI) : p.ry0, marche: marche ? ph : null, amp: .5, expr: lance ? "joie" : (i % 4 ? "neutre" : "joie") };
    if (lance) { e.bd = [-2.6 + Math.sin(t * 2 + i) * .2, .2]; e.bg = [-.6, -.4]; e.marche = null; }
    p.set(e);
    if (lance) {
      const m = p.main("d"), cc = m.clone().add(V(0, .35, 0));
      switch (p.pouv) {
        case "feu": feu(t, m, V(0, 1, 0), { n: 70, v: 4.5, vie: .55, ouv: .35, taille: .32, graine: i }); break;
        case "foudre": if (Math.floor(t * 9 + i) % 3) eclair(m.clone().add(V(0, 9, 0)), m, Math.floor(t * 16) + i * 7, { amp: .08, lw: .8 }); lueur(m, 0x9fd8ff, .6, .7); break;
        case "glace": glace(t, cc, .55, 6, i, .8); break;
        case "pierre": rochers(t, cc, .7, 4, i, .9); break;
        case "vent": vent(t, V(p.x0, 0, p.z0 + dz), .9, 2.4); break;
        default: lumiere(t, cc);
      }
    }
  });
}
function cacheTout() { for (const p of PERSOS) p.g.visible = false; monstre.g.visible = false; }
const KAI_PORTE = { expr: "neutre" };
function poseHeros(t, extra = {}) { kai.set(Object.assign({ x: HEROS.x, z: HEROS.z, ry: Math.PI }, extra)); }
function monstreMarche(t, z0, z1, a, b, extra = {}) { const u = clamp((t - a) / (b - a)); monstre.set(Object.assign({ z: lerp(z0, z1, u), marche: t * 2.2 }, extra)); }

const SCENES = {
  village: {
    cam: (lt, d, u) => plan(u, V(0, 16, 15), V(0, 7.2, 6.5), V(0, 0, -16), V(0, 2.2, -15), doux, 52, 48),
    run(t) { vieVillage(t, { actifs: 12 }); kai.set({ x: KAI0.x, z: KAI0.z, ry: .3, expr: "neutre", tete: [-.2, 0] }); poseHana(t); poseRiku(t); poseBoul(t); },
  },
  hana: {
    cam: (lt, d, u) => plan(u, V(4.2, 2.6, -1.6), V(2.85, 1.85, -3.7), V(1.9, 1.9, -7.5), V(1.9, 1.75, -7.5), expoOut, 46, 40, .04, 0),
    run(t) { vieVillage(t); poseHana(t, true); poseRiku(t); kai.set({ x: KAI0.x, z: KAI0.z, ry: .3 }); },
  },
  riku: {
    cam: (lt, d, u) => plan(u, V(-.2, .9, -7.6), V(-1.15, 1.25, -9.0), V(-1.9, 2.1, -12.5), V(-1.9, 2.0, -12.5), expoOut, 48, 42, -.05, 0),
    run(t) { vieVillage(t); poseRiku(t, true); poseBoul(t); },
  },
  boulanger: {
    cam: (lt, d, u) => plan(u, V(.2, 2.3, -14.6), V(.9, 2.15, -15.4), V(2.6, 2.3, -19.4), V(2.6, 2.35, -19.4), doux, 44, 42),
    run(t) { vieVillage(t); poseBoul(t, true); },
  },
  kai: {
    cam: (lt, d, u) => plan(u, V(-.6, 1.95, 2.3), V(-.6, 1.92, .4), V(-.6, 1.86, -2), V(-.6, 1.86, -2), doux, 38, 36),
    run(t) { vieVillage(t, { actifs: 5 }); poseHana(t); poseRiku(t); kai.set({ x: KAI0.x, z: KAI0.z, ry: 0, tete: [.18, 0], expr: "triste" }); },
  },
  essai: {
    cam: (lt, d, u) => sousPlan(u, .52,
      v => plan(v, V(2.0, 1.45, .4), V(1.7, 1.5, -.3), V(-.6, 1.35, -2), V(-.6, 1.4, -2), doux, 42, 40),
      v => plan(v, V(-.1, 1.2, 1.2), V(-.35, 1.4, .4), V(-.6, 1.5, -2), V(-.6, 1.55, -2), expoOut, 44, 40)),
    run(t, lt, d) {
      vieVillage(t, { actifs: 6 });
      const k = Math.floor(lt / .75) % 2, rien = t >= tRien;
      const bras = rien ? [-1.45, .05] : k ? [-2.9, .15] : [-1.55, .05];
      kai.set({ x: KAI0.x, z: KAI0.z, ry: 0, bg: [bras[0], -bras[1]], bd: [bras[0], bras[1]], expr: rien ? (t > tRien + .9 ? "triste" : "surpris") : "effort", tremble: rien ? 0 : t, penche: rien ? 0 : -.08, jambes: [0, 0, .12] });
      if (rien) {
        const m = kai.main("d").lerp(kai.main("g"), .5).add(V(0, 0, .25));
        poussiere(t, m, tRien + .05, { n: 14, r: .18, h: .35, vie: 1.2, coul: 0x9a9aa0, taille: .12 });
        etincelles(t, m, tRien + .1, { n: 3, v: .8, vie: .7, cs: FEU, taille: .07, g: 3 });
      }
    },
  },
  moque: {
    cam: (lt, d, u) => orbite(u, KAI0, 5.2, 4.2, 2.65, 3.2, .9, 46),
    run(t) {
      vieVillage(t, { cache: [...enfants], actifs: 4 });
      kai.set({ x: KAI0.x, z: KAI0.z, ry: 0, tete: [.32, 0], expr: "triste", bg: [0, -.02], bd: [0, .02] });
      const autour = [...enfants, hana, riku];
      autour.forEach((p, i) => {
        const a = .55 + i / autour.length * 4.9, x = KAI0.x + Math.sin(a) * 1.9, z = KAI0.z - Math.cos(a) * 1.9;
        const ry = Math.atan2(KAI0.x - x, KAI0.z - z), rit = Math.abs(Math.sin(t * 9 + i)) * .12;
        p.set({ x, z, ry, saut: rit, expr: "rire", bd: [-1.6, .05], bg: [0, -.3], penche: -.12 });
      });
    },
  },
  ciel: {
    cam: (lt, d, u) => plan(u, V(.5, 1.4, 5.2), V(.3, 1.6, 3.6), V(0, 4, -30), V(0, 8, -30), doux, 50, 48),
    run(t, lt) {
      foule.forEach((p, i) => p.set({ x: p.x0, z: p.z0, ry: Math.PI + (hash(i) - .5) * .5, tete: [-.45, 0], expr: "surpris" }));
      kai.set({ x: KAI0.x, z: KAI0.z, ry: Math.PI, tete: [-.4, 0], expr: "surpris" }); hana.set({ x: HANA0.x, z: HANA0.z, ry: Math.PI, tete: [-.4, 0] }); riku.set({ x: RIKU0.x, z: RIKU0.z, ry: Math.PI, tete: [-.4, 0] });
      vent(t, V(0, 0, -6), 6, 4, 140, 5);
    },
  },
  monstre: {
    cam: (lt, d, u) => plan(u, V(2.4, 1.0, -9), V(1.2, 1.6, -12), V(0, 7, -40), V(0, 9, -38), doux, 62, 56, .03, -.02),
    run(t, lt, d) {
      const a = PL.monstre.a;
      monstreMarche(t, -52, -37.5, a, PL.monstre.b, { mach: lisse(a + 1.6, a + 2, t) * (1 - lisse(a + 2.8, a + 3.1, t)), cibleD: t < tTorii + .3 ? V(3, lerp(14, 6.5, lisse(tTorii - .5, tTorii, t)), -40.5) : null, bd: [-.6, .3] });
      poussiere(t, V(0, 0, -40), tTorii, { n: 160, r: 7, h: 4, vie: 2.6, taille: 1.6 });
      etincelles(t, V(0, 6.5, -40), tTorii, { n: 60, v: 7, vie: 1.2, cs: FEU, taille: .15, g: 9 });
      foule.slice(10).forEach((p, i) => p.set({ x: p.x0 * .6, z: -21 + i * .5, ry: Math.PI, expr: "peur", bg: [-1.2, -.3], bd: [-1.2, .3] }));
    },
  },
  feu: {
    cam: (lt, d, u) => sousPlan(u, .5,
      v => plan(v, V(3.6, 1.7, -4.2), V(3.1, 2.1, -5.4), V(0, 6.5, -30), V(0, 7.5, -30), doux, 60, 58),
      v => plan(v, V(6.5, 6.5, -16.5), V(4.4, 8.8, -19.5), V(0, 9.5, -31), V(0, 10, -31), expoOut, 50, 44)),
    run(t, lt, d) {
      const fin = t > tAvale;
      monstreMarche(t, -33, -31, PL.feu.a, PL.feu.b, { mach: fin ? Math.max(0, 1 - (t - tAvale) * 3) : lisse(PL.feu.a + .3, PL.feu.a + .8, t), tete: [-.15, 0] });
      hana.set({ x: 1.6, z: -13, ry: Math.PI, bg: [-1.55, .1], bd: [-1.55, -.1], expr: fin ? "peur" : "colere", penche: .06 });
      const m = hana.main("d").lerp(hana.main("g"), .5).add(V(0, 0, -.3)), b = monstre.bouchePos();
      const force = fin ? Math.max(0, 1 - (t - tAvale) * 2.5) : 1;
      if (force > 0) feu(t, m, null, { n: 420, vie: .9, ouv: 1.2, taille: .8, cible: b, force });
      if (force > 0) lumFeu[0].position.copy(m), lumFeu[0].intensity = 8 * force;
      poussiere(t, b.clone().add(V(0, .3, 1.5)), tAvale + .25, { n: 40, r: 1.2, h: 1.5, vie: 1.5, coul: 0x5a5060, taille: 2 });
      foule.slice(12, 20).forEach((p, i) => p.set({ x: (hash(i) - .5) * 6, z: -8 - i * .8, ry: Math.PI, expr: "peur" }));
    },
  },
  foudre: {
    cam: (lt, d, u) => sousPlan(u, .48,
      v => plan(v, V(-3.6, 1.3, -6), V(-3.0, 1.6, -7.2), V(0, 7.5, -30), V(0, 8.5, -30), doux, 60, 58),
      v => plan(v, V(3.8, 8, -15.5), V(2.6, 9.6, -18.5), V(0, 10, -30), V(0, 10.3, -30), expoOut, 50, 44, .05, 0)),
    run(t, lt, d) {
      const rit = t > tRire;
      monstre.set({ z: -30, mach: rit ? .5 + .5 * Math.abs(Math.sin(t * 12)) : .1, tete: rit ? [-.35 + Math.sin(t * 12) * .05, 0] : [0, 0], penche: rit ? -.15 : 0,
        tremble: rit ? t : 0, bg: rit ? [-.9, .9] : [0, -.2], bd: rit ? [-.9, -.9] : [0, .2] });
      riku.set({ x: -1.8, z: -14, ry: Math.PI, bg: [-2.9, -.2], bd: [-2.9, .2], expr: rit ? "peur" : "colere" });
      const coups = [.12, .26, .4].map(f => PL.foudre.a + f * d);
      for (const [k, tc] of coups.entries()) if (t >= tc && t < tc + .35) {
        const cible = monstre.centre().add(V((k - 1) * 1.5, 1.5, 0));
        eclair(V(cible.x + 2, 45, cible.z), cible, Math.floor(t * 30) + k * 13, { amp: .06, seg: 22, lw: 2.2 });
        eclair(riku.main("d"), V(cible.x, 40, cible.z + 6), Math.floor(t * 30) + k * 5, { amp: .05, seg: 18, lw: 1.2 });
        lumEclair.position.copy(cible).add(V(0, 0, 4)); lumEclair.intensity = 150 * (1 - (t - tc) / .35);
        etincelles(t, cible, tc, { n: 90, v: 8, vie: .7, cs: BLEU, taille: .2, g: 5, graine: k * 9 });
      }
      if (!rit) for (let k = 0; k < 2; k++) eclair(riku.main("d"), riku.main("g"), Math.floor(t * 20) + k * 3, { amp: .25, seg: 8, lw: .7 });
    },
  },
  fuite: {
    cam: (lt, d, u) => plan(u, V(.4, 1.25, -3.4), V(.2, 1.5, .6), V(0, 2.6, -14), V(0, 3.4, -12), doux, 50, 50),
    run(t, lt, d) {
      monstreMarche(t, -29, -26, PL.fuite.a, PL.fuite.b, { mach: .3 + .2 * Math.sin(t * 3) });
      [...foule, hana, riku].forEach((p, i) => {
        const z = -17 + (hash(i * 3) * 6) + lt * (3.4 + hash(i) * 1.2), x = (i % 2 ? 1 : -1) * (.9 + hash(i * 5) * 2.8) + lisse(-6, -1, z) * (i % 2 ? 1 : -1) * 1.5;
        p.set({ x, z, ry: (hash(i * 9) - .5) * .4, marche: t * 11 + i, amp: 1.0, expr: "peur", penche: .15, bg: i % 3 ? [0, -.06] : [-2.8, -.3], bd: i % 3 ? [0, .06] : [-2.8, .3] });
      });
      kai.set({ x: -3.1, z: -5.5, ry: Math.PI * .85, expr: "peur" });
    },
  },
  fille: {
    cam: (lt, d, u) => sousPlan(u, .45,
      v => { const z = fillePos(PL.fille.a + v * (PL.fille.b - PL.fille.a) * .45); return plan(v, V(4.0, 1.15, z + 2.6), V(3.7, 1.2, z + 1.8), V(1.1, .9, z), V(1.1, .7, z), doux, 50, 48); },
      v => plan(v, V(1.9, .7, -12.6), V(1.6, .9, -13.4), V(.6, 6.5, -24), V(.6, 7.5, -24), expoOut, 60, 58)),
    run(t, lt, d) {
      monstre.set({ z: MZ, bd: [lerp(-.3, -3.0, lisse(PL.fille.a + 1.2, PL.fille.b, t)), .2], mach: lisse(PL.fille.a + 2, PL.fille.a + 2.4, t) * .8, tete: [.12, 0] });
      const tc = tTombe;
      if (t < tc) fille.set({ x: FILLEP.x, z: fillePos(t), ry: 0, marche: t * 12, amp: 1, expr: "peur", penche: .15 });
      else if (lt < d * .45) { const k = lisse(tc, tc + .3, t); fille.set({ x: FILLEP.x, z: FILLEP.z + k * .5, y: .25 * k, ry: 0, roulis: 0, penche: 0, expr: "peur", bg: [-2.8, -.2], bd: [-2.8, .2] }); fille.g.rotation.x = k * 1.45; }
      else { fille.g.rotation.x = 0; fille.set({ x: FILLEP.x, z: FILLEP.z, y: -.27, ry: Math.PI, jambes: [-1.5, -1.5, 0], bg: [.6, -.3], bd: [.6, .3], penche: .25, expr: "peur", tete: [-.35, 0] }); }
      foule.slice(0, 8).forEach((p, i) => p.set({ x: (hash(i) - .5) * 7, z: -6 + lt * 3 + i, ry: 0, marche: t * 11 + i, amp: 1, expr: "peur" }));
    },
  },
  course: {
    cam: (lt, d, u) => {
      const k = kaiCourse(PL.course.a + lt);
      return sousPlan(u, .5,
        v => ({ p: k.clone().add(V(1.0, 1.5, -3.4 + v * .3)), l: k.clone().add(V(0, 1.6, 0)), fov: 44, roll: .03 }),
        v => ({ p: k.clone().add(V(.9, 2.1, 4.2 - v * .4)), l: k.clone().add(V(0, 3.4, -10)), fov: 48 }));
    },
    run(t, lt, d) {
      const k = kaiCourse(t), arrive = t > PL.course.a + d * .86;
      kai.set(arrive ? { x: HEROS.x, z: HEROS.z, ry: Math.PI, expr: "cri", bg: [-.4, -.5], bd: [-.4, .5], jambes: [0, 0, .18] }
        : { x: k.x, z: k.z, ry: Math.PI + .25, marche: t * 12, amp: 1.05, penche: .25, expr: "cri" });
      fille.g.rotation.x = 0; fille.set({ x: FILLEP.x, z: FILLEP.z, y: -.27, ry: Math.PI, jambes: [-1.5, -1.5, 0], bg: [.6, -.3], bd: [.6, .3], penche: .25, expr: "peur", tete: [-.35, 0] });
      monstre.set({ z: MZ, bd: [-3.0, .2], mach: .3, tete: [.15, 0] });
      foule.slice(0, 12).forEach((p, i) => p.set({ x: (hash(i * 7) - .5) * 7, z: -14 + lt * 3.6 + hash(i) * 6, ry: 0, marche: t * 11 + i, amp: 1, expr: "peur" }));
    },
  },
  poing: {
    cam: (lt, d, u) => plan(u, V(-4.1, 1.0, -13.6), V(-3.8, 1.15, -14.3), V(.6, 3.6, -18.6), V(.6, 3.0, -18.4), doux, 62, 56),
    run(t, lt, d) {
      const u = clamp(lt / d), k = 1 - Math.pow(1 - u, 2.4);
      const cible = V(lerp(1.5, .6, k), lerp(15, 4.9, k), lerp(-22, -18.3, k));
      monstre.set({ z: MZ, cibleD: cible, mach: .6, penche: .2 * k, tete: [.25, 0] });
      poseHeros(t, { expr: u > .5 ? "ferme" : "peur", bg: [-2.95, .3], bd: [-2.95, -.3], jambes: [0, 0, .2] });
      fille.set({ x: FILLEP.x, z: FILLEP.z, y: -.27, ry: Math.PI, jambes: [-1.5, -1.5, 0], bg: [-2.4, -.3], bd: [-2.4, .3], penche: .1, expr: "peur", tete: [-.1, 0] });
      lueur(monstre.poing(1), 0xc040ff, .35, 4);
    },
  },
  eveil: {
    cam: (lt, d, u) => plan(u, V(1.0, 2.0, -20.5), V(.78, 1.98, -20.1), V(.6, 1.85, -17.6), V(.6, 1.88, -17.6), doux, 40, 36),
    run(t, lt, d) {
      const on = t >= tAllume, k = lisse(tAllume, tAllume + .6, t);
      monstre.set({ z: MZ, cibleD: V(.6, 4.9, -18.3), mach: .6, penche: .2, tete: [.25, 0] });
      poseHeros(t, { expr: on ? "eveil" : "ferme", tete: [-.12 * k, 0], bg: [-2.95 + k * 1.5, .3 - k * .75], bd: [-2.95 + k * 1.5, -.3 + k * .75], cheveuxLeves: -.25 * k });
      if (on) { aura(t, HEROS, k * .8); etincelles(t, kai.tete(), tAllume, { n: 160, v: 4, vie: 1.1, taille: .06, g: 0 }); lumOr.position.copy(kai.tete()).add(V(0, 0, -.8)); lumOr.intensity = 5 * k; }
    },
  },
  secret: {
    cam: (lt, d, u) => sousPlan(u, .55,
      v => plan(v, V(-1.4, 1.3, -8.6), V(-1.2, 1.6, -9.8), V(.6, 5.0, -20.5), V(.6, 5.4, -20.5), doux, 56, 52),
      v => plan(v, V(-1.9, .8, -14.9), V(-1.6, 1.0, -15.3), V(.6, 3.3, -18.4), V(.6, 3.6, -18.6), doux, 60, 56)),
    run(t, lt, d) {
      const main = V(HEROS.x + .3, 2.75, HEROS.z - .05);
      poseHeros(t, { expr: "eveil", bd: [-2.95, -.15], bg: [-.3, -.5], jambes: [-.25, .3, .2], cheveuxLeves: -.35 });
      monstre.set({ z: MZ, poingK: .55, cibleD: main.clone().add(V(0, .55, 0)), mach: .9, penche: .22, tete: [.2, 0], yeux: 1.8, tremble: t });
      aura(t, HEROS, .9, 2.6);
      anneau(V(HEROS.x, .06, HEROS.z), t, PL.secret.a, { r: 9, vie: .9 });
      anneau(main, t, PL.secret.a + .05, { r: 4, vie: .6, rx: 0 });
      poussiere(t, V(HEROS.x, 0, HEROS.z), PL.secret.a, { n: 50, r: 6, h: .4, vie: 1.3, taille: .7 });
      etincelles(t, main, PL.secret.a, { n: 120, v: 9, vie: 1.0, taille: .09 });
      lumOr.position.copy(main).add(V(0, 0, 1)); lumOr.intensity = 10;
      fille.set({ x: FILLEP.x + .8, z: FILLEP.z + .3, y: -.27, ry: Math.PI, jambes: [-1.5, -1.5, 0], bg: [.6, -.3], bd: [.6, .3], penche: .25, expr: "surpris", tete: [-.3, 0] });
      [hana, riku, ...foule.slice(0, 8)].forEach((p, i) => p.set({ x: (i % 2 ? 1 : -1) * (2.8 + hash(i) * 1.2), z: -11.5 - hash(i * 3) * 2.5, ry: Math.PI, expr: "surpris" }));
    },
  },
  tous: {
    cam: (lt, d, u) => orbite(u, HEROS, 4.4, 1.4, -.8, .85, 1.5, 46),
    run(t, lt, d) {
      const conv = lisse(tTous - .15, tTous + .35, t), lev = lisse(PL.tous.a, PL.tous.a + 1, t) * .45;
      const C0 = V(HEROS.x, lev + 1.2, HEROS.z);
      poseHeros(t, { y: lev, expr: "eveil", bg: [lerp(-.2, -1.5, conv), lerp(-1.25, -.15, conv)], bd: [lerp(-.2, -1.5, conv), lerp(1.25, .15, conv)], cheveuxLeves: -.4, jambes: [.15, -.1, .1] });
      const rec = lisse(PL.tous.a, PL.tous.a + .8, t);
      monstre.set({ z: lerp(MZ, MZ - 3, rec), bd: [lerp(-2.6, -3.4, rec), .5], mach: .7, penche: lerp(.2, -.25, rec), tete: [-.2 * rec, 0], yeux: 1.8 });
      const r = lerp(1.7, .2, conv), ang = t * 2.4;
      const pos = (k, h) => V(C0.x + Math.cos(ang + k * 1.57) * r, C0.y + h * (1 - conv) - .2 * conv + .4 * conv, C0.z + Math.sin(ang + k * 1.57) * r);
      if (conv < .95) {
        bouleFeu(t, pos(0, .2), .35 * (1 - conv * .6));
        const pf = pos(1, .8); for (let k = 0; k < 2; k++) eclair(pf, pos(1.4, .2 + k * .8), Math.floor(t * 20) + k, { amp: .3, seg: 6, lw: .8 });
        glace(t, pos(2, .5), .3 * (1 - conv), 5, 1, 1 - conv * .5);
        rochers(t, pos(3, -.3), .35 * (1 - conv), 4, 2, 1 - conv * .5);
        vent(t, V(HEROS.x, lev, HEROS.z), 1.8 * (1 - conv * .8), 3, 100);
      }
      const centre = kai.main("d").lerp(kai.main("g"), .5).add(V(0, 0, -.25));
      if (conv > .1) { lueur(centre, 0xffd060, conv, 1.6 * conv); bouleFeu(t, centre, .25 * conv, 40); etincelles(t, centre, tTous, { n: 120, v: 6, vie: .8 }); }
      aura(t, V(HEROS.x, lev, HEROS.z), .8, 2.8);
      lumOr.position.copy(C0).add(V(0, 0, -1.5)); lumOr.intensity = 6 + 6 * conv;
    },
  },
  coup: {
    cam: (lt, d, u) => {
      const t = PL.coup.a + lt, h = monstreHaut(t), c = plan(u, V(2.4, 1.3, -11), V(1.8, 1.7, -11.8), V(0, 7, -28), V(0, 7, -28), doux, 58, 60);
      c.l = t < tCiel ? V(0, 7 + h * .55, -28 - h * .8) : V(0, 7 + monstreHaut(tCiel) * .55, -28 - monstreHaut(tCiel) * .8); return c;
    },
    run(t, lt, d) {
      const tir = t >= tCoup, h = monstreHaut(t), parti = t >= tCiel;
      poseHeros(t, { y: .45 * (1 - lisse(tCiel, tCiel + 1.2, t)), expr: "eveil", bg: tir ? [-1.55, .08] : [-1.2, -.2], bd: tir ? [-1.55, -.08] : [-1.2, .2], jambes: [-.35, .35, .15], penche: tir ? .1 : 0, cheveuxLeves: -.4 });
      if (!parti) monstre.set({ z: MZ - 3 - h * 1.2, y: h, rx: -h * .03, rz: h * .02, bd: [-2.6, .9], bg: [-2.6, -.9], mach: 1, yeux: 2, tremble: t, penche: -.3 });
      else monstre.set({ visible: false });
      const mains = kai.main("d").lerp(kai.main("g"), .5).add(V(0, 0, -.3));
      aura(t, kai.g.position, .8, 2.8);
      if (tir && !parti) { const c = monstre.centre(); poseRayon(mains, c, t, lerp(.4, 1.1, lisse(tCoup, tCoup + .25, t))); lueur(mains, 0xfff0b0, 1, 2.6); lueur(c, 0xffd060, .9, 9); etincelles(t, c, tCoup + .1, { n: 150, v: 10, vie: .9 }); }
      anneau(mains, t, tCoup, { r: 5, vie: .7, rx: 0 });
      if (parti) explosion(t);
      lumOr.position.copy(mains).add(V(0, 1, 1)); lumOr.intensity = tir ? 14 : 8;
      [hana, riku, fille, ...foule.slice(0, 6)].forEach((p, i) => p === fille ? p.set({ x: FILLEP.x, z: FILLEP.z, y: -.27, ry: Math.PI, jambes: [-1.5, -1.5, 0], bg: [.6, -.3], bd: [.6, .3], penche: .25, expr: "surpris", tete: [-.5, 0] })
        : p.set({ x: (hash(i * 3) - .5) * 7, z: -8 - hash(i) * 3, ry: Math.PI, tete: [-.5, 0], expr: "surpris" }));
    },
  },
  fete: {
    cam: (lt, d, u) => plan(u, V(.6, 1.6, -12.2), V(.6, 4.4, -10.6), V(.6, 1.7, -17.6), V(.6, 1.3, -17.8), doux, 46, 50),
    run(t, lt, d) {
      kai.set({ x: HEROS.x, z: HEROS.z, ry: 0, expr: "joie", bd: [-.3, .1], bg: [0, -.06], tete: [0, .1] });
      fille.set({ x: HEROS.x + .7, z: HEROS.z + .3, ry: -.5, expr: "joie", bg: [-1.4, .4], bd: [-1.4, -.4] });
      hana.set({ x: HEROS.x - 1.3, z: HEROS.z + 1.1, ry: Math.PI * .8, penche: .45 + Math.sin(t * 2) * .05, expr: "joie" });
      riku.set({ x: HEROS.x + 1.6, z: HEROS.z + 1.0, ry: -Math.PI * .8, penche: .45 + Math.sin(t * 2 + 1) * .05, expr: "joie" });
      foule.forEach((p, i) => {
        const a = 1.35 + i / foule.length * 3.6, r = 3.0 + hash(i) * 1.8, x = HEROS.x + Math.sin(a) * r * 1.2, z = HEROS.z + Math.cos(a) * r;
        p.set({ x, z, ry: Math.atan2(HEROS.x - x, HEROS.z - z), saut: Math.max(0, Math.sin(t * 7 + i * 1.3)) * .35, bg: [-2.9, -.25], bd: [-2.9, .25], expr: i % 2 ? "rire" : "joie" });
      });
      lanternesCelestes(t, PL.fete.a - .5);
      for (let i = 0; i < 80; i++) { const y = 12 - ((hv(i, 60) * 12 + t * 1.2) % 12); NA.ajoute(HEROS.x + (hv(i, 61) - .5) * 12, y, HEROS.z + (hv(i, 62) - .5) * 10, OR[1], .7, .08); }
    },
  },
  elu: {
    cam: (lt, d, u) => plan(u, V(1.6, 1.0, -14.0), V(1.15, 1.2, -14.7), V(.6, 1.7, -17.6), V(.6, 1.75, -17.6), doux, 44, 40),
    run(t, lt, d) {
      kai.set({ x: HEROS.x, z: HEROS.z, ry: .12, expr: t > tTitre - .4 ? "fier" : "determine", bg: [-1.35, .95], bd: [-1.2, -.95], tete: [-.05, 0], cheveuxLeves: -.15 });
      aura(t, HEROS, .3, 2.2, 160);
      lanternesCelestes(t, PL.fete.a - .5);
      foule.slice(0, 10).forEach((p, i) => p.set({ x: HEROS.x + (hash(i) - .5) * 8, z: HEROS.z - 3 - hash(i * 2) * 5, ry: 0, expr: "joie", saut: Math.max(0, Math.sin(t * 6 + i)) * .2, bg: [-2.8, -.2], bd: [-2.8, .2] }));
      lumOr.position.set(HEROS.x + 1, 2.5, HEROS.z + 1.5); lumOr.intensity = 3;
    },
  },
};
function kaiCourse(t) { const a = PL.course.a, b = PL.course.a + (PL.course.b - PL.course.a) * .86, u = clamp((t - a) / (b - a)); return V(lerp(-2.6, HEROS.x - .2, u), 0, lerp(-6, HEROS.z + .4, u)); }
function fillePos(t) { return lerp(-19.5, FILLEP.z, clamp((t - PL.fille.a) / (tTombe - PL.fille.a))); }
function monstreHaut(t) { if (t < tCoup + .15) return 0; return Math.pow(clamp((t - tCoup - .15) / (tCiel - tCoup - .15)), 1.8) * 22; }
function poseHana(t, gros) {
  hana.set({ x: HANA0.x, z: HANA0.z, ry: gros ? .2 : -.4, expr: "joie", bd: [-2.3, .35], bg: [0, -.45], tete: [gros ? -.05 : 0, 0] });
  const m = hana.main("d").add(V(0, .32, 0)); bouleFeu(t, m, gros ? .26 : .2, gros ? 90 : 50);
  lumFeu[1].position.copy(m); lumFeu[1].intensity = gros ? 5 : 2.5;
}
function poseRiku(t, gros) {
  riku.set({ x: RIKU0.x, z: RIKU0.z, ry: gros ? .22 : .5, expr: gros ? "fier" : "joie", bg: [-2.4, -.35], bd: [-2.4, .35] });
  const a = riku.main("g"), b = riku.main("d");
  for (let k = 0; k < (gros ? 3 : 1); k++) eclair(a, b, Math.floor(t * 18) + k * 7, { amp: .35, seg: 8, lw: .8 });
  if (gros && Math.floor(t * 6) % 3 === 0) eclair(b.clone().add(V(.6, 14, -2.5)), b, Math.floor(t * 12), { amp: .07, seg: 18, lw: 1.4 });
  lueur(b, 0x9fd8ff, .35, .8); lueur(a, 0x9fd8ff, .35, .8);
  if (gros) { lumEclair.position.copy(b).add(V(0, .5, 1)); lumEclair.intensity = 4 + 3 * Math.abs(Math.sin(t * 30)); }
}
function poseBoul(t, gros) {
  boul.set({ x: BOUL0.x, z: BOUL0.z, ry: -.45, expr: "joie", bg: [-1.2, -.35], bd: [-1.2, .35] });
  const c = boul.main("d").lerp(boul.main("g"), .5).add(V(0, 1.25, .1));
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + t * 2.2; poseInst(brioches, c.x + Math.cos(a) * .75, c.y + Math.sin(t * 3 + i) * .14 + Math.sin(a) * .15, c.z + Math.sin(a) * .75, 1, 0, a, 0, .75); }
  if (gros) for (let i = 0; i < 20; i++) { const a = hv(i, 70) * 6.283 + t, r = .3 + hv(i, 71) * .6; NA.ajoute(c.x + Math.cos(a) * r, c.y + Math.sin(t * 2 + i) * .3, c.z + Math.sin(a) * r, C(0xfff0c0), .6, .06); }
}
function explosion(t) {
  const age = t - tCiel, c0 = V(0, 22 + 6, MZ - 3 - 22 * 1.2);
  eclats.count = NECL; eclatsLum.count = 60;
  for (let i = 0; i < NECL + 60; i++) {
    const a = hv(i, 80) * 6.283, b = Math.acos(2 * hv(i, 81) - 1), v = 9 + hv(i, 82) * 16, s = (.4 + hv(i, 83) * 1.1) * (i >= NECL ? .5 : 1);
    _o.position.set(c0.x + Math.cos(a) * Math.sin(b) * v * age, c0.y + Math.cos(b) * v * age - 6 * age * age, c0.z + Math.sin(a) * Math.sin(b) * v * age);
    _o.rotation.set(age * 3 * hv(i, 84), age * 4 * hv(i, 85), 0); _o.scale.setScalar(s * Math.max(0, 1 - age / 4)); _o.updateMatrix();
    (i < NECL ? eclats : eclatsLum).setMatrixAt(i < NECL ? i : i - NECL, _o.matrix);
  }
  eclats.instanceMatrix.needsUpdate = eclatsLum.instanceMatrix.needsUpdate = true;
  etincelles(t, c0, tCiel, { n: 500, v: 22, vie: 2.4, taille: .6, g: 4 });
  etincelles(t, c0, tCiel, { n: 200, v: 14, vie: 2.0, cs: [C(0xffffff), C(0xe0a0ff), C(0x8040ff)], taille: .5, g: 3, graine: 30 });
  lueur(c0, 0xfff0c0, Math.max(0, 1 - age * 1.5) * .8, 10 + age * 8);
  anneau(c0, t, tCiel, { r: 30, vie: 1.2, rx: 0, coul: 0xffe080 });
}

// ---------- sous-titres mot par mot ----------
const elMot = document.getElementById("mot"), elTitre = document.getElementById("titre"), elFlash = document.getElementById("flash");
const MOTS = NARR.flatMap(n => n.mots);
let motCourant = null;
function sousTitres(t) {
  let m = null;
  for (const w of MOTS) { if (t >= w[1] - .02 && t < w[2] + .12) m = w; }
  if (!m) { elMot.style.opacity = 0; return; }
  if (m !== motCourant) { motCourant = m; elMot.textContent = m[0].replace(/[,.…]+$/, ""); elMot.className = m[3] ? "j" : ""; }
  const age = t - m[1], k = expoOut(clamp(age / .16));
  elMot.style.opacity = clamp(age / .05);
  elMot.style.transform = `scale(${lerp(m[3] ? 1.45 : 1.25, 1, k)}) rotate(${(1 - k) * (hash(m[1]) - .5) * 8}deg)`;
}
function titre(t) {
  const a = t - tTitre - .45; if (a < 0) { elTitre.style.opacity = 0; return; }
  const k = expoOut(clamp(a / .5)); elTitre.style.opacity = clamp(a / .15);
  elTitre.style.transform = `scale(${lerp(2.2, 1, k)})`; elTitre.style.filter = `blur(${(1 - k) * 14}px)`;
}

// ---------- image ----------
const X = new THREE.Vector3(), A = new THREE.Vector3();
function flouMouvement(t) {
  let dx = 0, dy = 0; const dt = 1 / 30, p = PLANS.find(q => t >= q.a && t < q.b);
  if (p && t - dt >= p.a) {
    appliqueCam(t); camera.updateMatrixWorld(); X.copy(ciblePt); A.copy(X).project(camera); const ax = A.x, ay = A.y;
    appliqueCam(t - dt); camera.updateMatrixWorld(); A.copy(X).project(camera); dx = (ax - A.x) * .22; dy = (ay - A.y) * .22;
  }
  const L = Math.hypot(dx, dy); if (L > .03) { dx *= .03 / L; dy *= .03 / L; }
  finition.uniforms.uDir.value.set(dx, dy * W / H);
}
function rendAt(t, sansRendu) {
  t = clamp(t, 0, DUREE - .001);
  flouMouvement(t); appliqueCam(t);
  // ambiance (ciel rouge entre l'arrivée du monstre et sa défaite)
  const rg = lisse(PL.ciel.a + .3, PL.ciel.b - .2, t) * (1 - lisse(tCiel + .2, tCiel + 2.2, t));
  ciel.material.uniforms.uR.value = rg;
  scene.fog.color.set(0xa86aa0).lerp(C(0x5a1418), rg);
  hemi.color.set(0xc9b0ff).lerp(C(0xff7a6a), rg); hemi.intensity = lerp(1.35, 1.0, rg);
  contre.color.set(0xff8a70).lerp(C(0xff3a20), rg);
  finition.uniforms.uRouge.value = rg * .8; finition.uniforms.uT.value = Math.floor(t * 30) * .37;
  finition.uniforms.uOr.value = lisse(tAllume, tAllume + .4, t) * (1 - lisse(PL.fete.a, PL.fete.a + 1, t)) * .4;
  const scint = rg > .05 && rg < .99 ? .5 + .5 * Math.abs(Math.sin(t * 23)) * (Math.sin(t * 7) > -.3 ? 1 : .2) : 1;
  majLanternes(t, scint); majPetales(t);
  // remise à zéro des effets
  NA.debut(); NN.debut(); necl = 0; nann = 0; ECL.forEach(e => { e.c.visible = e.h.visible = false; });
  for (const m of [glaces, pierres, brioches, celestes]) { m.k = 0; }
  eclats.count = 0; eclatsLum.count = 0; rayon.visible = false;
  lumOr.intensity = 0; lumFeu.forEach(l => l.intensity = 0); lumEclair.intensity = 0;
  for (const p of PERSOS) { p.g.visible = false; p.g.rotation.x = 0; }
  monstre.g.visible = false;
  // torii : intact puis brisé
  const kt = clamp((t - tTorii) / 1.6);
  if (t < tTorii) { kasagi.position.set(0, 7, 0); kasagi.rotation.set(0, 0, 0); nuki.position.y = 5.9; nuki.rotation.set(0, 0, 0); piliers.forEach(p => p.rotation.set(0, 0, 0)); }
  else {
    const g = Math.min(kt * 1.6, 1); kasagi.position.set(-1.5 * g, Math.max(.4, 7 - 9 * g * g), 1.5 * g); kasagi.rotation.set(.5 * g, 0, -.7 * g);
    nuki.position.y = Math.max(.25, 5.9 - 8 * g * g); nuki.rotation.set(0, .3 * g, .5 * g);
    piliers.forEach((p, i) => p.rotation.set(0, 0, (i ? -1 : 1) * Math.min(1.45, kt * kt * 2.2)));
  }
  // scène courante
  window.__caches = 0;
  const p = PLANS.find(q => t >= q.a && t < q.b) || PLANS[PLANS.length - 1];
  SCENES[p.scene].run(t, t - p.a, p.b - p.a);
  for (const q of PERSOS) if (q.g.visible && q !== kai && Math.hypot(q.g.position.x - camera.position.x, q.g.position.z - camera.position.z) < 1.3 && camera.position.y < 2.6) { q.g.visible = false; window.__caches++; }
  glaces.count = glaces.k; pierres.count = pierres.k; brioches.count = brioches.k; celestes.count = celestes.k;
  for (const m of [glaces, pierres, brioches, celestes]) m.instanceMatrix.needsUpdate = true;
  // lumière clé et ombres centrées sur l'action
  cle.target.position.copy(ciblePt).setY(0); cle.position.copy(cle.target.position).add(V(9, 18, 12));
  const uE = H / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
  NA.fin(uE); NN.fin(uE);
  elFlash.style.opacity = Math.max(0, 1 - Math.abs(t - tAllume) / .25) * .5 + Math.max(0, 1 - (t - tCiel) / .3) * (t >= tCiel ? .45 : 0) + Math.max(0, 1 - (t - PL.secret.a) / .2) * (t >= PL.secret.a ? .6 : 0);
  if (sansRendu) return;
  sousTitres(t); titre(t);
  composer.render();
}
window.__rendAt = rendAt; window.__dbg = { scene, camera, THREE, kai, monstre, ciblePt };
window.addEventListener("hf-seek", e => rendAt(e.detail.time));
const tlm = window.__timelines.main;
tlm.eventCallback("onUpdate", () => rendAt(tlm.time()));
// préparation : un rendu par plan pour compiler les shaders
for (const p of PLANS) rendAt((p.a + p.b) / 2);
rendAt(window.__hfThreeTime || 0);
window.__pret = true;
let pilote = false;
const racine = document.getElementById("root");
function tenir() { if (pilote) return; const k = Math.min(innerWidth / W, innerHeight / H); racine.style.transformOrigin = "0 0"; racine.style.transform = `translate(${(innerWidth - W * k) / 2}px, ${(innerHeight - H * k) / 2}px) scale(${k})`; document.body.style.overflow = "hidden"; }
window.addEventListener("hf-seek", () => { pilote = true; tlm.pause(); racine.style.transform = ""; });
tlm.eventCallback("onComplete", () => { if (!pilote) tlm.restart(); });
setTimeout(() => { if (pilote || window.__hfThreeTime || navigator.webdriver) return; tenir(); addEventListener("resize", tenir); tlm.play(); }, 400);
