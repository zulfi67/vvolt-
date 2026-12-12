// Moteur commun des courts métrages 3D verticaux (personnages en blocs).
// Rendu Three.js image par image : chaque instant t est entièrement recalculé (aucun état caché).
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
export { THREE, RoundedBoxGeometry };

export const W = 1080, H = 1920;
export const NARR = window.NARR, PLANS = window.PLANS, DUREE = window.DUREE;
export const PL = Object.fromEntries(PLANS.map(p => [p.scene, p]));

// ---------- outils ----------
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, u) => a + (b - a) * u;
export const lisse = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const expoOut = t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
export const doux = t => .5 - .5 * Math.cos(Math.PI * clamp(t));
export const hash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const hv = (i, k) => hash(i * 17.3 + k * 3.71);
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const R = rng(42);
export const choix = a => a[Math.floor(R() * a.length)];
export const C = h => new THREE.Color(h);
export function motT(debut, scene, defaut) {
  const p = PL[scene];
  for (const n of NARR) for (const m of n.mots) if (m[1] >= p.a - .01 && m[1] < p.b && m[0].toLowerCase().replace(/^[«"]/, "").startsWith(debut.toLowerCase())) return m[1];
  return p.a + (defaut ?? .5) * (p.b - p.a);
}
export const hex = n => typeof n === "string" ? n : "#" + n.toString(16).padStart(6, "0");

// ---------- rendu ----------
const canvas = document.getElementById("scene");
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(50, W / H, .1, 600);

// ---------- textures ----------
export function toile(w, h, f) { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); return c; }
export function tex(c, rep) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; }
export const texPoint = new THREE.CanvasTexture(toile(64, 64, g => {
  const d = g.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, "rgba(255,255,255,1)"); d.addColorStop(.35, "rgba(255,255,255,.75)"); d.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = d; g.fillRect(0, 0, 64, 64);
}));
const cacheMat = new Map();
export function matC(col, rough = .75, metal = 0) { const k = col + ":" + rough + ":" + metal; if (!cacheMat.has(k)) cacheMat.set(k, new THREE.MeshStandardMaterial({ color: col, roughness: rough, metalness: metal })); return cacheMat.get(k); }
export function matLum(col, k = 2) { return new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), toneMapped: false }); }

// ---------- géométrie statique fusionnée ----------
const STAT = new Map(); const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
export function stat(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _m.compose(V(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), V(sx, sy, sz));
  const g = geo.index ? geo.toNonIndexed() : geo.clone(); g.applyMatrix4(_m);
  for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(k)) g.deleteAttribute(k);
  g.clearGroups(); if (!STAT.has(mat)) STAT.set(mat, []); STAT.get(mat).push(g);
}
export function figeStatique() {
  for (const [m, gs] of STAT) { const mesh = new THREE.Mesh(mergeGeometries(gs), m); mesh.castShadow = mesh.receiveShadow = true; scene.add(mesh); }
  STAT.clear();
}
export const BOX = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export function pivot(par, x, y, z) { const o = new THREE.Group(); o.position.set(x, y, z); par.add(o); return o; }
export function bloc(par, w, h, d, m, x, y, z, r = .025) { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, r), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; par.add(o); return o; }

// ---------- ciel, brouillard, lumières (ambiances interpolées) ----------
export const ciel = new THREE.Mesh(new THREE.SphereGeometry(500, 48, 24), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { uH: { value: C(0x335) }, uM: { value: C(0x88a) }, uO: { value: C(0xfca) }, uS: { value: C(0xfc8) }, uSd: { value: V(0, .1, -1).normalize() }, uEt: { value: 0 }, uNu: { value: 0 } },
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position = p.xyww; }`,
  fragmentShader: `uniform vec3 uH, uM, uO, uS, uSd; uniform float uEt, uNu; varying vec3 vP;
    float h1(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719))) * 43758.5453); }
    float bruit(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
      float a = h1(vec3(i,0.)), b = h1(vec3(i+vec2(1,0),0.)), c = h1(vec3(i+vec2(0,1),0.)), d = h1(vec3(i+vec2(1,1),0.));
      return mix(mix(a,b,f.x), mix(c,d,f.x), f.y); }
    void main(){
      float h = vP.y;
      vec3 c = h > .16 ? mix(uM, uH, smoothstep(.16,.8,h)) : mix(uO, uM, smoothstep(-.04,.16,h));
      float s = max(0., dot(vP, uSd)); c += uS * (pow(s,60.)*1.2 + pow(s,8.)*.3);
      if (uEt > 0.) { vec3 q = floor(vP * 260.); float e = step(.9975, h1(q)); c += vec3(e) * uEt * smoothstep(.05,.3,h); }
      if (uNu > 0.) { vec2 uv = vP.xz / max(.08, vP.y) * 1.6; float n = bruit(uv) * .6 + bruit(uv*2.3) * .3 + bruit(uv*5.1) * .1;
        c = mix(c, mix(uM, vec3(1.), .25) * .9, smoothstep(.45,.8,n) * uNu * smoothstep(.02,.25,h)); }
      gl_FragColor = vec4(pow(c, vec3(2.2)), 1.);
    }`,
}));
scene.add(ciel);
scene.fog = new THREE.Fog(0x8899bb, 40, 220);
export const hemi = new THREE.HemisphereLight(0xc9d8ff, 0x5a4a50, 1.3); scene.add(hemi);
export const cle = new THREE.DirectionalLight(0xfff0e0, 2.4); cle.castShadow = true;
cle.shadow.mapSize.set(2048, 2048); Object.assign(cle.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 90 });
cle.shadow.bias = -.0004; cle.shadow.normalBias = .03; cle.shadow.radius = 3; scene.add(cle, cle.target);
export const contre = new THREE.DirectionalLight(0xffb090, 1.4); contre.position.set(0, 12, -60); scene.add(contre);
// petites lumières ponctuelles réutilisables
const LUMS = [0, 1, 2, 3, 4].map(() => { const l = new THREE.PointLight(0xffffff, 0, 16, 1.6); scene.add(l); return l; });
let nlum = 0;
export function lumiere(p, col, i, d = 16) { if (nlum >= LUMS.length) return; const l = LUMS[nlum++]; l.position.copy(p); l.color.set(col); l.intensity = i; l.distance = d; }
// une ambiance = couleurs du ciel + lumières + brouillard
export function ambiance(a) {
  return Object.assign({ haut: 0x3a5aa8, mil: 0x88aadd, hor: 0xffd8b0, soleil: 0xffe0b0, sd: [0, .12, -1], etoiles: 0, nuages: .4,
    brume: 0x99aacc, bp: [40, 220], hemi: [0xd0e0ff, 0x6a5a50, 1.3], cle: [0xfff0e0, 2.4], contre: [0xffb090, 1.4], expo: 1.05 }, a);
}
function mixC(a, b, u) { return new THREE.Color(a).lerp(new THREE.Color(b), u); }
export function regleAmbiance(a, b = a, u = 0) {
  const U = ciel.material.uniforms;
  U.uH.value.copy(mixC(a.haut, b.haut, u)); U.uM.value.copy(mixC(a.mil, b.mil, u)); U.uO.value.copy(mixC(a.hor, b.hor, u)); U.uS.value.copy(mixC(a.soleil, b.soleil, u));
  U.uSd.value.set(lerp(a.sd[0], b.sd[0], u), lerp(a.sd[1], b.sd[1], u), lerp(a.sd[2], b.sd[2], u)).normalize();
  U.uEt.value = lerp(a.etoiles, b.etoiles, u); U.uNu.value = lerp(a.nuages, b.nuages, u);
  scene.fog.color.copy(mixC(a.brume, b.brume, u)); scene.fog.near = lerp(a.bp[0], b.bp[0], u); scene.fog.far = lerp(a.bp[1], b.bp[1], u);
  hemi.color.copy(mixC(a.hemi[0], b.hemi[0], u)); hemi.groundColor.copy(mixC(a.hemi[1], b.hemi[1], u)); hemi.intensity = lerp(a.hemi[2], b.hemi[2], u);
  cle.color.copy(mixC(a.cle[0], b.cle[0], u)); cle.intensity = lerp(a.cle[1], b.cle[1], u);
  contre.color.copy(mixC(a.contre[0], b.contre[0], u)); contre.intensity = lerp(a.contre[1], b.contre[1], u);
  renderer.toneMappingExposure = lerp(a.expo, b.expo, u);
}

// ---------- personnages en blocs ----------
const FACES = new Map();
export function texVisage(type, e, masque = null, lueur = "#ffd84a") {
  const k = [type, e, masque, lueur].join("|"); if (FACES.has(k)) return FACES.get(k);
  const c = toile(256, 256, (g) => {
    g.clearRect(0, 0, 256, 256); g.lineCap = "round"; g.lineJoin = "round";
    const N = "#1b1414", ex = [84, 172], ey = 118;
    if (masque) { g.fillStyle = masque; g.beginPath(); g.roundRect(40, 88, 176, 62, 26); g.fill(); }
    const sourcils = (a, h = 0) => { g.strokeStyle = N; g.lineWidth = 9; for (const [i, x] of ex.entries()) { const s = i ? -1 : 1; g.beginPath(); g.moveTo(x - 20, 82 - h - s * a * 10); g.lineTo(x + 20, 82 - h + s * a * 10); g.stroke(); } };
    const yeux = (rx = 13, ry = 21) => { for (const x of ex) { if (masque) { g.fillStyle = "#fff"; g.beginPath(); g.ellipse(x, ey, rx + 5, ry + 4, 0, 0, 7); g.fill(); } g.fillStyle = N; g.beginPath(); g.ellipse(x, ey, rx, ry, 0, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(x + rx * .3, ey - ry * .4, rx * .38, 0, 7); g.fill(); } };
    const joues = () => { g.fillStyle = "rgba(255,110,120,.35)"; for (const x of [56, 200]) { g.beginPath(); g.ellipse(x, 160, 18, 10, 0, 0, 7); g.fill(); } };
    const bouche = f => { g.strokeStyle = N; g.fillStyle = "#5a1414"; g.lineWidth = 8; f(); };
    if (type === "fille") { g.strokeStyle = N; g.lineWidth = 5; for (const x of ex) { g.beginPath(); g.moveTo(x + 10, ey - 18); g.lineTo(x + 20, ey - 26); g.stroke(); } joues(); }
    if (type === "vieux") { g.fillStyle = "#e8e8e8"; g.beginPath(); g.ellipse(100, 168, 30, 14, -.2, 0, 7); g.ellipse(156, 168, 30, 14, .2, 0, 7); g.fill(); }
    if (type === "moustache") { g.fillStyle = "#2a1a12"; g.beginPath(); g.ellipse(104, 160, 26, 10, -.25, 0, 7); g.ellipse(152, 160, 26, 10, .25, 0, 7); g.fill(); }
    if (type === "barbe") { g.fillStyle = "rgba(30,20,15,.85)"; g.beginPath(); g.moveTo(56, 150); g.quadraticCurveTo(128, 260, 200, 150); g.lineTo(184, 150); g.quadraticCurveTo(128, 222, 72, 150); g.fill(); }
    const lum = () => { for (const x of ex) { g.shadowColor = lueur; g.shadowBlur = 24; g.fillStyle = lueur; g.beginPath(); g.ellipse(x, ey, 15, 20, 0, 0, 7); g.fill(); g.shadowBlur = 0; g.fillStyle = "#fffbe8"; g.beginPath(); g.ellipse(x, ey, 7, 11, 0, 0, 7); g.fill(); } };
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
        bouche(() => { g.fillStyle = "#fff"; g.beginPath(); g.roundRect(94, 162, 68, 30, 8); g.fill(); g.stroke(); g.lineWidth = 4; for (let x = 108; x < 160; x += 14) { g.beginPath(); g.moveTo(x, 162); g.lineTo(x, 192); g.stroke(); } }); break;
      case "colere": case "determine": sourcils(.9, 0); yeux(13, e === "colere" ? 16 : 19); bouche(() => { g.beginPath(); g.moveTo(104, 176); g.lineTo(152, 172); g.stroke(); }); break;
      case "cri": sourcils(.8, 0); yeux(13, 18); bouche(() => { g.beginPath(); g.moveTo(92, 156); g.lineTo(164, 156); g.quadraticCurveTo(160, 212, 128, 212); g.quadraticCurveTo(96, 212, 92, 156); g.fill(); g.stroke(); }); break;
      case "moque":
        g.strokeStyle = N; g.lineWidth = 9; g.beginPath(); g.moveTo(64, 92); g.lineTo(104, 88); g.stroke(); g.beginPath(); g.moveTo(152, 76); g.lineTo(192, 84); g.stroke();
        for (const x of ex) { g.fillStyle = N; g.beginPath(); g.ellipse(x, ey + 4, 13, 14, 0, 0, Math.PI); g.fill(); g.lineWidth = 7; g.beginPath(); g.moveTo(x - 17, ey + 2); g.lineTo(x + 17, ey + 2); g.stroke(); }
        bouche(() => { g.beginPath(); g.moveTo(100, 176); g.quadraticCurveTo(140, 188, 164, 164); g.stroke(); }); break;
      case "mechant": sourcils(1.0, 0); yeux(12, 14); bouche(() => { g.beginPath(); g.moveTo(92, 166); g.quadraticCurveTo(130, 196, 166, 158); g.stroke(); }); break;
      case "surpris": sourcils(-.3, 14); yeux(15, 24); bouche(() => { g.beginPath(); g.ellipse(128, 182, 11, 14, 0, 0, 7); g.fill(); g.stroke(); }); break;
      case "ferme": sourcils(.5, 0); g.strokeStyle = N; g.lineWidth = 9; for (const x of ex) { g.beginPath(); g.moveTo(x - 16, ey + 2); g.lineTo(x + 16, ey + 2); g.stroke(); } bouche(() => { g.beginPath(); g.moveTo(106, 176); g.lineTo(150, 176); g.stroke(); }); break;
      case "fatigue": sourcils(-.4, 0); for (const x of ex) { g.fillStyle = N; g.beginPath(); g.ellipse(x, ey + 6, 13, 12, 0, 0, Math.PI); g.fill(); g.lineWidth = 7; g.strokeStyle = N; g.beginPath(); g.moveTo(x - 17, ey + 4); g.lineTo(x + 17, ey + 4); g.stroke(); }
        g.fillStyle = "rgba(90,70,140,.5)"; for (const x of ex) { g.beginPath(); g.ellipse(x, ey + 30, 16, 6, 0, 0, 7); g.fill(); } bouche(() => { g.beginPath(); g.moveTo(108, 178); g.lineTo(148, 180); g.stroke(); }); break;
      case "hypno":
        for (const x of ex) { g.strokeStyle = "#b040ff"; g.lineWidth = 5; g.beginPath(); for (let a = 0; a < 18; a += .2) { const r = a * 1.3; g.lineTo(x + Math.cos(a) * r, ey + Math.sin(a) * r); } g.stroke(); }
        bouche(() => { g.beginPath(); g.ellipse(128, 182, 10, 6, 0, 0, 7); g.fill(); }); break;
      case "eveil": sourcils(.9, 0); lum(); bouche(() => { g.beginPath(); g.moveTo(106, 176); g.lineTo(150, 174); g.stroke(); }); break;
      case "eveilSourire": sourcils(.6, 0); lum(); bouche(() => { g.beginPath(); g.moveTo(96, 166); g.quadraticCurveTo(132, 196, 164, 160); g.stroke(); }); break;
      case "fier": sourcils(.4, 2); yeux(); bouche(() => { g.beginPath(); g.moveTo(98, 166); g.quadraticCurveTo(132, 196, 162, 160); g.stroke(); }); break;
      case "degoute": sourcils(-.4, 4); yeux(12, 14); bouche(() => { g.beginPath(); g.moveTo(96, 178); g.quadraticCurveTo(112, 166, 128, 178); g.quadraticCurveTo(144, 190, 160, 176); g.stroke(); }); break;
      default: sourcils(0, 2); yeux(); bouche(() => { g.beginPath(); g.moveTo(104, 168); g.quadraticCurveTo(128, 186, 152, 168); g.stroke(); });
    }
  });
  const t = tex(c); FACES.set(k, t); return t;
}
export function texTorse(coul, type, emb) {
  return tex(toile(128, 128, (g, w, h) => {
    g.fillStyle = coul; g.fillRect(0, 0, w, h);
    if (type === "sweat") { g.fillStyle = "rgba(0,0,0,.18)"; g.fillRect(28, 78, 72, 34); g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 4; g.beginPath(); g.moveTo(52, 0); g.lineTo(50, 40); g.moveTo(76, 0); g.lineTo(78, 40); g.stroke(); }
    if (type === "tshirt") { g.fillStyle = "rgba(255,255,255,.85)"; g.beginPath(); g.arc(64, 60, 18, 0, 7); g.fill(); g.fillStyle = coul; g.beginPath(); g.arc(64, 60, 9, 0, 7); g.fill(); }
    if (type === "costume") { g.fillStyle = "#f4f4f4"; g.beginPath(); g.moveTo(44, 0); g.lineTo(64, 60); g.lineTo(84, 0); g.fill(); g.fillStyle = "#c02a2a"; g.beginPath(); g.moveTo(58, 8); g.lineTo(70, 8); g.lineTo(66, 60); g.lineTo(62, 60); g.fill(); }
    if (type === "manteau") { g.fillStyle = "rgba(255,255,255,.08)"; g.fillRect(60, 0, 8, h); g.fillStyle = "#888"; for (let y = 30; y < 120; y += 26) { g.beginPath(); g.arc(50, y, 4, 0, 7); g.arc(78, y, 4, 0, 7); g.fill(); } }
    if (type === "blouse") { g.fillStyle = "#f2f2f2"; g.fillRect(0, 0, w, h); g.fillStyle = "#ddd"; g.fillRect(62, 0, 4, h); g.fillStyle = "#8ac"; g.fillRect(80, 30, 26, 18); }
    if (type === "robe") { g.fillStyle = "rgba(255,255,255,.7)"; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(16 + (i % 3) * 48, 18 + Math.floor(i / 3) * 44, 6, 0, 7); g.fill(); } }
    if (emb) {
      g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, 104, w, 14); g.fillStyle = emb.ceinture || "#ffd84a"; g.fillRect(0, 106, w, 10); g.fillRect(54, 102, 20, 18);
      g.fillStyle = emb.fond; g.beginPath(); g.arc(64, 50, 30, 0, 7); g.fill(); g.strokeStyle = emb.coul; g.lineWidth = 5; g.stroke();
      g.fillStyle = emb.coul;
      if (emb.symbole === "eclair") { g.beginPath(); g.moveTo(70, 24); g.lineTo(48, 54); g.lineTo(62, 54); g.lineTo(56, 78); g.lineTo(80, 44); g.lineTo(66, 44); g.closePath(); g.fill(); }
      else if (emb.symbole === "oeil") { g.beginPath(); g.ellipse(64, 50, 22, 12, 0, 0, 7); g.fill(); g.fillStyle = emb.fond; g.beginPath(); g.arc(64, 50, 7, 0, 7); g.fill(); }
      else { g.font = "900 46px Lilita, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(emb.symbole, 64, 54); }
    }
  }));
}
export const DYN = [];           // objets cachés au début de chaque image, montrés par les scènes
export const PERSOS = [];
let nid = 0;
export class Perso {
  constructor(o) {
    o = Object.assign({ face: "garcon", type: "tshirt", taille: 1, id: nid++ }, o); this.o = o; PERSOS.push(this); DYN.push(this);
    this.g = new THREE.Group(); scene.add(this.g);
    this.c = new THREE.Group(); this.c.scale.setScalar(o.taille); this.g.add(this.c);
    const peau = matC(hex(o.peau), .6), haut = matC(hex(o.haut), o.brillant ? .35 : .8, o.brillant ? .2 : 0), bas = matC(hex(o.bas), .85), ch = matC(hex(o.chaus || 0x2a2228), .7);
    const mains = o.gants ? matC(hex(o.gants), .5) : peau;
    this.jg = pivot(this.c, -.155, .8, 0); this.jd = pivot(this.c, .155, .8, 0);
    for (const j of [this.jg, this.jd]) { bloc(j, .3, .74, .3, bas, 0, -.37, 0); bloc(j, .32, o.bottes ? .34 : .14, .36, ch, 0, o.bottes ? -.63 : -.73, .02); }
    this.t = pivot(this.c, 0, .8, 0);
    const front = new THREE.MeshStandardMaterial({ map: texTorse(hex(o.haut), o.type, o.embleme), roughness: .7 });
    const torse = new THREE.Mesh(new THREE.BoxGeometry(.62, .8, .32), [haut, haut, haut, haut, front, haut]); torse.position.y = .4; torse.castShadow = true; this.t.add(torse);
    if (o.type === "robe") bloc(this.t, .74, .3, .42, haut, 0, .02, 0);
    if (o.type === "manteau") { bloc(this.t, .7, .62, .4, haut, 0, -.28, 0); }
    if (o.cape) {
      this.cape = pivot(this.t, 0, .78, -.17);
      const m = new THREE.MeshStandardMaterial({ color: hex(o.cape), roughness: .6, side: THREE.DoubleSide });
      const cp = new THREE.Mesh(new THREE.BoxGeometry(.66, 1.25, .04), m); cp.position.set(0, -.62, -.02); cp.castShadow = true; this.cape.add(cp);
      bloc(this.t, .7, .1, .36, m, 0, .76, -.02, .03);
    }
    this.bg = pivot(this.t, -.47, .72, 0); this.bd = pivot(this.t, .47, .72, 0);
    for (const b of [this.bg, this.bd]) {
      const manche = o.type === "tshirt" || o.type === "robe" ? .32 : .62;
      bloc(b, .3, manche, .3, haut, 0, -manche / 2 + .06, 0); bloc(b, .28, .76 - manche, .28, mains, 0, -manche - (.76 - manche) / 2 + .06, 0);
      b.main = pivot(b, 0, -.72, 0);
    }
    this.tp = pivot(this.t, 0, .8, 0);
    bloc(this.tp, .6, .6, .6, peau, 0, .31, 0, .07);
    this.visMat = new THREE.MeshStandardMaterial({ map: texVisage(o.face, "neutre", o.masque, o.lueur), transparent: true, roughness: .7, polygonOffset: true, polygonOffsetFactor: -2 });
    this.vis = new THREE.Mesh(new THREE.PlaneGeometry(.56, .56), this.visMat); this.vis.position.set(0, .31, .302); this.tp.add(this.vis);
    this.lueur = new THREE.Group(); this.tp.add(this.lueur); this.lueur.visible = false;
    for (const x of [-.097, .097]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.075, .095), matLum(o.lueur || 0xffe070, 1.2)); p.position.set(x, .33, .306); this.lueur.add(p); }
    this.cheveux = pivot(this.tp, 0, 0, 0); this.coiffure(o);
    if (o.accessoire) o.accessoire(this);
    this.expr = "neutre";
  }
  coiffure(o) {
    const m = matC(hex(o.cheveux ?? 0x222222), .7), h = this.cheveux;
    const cap = () => { bloc(h, .66, .18, .66, m, 0, .64, 0, .04); bloc(h, .66, .4, .14, m, 0, .45, -.27, .03); };
    switch (o.coiffure) {
      case "meche": cap(); for (let i = 0; i < 4; i++) { const b = bloc(h, .2, .18, .14, m, -.21 + i * .14, .55, .28, .03); b.rotation.z = (i - 1.5) * .25; b.rotation.x = -.3; }
        bloc(h, .1, .24, .5, m, -.33, .5, 0); bloc(h, .1, .24, .5, m, .33, .5, 0); for (let i = 0; i < 3; i++) { const b = bloc(h, .18, .2, .18, m, -.16 + i * .16, .76, -.05 + (i % 2) * .1, .03); b.rotation.z = (i - 1) * .5; } break;
      case "pics": bloc(h, .64, .14, .64, m, 0, .63, 0, .03); bloc(h, .64, .36, .12, m, 0, .45, -.27);
        for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, b = bloc(h, .16, .34, .16, m, Math.cos(a) * .2, .78, Math.sin(a) * .2, .02); b.rotation.set(Math.sin(a) * .7, 0, -Math.cos(a) * .7); }
        for (let i = 0; i < 4; i++) { const b = bloc(h, .14, .22, .1, m, -.21 + i * .14, .58, .3, .02); b.rotation.x = -.6; } break;
      case "couettes": cap(); bloc(h, .66, .14, .1, m, 0, .58, .29, .03);
        for (const s of [-1, 1]) { const p = bloc(h, .22, .42, .22, m, s * .42, .42, -.08, .06); p.rotation.z = s * .35; bloc(h, .12, .08, .12, matC("#ffe23a", .5), s * .37, .6, -.08); } break;
      case "queue": cap(); bloc(h, .66, .14, .1, m, 0, .58, .29, .03); { const q = bloc(h, .2, .5, .2, m, 0, .38, -.42, .06); q.rotation.x = .5; } break;
      case "chignons": cap(); bloc(h, .66, .12, .1, m, 0, .58, .29, .03); for (const s of [-1, 1]) bloc(h, .24, .24, .24, m, s * .24, .78, -.04, .08); break;
      case "long": cap(); bloc(h, .7, .62, .16, m, 0, .28, -.28, .04); bloc(h, .12, .62, .5, m, -.34, .3, -.04); bloc(h, .12, .62, .5, m, .34, .3, -.04); bloc(h, .66, .12, .1, m, 0, .58, .29); break;
      case "casquette": { const k = matC(hex(o.cheveux2 || 0xe03a3a), .6); bloc(h, .66, .22, .66, k, 0, .66, 0, .05); bloc(h, .5, .05, .3, k, 0, .58, .42, .02); bloc(h, .66, .3, .12, m, 0, .42, -.28); break; }
      case "chapeau": { const k = matC(hex(o.cheveux2 || 0x161618), .6); bloc(h, .9, .05, .9, k, 0, .62, 0, .02); bloc(h, .6, .32, .6, k, 0, .8, 0, .05); bloc(h, .62, .06, .62, matC("#5a1a1a", .6), 0, .67, 0, .01); break; }
      case "casque": { const k = matC(hex(o.cheveux2 || 0x2a2a3a), .4, .3); bloc(h, .68, .34, .68, k, 0, .55, 0, .1); bloc(h, .7, .12, .7, k, 0, .4, -.02, .04); break; }
      case "court": cap(); bloc(h, .66, .12, .1, m, 0, .6, .29, .03); break;
      case "gomina": bloc(h, .66, .2, .66, m, 0, .66, 0, .05); bloc(h, .66, .4, .14, m, 0, .45, -.27, .03); { const b = bloc(h, .5, .16, .3, m, .06, .76, .2, .06); b.rotation.z = -.15; } break;
      default: break;
    }
  }
  set(e) {
    const o = Object.assign({ x: 0, y: 0, z: 0, rx: 0, ry: 0, marche: null, amp: .7, bg: [0, -.06], bd: [0, .06], tete: [0, 0], penche: 0, saut: 0, expr: null, tremble: 0, jambes: null, roulis: 0, cape: .1 }, e);
    this.g.visible = true;
    this.g.position.set(o.x + (o.tremble ? (hash(o.tremble * 91 + this.o.id) - .5) * .03 : 0), o.y + o.saut, o.z);
    this.g.rotation.set(o.rx, o.ry, o.roulis, "YXZ");
    let jg = 0, jd = 0, bob = 0, bgx = o.bg[0], bdx = o.bd[0];
    if (o.marche !== null) { const s = Math.sin(o.marche); jg = s * o.amp; jd = -s * o.amp; bob = Math.abs(Math.cos(o.marche)) * .06 * o.amp; if (o.bg[0] === 0) bgx = -s * o.amp * .9; if (o.bd[0] === 0) bdx = s * o.amp * .9; }
    if (o.jambes) { jg = o.jambes[0]; jd = o.jambes[1]; }
    this.jg.rotation.set(jg, 0, o.jambes?.[2] || 0); this.jd.rotation.set(jd, 0, -(o.jambes?.[2] || 0));
    this.c.position.y = bob; this.t.rotation.set(o.penche, 0, 0);
    this.bg.rotation.set(bgx, 0, o.bg[1]); this.bd.rotation.set(bdx, 0, o.bd[1]);
    this.tp.rotation.set(o.tete[0], o.tete[1], 0);
    if (o.expr && o.expr !== this.expr) { this.expr = o.expr; this.visMat.map = texVisage(this.o.face, o.expr, this.o.masque, this.o.lueur); }
    this.lueur.visible = o.expr === "eveil" || o.expr === "eveilSourire";
    if (this.cape) this.cape.rotation.x = o.cape + Math.sin(o.marche ?? (this.o.id + performance.now() * 0)) * .03;
    return this;
  }
  main(cote) { this.g.updateMatrixWorld(true); return (cote === "g" ? this.bg : this.bd).main.getWorldPosition(new THREE.Vector3()); }
  mains() { return this.main("g").lerp(this.main("d"), .5); }
  tete() { this.g.updateMatrixWorld(true); return this.tp.localToWorld(V(0, .31, 0)); }
}

// ---------- géant (monstre ou robot) ----------
export class Geant {
  constructor(o = {}) {
    o = Object.assign({ k: 2.6, peau: 0x3b2063, ventre: 0x6a4a9a, fonce: 0x22123a, yeux: [4, .5, .2], lave: 0xc040ff, robot: false }, o); this.o = o; DYN.push(this);
    this.g = new THREE.Group(); scene.add(this.g); this.k = o.k;
    this.c = new THREE.Group(); this.c.scale.setScalar(this.k); this.g.add(this.c);
    const metal = o.robot ? .55 : 0, rough = o.robot ? .35 : .55;
    const peau = new THREE.MeshStandardMaterial({ color: o.peau, roughness: rough, metalness: metal }), ventre = matC(hex(o.ventre), .5, metal), fonce = matC(hex(o.fonce), .5, metal);
    const os = matC("#efe2c4", .5), lave = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: o.lave, emissiveIntensity: 2.4 });
    this.yeuxMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(...o.yeux), toneMapped: false });
    this.jg = pivot(this.c, -.62, 1.5, 0); this.jd = pivot(this.c, .62, 1.5, 0);
    for (const j of [this.jg, this.jd]) { bloc(j, .9, 1.3, .9, peau, 0, -.62, 0, .1); bloc(j, 1.05, .34, 1.25, fonce, 0, -1.33, .12, .08); }
    this.t = pivot(this.c, 0, 1.5, 0);
    bloc(this.t, 2.5, 2.3, 1.6, peau, 0, 1.15, 0, .22); bloc(this.t, 1.6, 1.4, .2, ventre, 0, 1.0, .8, .08);
    if (o.robot) {
      const coeur = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, .12, 24), lave); coeur.rotation.x = Math.PI / 2; coeur.position.set(0, 1.2, .93); this.t.add(coeur); this.coeur = coeur;
      for (let i = 0; i < 6; i++) bloc(this.t, .1, .1, .06, fonce, -.65 + (i % 3) * .65, .45 + Math.floor(i / 3) * 1.25, .92, .02);
      for (const sx of [-1, 1]) bloc(this.t, .3, 1.6, .3, fonce, sx * .9, 1.1, -.85, .05);
    } else {
      for (const [x, y, rz] of [[-.8, 1.7, .4], [.9, .7, -.3], [.3, 1.9, -.8], [-1.0, .5, 1.2]]) { const f = bloc(this.t, .5, .07, .05, lave, x, y, .82, .01); f.rotation.z = rz; }
      for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(.22, .7, 5), os); s.position.set(0, .5 + i * .42, -.9); s.rotation.x = -1.2; this.t.add(s); }
    }
    for (const sx of [-1, 1]) bloc(this.t, .95, .6, 1.05, fonce, sx * 1.45, 2.1, 0, .12);
    this.bras = [-1, 1].map(sx => {
      const p = pivot(this.t, sx * 1.6, 1.95, 0), a = pivot(p, 0, 0, 0);
      bloc(a, .75, 1.4, .75, peau, 0, -.7, 0, .1); bloc(a, .85, .95, .85, peau, 0, -1.65, 0, .1);
      const poing = bloc(a, 1.0, .9, 1.0, fonce, 0, -2.45, 0, .14);
      if (!o.robot) for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(.1, .3, 5), os); s.position.set(-.33 + i * .33, -.15, .55); s.rotation.x = Math.PI / 2; poing.add(s); }
      p.a = a; p.bout = pivot(a, 0, -2.5, 0); p.poing = poing; return p;
    });
    this.tp = pivot(this.t, 0, 2.3, 0);
    bloc(this.tp, 1.9, 1.3, 1.5, peau, 0, .95, .1, .2);
    if (o.robot) {
      bloc(this.tp, 1.6, .38, .1, matC("#101014", .2, .5), 0, 1.0, .86, .05);
      this.yeux = [bloc(this.tp, 1.4, .18, .06, this.yeuxMat, 0, 1.0, .92, .03)];
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .9, 8), fonce); ant.position.set(.6, 2.0, 0); this.tp.add(ant);
      const b = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), this.yeuxMat); b.position.set(.6, 2.45, 0); this.tp.add(b);
      for (let i = 0; i < 5; i++) bloc(this.tp, .16, .1, .06, matC("#c0c4cc", .3, .6), -.5 + i * .25, .5, .86, .02);
      this.mach = pivot(this.tp, 0, .38, -.3); bloc(this.mach, 1.5, .3, 1.2, fonce, 0, -.15, .45, .08);
    } else {
      for (const sx of [-1, 1]) { const c = new THREE.Mesh(new THREE.ConeGeometry(.22, 1.1, 8), os); c.position.set(sx * .75, 1.85, 0); c.rotation.z = -sx * .55; this.tp.add(c); }
      bloc(this.tp, 1.7, .24, .26, fonce, 0, 1.25, .86, .05);
      this.yeux = [-1, 1].map(sx => { const y = bloc(this.tp, .44, .2, .08, this.yeuxMat, sx * .42, 1.03, .87, .03); y.rotation.z = sx * .28; return y; });
      bloc(this.tp, 1.45, .55, .9, matC("#3a0612", .7), 0, .52, .38, .05);
      for (let i = 0; i < 6; i++) { const d = new THREE.Mesh(new THREE.ConeGeometry(.08, .24, 4), os); d.position.set(-.6 + i * .24, .4, .82); d.rotation.x = Math.PI; this.tp.add(d); }
      this.mach = pivot(this.tp, 0, .38, -.3); bloc(this.mach, 1.65, .36, 1.35, peau, 0, -.18, .48, .1);
    }
    this.bouche = pivot(this.tp, 0, .45, .7);
  }
  set(e) {
    const o = Object.assign({ visible: true, x: 0, y: 0, z: -30, ry: 0, rx: 0, rz: 0, marche: null, mach: 0, penche: 0, roulisT: 0, tete: [0, 0], bg: [0, -.1], bd: [0, .1], cibleG: null, cibleD: null, yeux: 1, tremble: 0, poingK: 1 }, e);
    this.g.visible = o.visible; if (!o.visible) return;
    this.g.position.set(o.x + (o.tremble ? Math.sin(o.tremble * 61) * .08 : 0), o.y, o.z); this.g.rotation.set(o.rx, o.ry, o.rz);
    let jg = 0, jd = 0, bob = 0;
    if (o.marche !== null) { const s = Math.sin(o.marche); jg = s * .45; jd = -s * .45; bob = Math.abs(Math.cos(o.marche)) * .08; }
    this.jg.rotation.x = o.jambes ? o.jambes[0] : jg; this.jd.rotation.x = o.jambes ? o.jambes[1] : jd; this.c.position.y = bob;
    this.t.rotation.set(o.penche, 0, o.roulisT + (o.marche !== null ? Math.sin(o.marche) * .05 : 0));
    this.tp.rotation.set(o.tete[0], o.tete[1], 0); this.mach.rotation.x = o.mach * .65;
    this.yeux.forEach(y => y.scale.set(1, o.yeux, 1));
    this.bras.forEach(b => b.poing.scale.setScalar(o.poingK));
    const vise = (b, cible, rot) => {
      b.a.scale.set(1, 1, 1);
      if (!cible) { b.quaternion.setFromEuler(_e.set(rot[0], 0, rot[1])); return; }
      this.g.updateMatrixWorld(true);
      const S = b.getWorldPosition(V(0, 0, 0)), d = cible.clone().sub(S), L = d.length();
      const qp = b.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
      b.quaternion.setFromUnitVectors(V(0, -1, 0), d.normalize().applyQuaternion(qp));
      b.a.scale.set(1, clamp(L / (2.5 * this.k), .6, 1.7), 1);
    };
    vise(this.bras[0], o.cibleG, o.bg); vise(this.bras[1], o.cibleD, o.bd);
  }
  bouchePos() { this.g.updateMatrixWorld(true); return this.bouche.getWorldPosition(V(0, 0, 0)); }
  poing(i) { this.g.updateMatrixWorld(true); return this.bras[i].bout.getWorldPosition(V(0, 0, 0)); }
  centre() { this.g.updateMatrixWorld(true); return this.t.localToWorld(V(0, 1.2, 0)); }
  teteP() { this.g.updateMatrixWorld(true); return this.tp.localToWorld(V(0, 1, .5)); }
}

// ---------- véhicules ----------
function texVitres(w, h, coul = "#22303f", gens = 0) {
  return tex(toile(w, h, (g) => {
    g.fillStyle = coul; g.fillRect(0, 0, w, h); const d = g.createLinearGradient(0, 0, w, h); d.addColorStop(0, "rgba(255,255,255,.25)"); d.addColorStop(.5, "rgba(255,255,255,0)"); g.fillStyle = d; g.fillRect(0, 0, w, h);
    for (let i = 0; i < gens; i++) { const x = (i + .5) * w / gens; g.fillStyle = ["#f2c8a0", "#c98e62", "#8d5a3a", "#f6d2b0"][i % 4]; g.fillRect(x - 14, h * .35, 28, 28); g.fillStyle = "#222"; g.fillRect(x - 15, h * .3, 30, 9); }
  }));
}
export function voiture(coul = 0xd83a3a) {
  const g = new THREE.Group(); scene.add(g); DYN.push({ g });
  const c = matC(hex(coul), .3, .3), noir = matC("#18181c", .6), vit = new THREE.MeshStandardMaterial({ map: texVitres(128, 64), roughness: .1, metalness: .4 });
  bloc(g, 1.9, .7, 4.2, c, 0, .62, 0, .12); const hab = bloc(g, 1.7, .62, 2.2, c, 0, 1.2, -.25, .12);
  const v = new THREE.Mesh(new THREE.BoxGeometry(1.72, .44, 2.0), vit); v.position.set(0, 1.22, -.25); g.add(v);
  for (const [x, z] of [[-.9, 1.35], [.9, 1.35], [-.9, -1.35], [.9, -1.35]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.36, .36, .28, 16), noir); r.rotation.z = Math.PI / 2; r.position.set(x, .36, z); r.castShadow = true; g.add(r); }
  for (const x of [-.6, .6]) { bloc(g, .4, .14, .05, matLum(0xfff2c0, 1.6), x, .75, 2.1, .02); bloc(g, .4, .14, .05, matLum(0xff2020, 1.4), x, .75, -2.1, .02); }
  return g;
}
export function bus() {
  const g = new THREE.Group(); scene.add(g); DYN.push({ g });
  const jaune = matC("#f2b51c", .4, .1), noir = matC("#18181c", .6);
  bloc(g, 2.5, 2.3, 10, jaune, 0, 1.65, 0, .18);
  const vit = new THREE.MeshStandardMaterial({ map: texVitres(512, 64, "#2a3a4a", 7), roughness: .15 });
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(8.6, .8), vit); p.position.set(s * 1.26, 2.2, .3); p.rotation.y = s * Math.PI / 2; g.add(p); bloc(g, .04, .12, 9.6, noir, s * 1.27, 1.35, 0, .01); }
  const av = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .9), new THREE.MeshStandardMaterial({ map: texVitres(128, 64, "#2a3a4a", 2), roughness: .1 })); av.position.set(0, 2.2, 5.01); g.add(av);
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(2, .4), new THREE.MeshBasicMaterial({ map: tex(toile(256, 52, (x, w, h) => { x.fillStyle = "#111"; x.fillRect(0, 0, w, h); x.fillStyle = "#ffd84a"; x.font = "900 40px Lilita, sans-serif"; x.textAlign = "center"; x.fillText("ÉCOLE", w / 2, 42); })) }));
  pan.position.set(0, 2.95, 5.02); g.add(pan);
  for (const [x, z] of [[-1.15, 3.4], [1.15, 3.4], [-1.15, -3.2], [1.15, -3.2]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .4, 16), noir); r.rotation.z = Math.PI / 2; r.position.set(x, .5, z); g.add(r); }
  for (const x of [-.8, .8]) bloc(g, .4, .2, .05, matLum(0xfff2c0, 1.6), x, 1.0, 5.02, .02);
  return g;
}
export function camion() {
  const g = new THREE.Group(); scene.add(g); DYN.push({ g });
  const rouge = matC("#c8302a", .35, .2), gris = matC("#d8d8dc", .5), noir = matC("#18181c", .6);
  bloc(g, 2.5, 2.6, 2.6, rouge, 0, 1.9, 4.2, .15);
  const vit = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.0), new THREE.MeshStandardMaterial({ map: texVitres(128, 64), roughness: .1 })); vit.position.set(0, 2.55, 5.51); g.add(vit);
  const remorque = bloc(g, 2.6, 3.2, 7.2, gris, 0, 2.3, -.8, .08);
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 1.4), new THREE.MeshStandardMaterial({ map: tex(toile(512, 128, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#c8302a"; x.font = "900 96px Lilita, sans-serif"; x.textAlign = "center"; x.fillText("TRANSPORT", w / 2, 100); })), transparent: true }));
  for (const s of [-1, 1]) { const l = logo.clone(); l.position.set(s * 1.31, 2.4, -.8); l.rotation.y = s * Math.PI / 2; g.add(l); }
  for (const z of [4.4, -2.6, -3.9]) for (const x of [-1.2, 1.2]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .45, 16), noir); r.rotation.z = Math.PI / 2; r.position.set(x, .55, z); g.add(r); }
  for (const x of [-.85, .85]) bloc(g, .4, .24, .05, matLum(0xfff2c0, 2), x, 1.0, 5.52, .02);
  g.volant = pivot(g, -.6, 2.2, 5.0);
  return g;
}

// ---------- particules ----------
function matPoints(add) {
  return new THREE.ShaderMaterial({
    uniforms: { tex: { value: texPoint }, uE: { value: 1 } }, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending,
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
  ajoute(x, y, z, c, a, s) { if (this.i >= this.n) return; const i = this.i++; this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z; this.col[i * 4] = c.r; this.col[i * 4 + 1] = c.g; this.col[i * 4 + 2] = c.b; this.col[i * 4 + 3] = a; this.tai[i] = s; }
  debut() { this.i = 0; }
  fin(uE) { const g = this.pts.geometry; g.setDrawRange(0, this.i); for (const k of ["position", "coul", "taille"]) g.attributes[k].needsUpdate = true; this.pts.material.uniforms.uE.value = uE; }
}
export const NA = new Nuee(9000, true), NN = new Nuee(4000, false);
export const FEU = [C(0xfff4c0), C(0xffb030), C(0xff5a10), C(0x8a1a08)], OR = [C(0xfffbe0), C(0xffd84a), C(0xffa020)], BLEU = [C(0xffffff), C(0x9fd8ff), C(0x3a8aff)], VIOLET = [C(0xffffff), C(0xd8a0ff), C(0x8030ff)];
const _c = new THREE.Color();
export function grad(cs, u) { const f = clamp(u) * (cs.length - 1), i = Math.min(cs.length - 2, Math.floor(f)); return _c.copy(cs[i]).lerp(cs[i + 1], f - i); }
export function lueur(c, coul, a, s) { NA.ajoute(c.x, c.y, c.z, C(coul), a, s); }
export function feu(t, o, dir, { n = 160, v = 7, vie = .7, ouv = .5, taille = .5, cible = null, graine = 0, force = 1, cs = FEU } = {}) {
  for (let i = 0; i < n; i++) {
    const r1 = hv(i, graine + 1), r2 = hv(i, graine + 2), r3 = hv(i, graine + 3), r4 = hv(i, graine + 4), age = ((t + r1 * vie) % vie), u = age / vie;
    let x, y, z;
    if (cible) { const k = Math.pow(u, .8), w = Math.sin(Math.PI * u) * ouv; x = lerp(o.x, cible.x, k) + (r2 - .5) * w * 2; y = lerp(o.y, cible.y, k) + (r3 - .5) * w * 2; z = lerp(o.z, cible.z, k) + (r4 - .5) * w * 2; }
    else { x = o.x + (dir.x * v + (r2 - .5) * ouv * v) * age; y = o.y + (dir.y * v + (r3 - .5) * ouv * v) * age + age * age * 2.5; z = o.z + (dir.z * v + (r4 - .5) * ouv * v) * age; }
    NA.ajoute(x, y, z, grad(cs, u), (1 - u) * .9 * force, taille * (.5 + u * 1.6) * (.7 + r2 * .6));
  }
}
export function aura(t, c, force, { h = 2.2, n = 200, graine = 9, cs = OR, r = .45 } = {}) {
  for (let i = 0; i < n * force; i++) {
    const r1 = hv(i, graine), r2 = hv(i, graine + 1), r3 = hv(i, graine + 2), vie = .9 + r3 * .4, age = (t + r1 * vie) % vie, u = age / vie, a = r2 * 6.283 + t * .8, rr = r + .25 * Math.sin(u * 3 + i);
    NA.ajoute(c.x + Math.cos(a) * rr, c.y + u * h * (1 + r3 * .5), c.z + Math.sin(a) * rr, grad(cs, u), (1 - u) * .5 * Math.min(1, force * 1.5), .2 + (1 - u) * .16);
  }
}
export function etincelles(t, c, t0, { n = 120, v = 6, vie = 1.2, cs = OR, taille = .12, graine = 3, g = 6 } = {}) {
  const age = t - t0; if (age < 0 || age > vie) return;
  for (let i = 0; i < n; i++) {
    const a = hv(i, graine) * 6.283, b = Math.acos(2 * hv(i, graine + 1) - 1), s = v * (.4 + .6 * hv(i, graine + 2)), u = age / vie;
    NA.ajoute(c.x + Math.cos(a) * Math.sin(b) * s * age, c.y + Math.cos(b) * s * age - g * age * age / 2, c.z + Math.sin(a) * Math.sin(b) * s * age, grad(cs, u), (1 - u), taille * (1 - u * .5));
  }
}
export function poussiere(t, c, t0, { n = 120, r = 3, h = 1.5, vie = 2.2, graine = 4, coul = 0xb8b0c0, taille = 1.1, a = .5 } = {}) {
  const age = t - t0; if (age < 0 || age > vie) return; const u = age / vie, cc = C(coul);
  for (let i = 0; i < n; i++) { const an = hv(i, graine) * 6.283, d = r * (.3 + .7 * hv(i, graine + 1)) * (.4 + .6 * expoOut(u));
    NN.ajoute(c.x + Math.cos(an) * d, c.y + hv(i, graine + 2) * h * expoOut(u), c.z + Math.sin(an) * d, cc, (1 - u) * a, taille * (.6 + u)); }
}
export function vent(t, c, r = 1, h = 2, n = 90, graine = 11, coul = 0xd8f6ff) {
  for (let i = 0; i < n; i++) { const u = (hv(i, graine) + t * .6) % 1, a = u * 18 + hv(i, graine + 1) * 6;
    NA.ajoute(c.x + Math.cos(a) * r * (.6 + u * .5), c.y + u * h, c.z + Math.sin(a) * r * (.6 + u * .5), C(coul), Math.sin(Math.PI * u) * .2, .1); }
}
// éclairs
const ECL = [];
for (let i = 0; i < 14; i++) {
  const mk = (col, lw, op) => { const m = new LineMaterial({ color: col, linewidth: lw, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }); m.resolution.set(W, H); const l = new Line2(new LineGeometry(), m); l.frustumCulled = false; l.renderOrder = 4; scene.add(l); return l; };
  ECL.push({ c: mk(0xffffff, 5, 1), h: mk(0x6ab4ff, 18, .55) });
}
let necl = 0;
export function eclair(a, b, graine, { amp = .12, seg = 14, lw = 1, coul = 0x6ab4ff } = {}) {
  if (necl >= ECL.length) return; const e = ECL[necl++]; const pts = [];
  const d = b.clone().sub(a), L = d.length(), p1 = V(-d.z, 0, d.x).normalize(); if (p1.lengthSq() < .01) p1.set(1, 0, 0); const p2 = d.clone().cross(p1).normalize();
  for (let i = 0; i <= seg; i++) {
    const u = i / seg, w = (i === 0 || i === seg) ? 0 : Math.sin(Math.PI * u) * amp * L;
    const q = a.clone().addScaledVector(d, u).addScaledVector(p1, (hv(i, graine) - .5) * 2 * w).addScaledVector(p2, (hv(i, graine + 9) - .5) * 2 * w); pts.push(q.x, q.y, q.z);
  }
  for (const l of [e.c, e.h]) { l.geometry.dispose(); l.geometry = new LineGeometry(); l.geometry.setPositions(pts); l.computeLineDistances(); l.visible = true; }
  e.c.material.linewidth = 5 * lw; e.h.material.linewidth = 18 * lw; e.h.material.color.set(coul);
}
// instances (cristaux, débris, oiseaux…)
const INST = [];
export function instances(geo, mat, n, ombre = true) { const m = new THREE.InstancedMesh(geo, mat, n); m.count = 0; m.castShadow = ombre; m.frustumCulled = false; scene.add(m); m.k = 0; INST.push(m); return m; }
const _o = new THREE.Object3D();
export function poseInst(m, x, y, z, s, rx = 0, ry = 0, rz = 0, sy = 1, sz = 1) { if (m.k >= m.instanceMatrix.count) return; _o.position.set(x, y, z); _o.rotation.set(rx, ry, rz); _o.scale.set(s, s * sy, s * sz); _o.updateMatrix(); m.setMatrixAt(m.k++, _o.matrix); }
export const eclats = instances(new RoundedBoxGeometry(1, 1, 1, 1, .08), matC("#555", .5), 260);
export function explosionCubes(t, c0, t0, { n = 220, v = 12, coul = 0x3b2063, taille = 1 } = {}) {
  const age = t - t0; if (age < 0 || age > 4) return; eclats.material.color.set(coul);
  for (let i = 0; i < n; i++) {
    const a = hv(i, 80) * 6.283, b = Math.acos(2 * hv(i, 81) - 1), s = v * (.5 + hv(i, 82)), k = (.3 + hv(i, 83) * .9) * taille * Math.max(0, 1 - age / 4);
    poseInst(eclats, c0.x + Math.cos(a) * Math.sin(b) * s * age, Math.max(k / 2, c0.y + Math.cos(b) * s * age - 6 * age * age), c0.z + Math.sin(a) * Math.sin(b) * s * age, k, age * 3 * hv(i, 84), age * 4 * hv(i, 85), 0);
  }
}
const anneaux = [0, 1, 2, 3, 4, 5].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.85, 1, 72), new THREE.MeshBasicMaterial({ color: 0xffd060, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); m.visible = false; scene.add(m); return m; });
let nann = 0;
export function anneau(c, t, t0, { r = 8, vie = .8, rx = -Math.PI / 2, ry = 0, coul = 0xffd060 } = {}) {
  const age = t - t0; if (age < 0 || age > vie || nann >= anneaux.length) return; const m = anneaux[nann++], u = age / vie;
  m.visible = true; m.position.copy(c); m.rotation.set(rx, ry, 0); m.scale.setScalar(.3 + expoOut(u) * r); m.material.opacity = (1 - u) * .9; m.material.color.set(coul);
}
const rayon = new THREE.Group(); scene.add(rayon); rayon.visible = false;
const texRayon = tex(toile(64, 256, (g, w, h) => { const d = g.createLinearGradient(0, 0, w, 0); d.addColorStop(0, "rgba(255,255,255,0)"); d.addColorStop(.5, "rgba(255,255,255,1)"); d.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = d; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { g.fillStyle = "rgba(255,255,255,.3)"; g.fillRect(0, y, w, 6); } }));
texRayon.wrapT = THREE.RepeatWrapping;
const rayExt = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 24, 1, true), new THREE.MeshBasicMaterial({ map: texRayon, color: 0xffb030, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
const rayInt = new THREE.Mesh(new THREE.CylinderGeometry(.4, .4, 1, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
rayon.add(rayExt, rayInt);
export function poseRayon(a, b, t, larg, coul = 0xffb030) {
  rayon.visible = true; const d = b.clone().sub(a), L = d.length();
  rayon.position.copy(a).addScaledVector(d, .5); rayon.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); rayon.scale.set(larg, L, larg);
  texRayon.offset.y = -t * 3; rayExt.material.color.set(coul); rayExt.scale.set(1 + Math.sin(t * 40) * .06, 1, 1 + Math.sin(t * 40) * .06);
}

// ---------- post-traitement ----------
const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
const composer = new EffectComposer(renderer, rt); composer.setPixelRatio(1); composer.setSize(W, H);
composer.addPass(new RenderPass(scene, camera));
export const bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), .5, .45, .85); composer.addPass(bloom);
composer.addPass(new OutputPass());
export const finition = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uDir: { value: new THREE.Vector2() }, uT: { value: 0 }, uTeinte: { value: C(0xffffff) }, uTk: { value: 0 }, uGel: { value: 0 }, uOr: { value: 0 }, tMasque: { value: null }, uGarde: { value: 0 }, uMul: { value: new THREE.Vector3(1, 1, 1) }, uSat: { value: 0 }, uGlitch: { value: 0 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
  fragmentShader: `uniform sampler2D tDiffuse, tMasque; uniform float uGarde, uSat, uGlitch; uniform vec3 uMul; uniform vec2 uDir; uniform float uT, uTk, uGel, uOr; uniform vec3 uTeinte; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + uT) * 43758.5453); }
    void main(){
      vec4 c; vec2 uv = vUv;
      if (uGlitch > 0.) { float b = floor(uv.y * 40.); float r = h(vec2(b, 3.)); if (r > 1. - uGlitch * .5) uv.x += (h(vec2(b, 7.)) - .5) * .12 * uGlitch; }
      if (dot(uDir,uDir) < 1e-8) c = texture2D(tDiffuse, uv);
      else { c = vec4(0.); for (int i = 0; i < 12; i++) c += texture2D(tDiffuse, uv + uDir * (float(i)/11. - .5)); c /= 12.; }
      if (uGlitch > 0.) { c.r = mix(c.r, texture2D(tDiffuse, uv + vec2(.006 * uGlitch, 0.)).r, .8); c.b = mix(c.b, texture2D(tDiffuse, uv - vec2(.006 * uGlitch, 0.)).b, .8); }
      vec2 q = vUv - .5; float v = 1. - dot(q*vec2(1.,.6), q*vec2(1.,.6)) * 1.1;
      float l = dot(c.rgb, vec3(.3,.59,.11));
      float gk = uGel * (1. - uGarde * texture2D(tMasque, vUv).r);
      c.rgb = mix(c.rgb, vec3(l) * vec3(.75,.9,1.15) + vec3(.02,.04,.08), gk * .85);
      c.rgb *= mix(1., v, .5);
      c.rgb *= uMul; c.rgb = mix(c.rgb, vec3(dot(c.rgb, vec3(.3,.59,.11))) * vec3(1.1,.95,.75), uSat);
      c.rgb = mix(c.rgb, c.rgb * uTeinte, uTk * (1. - v) * 1.4);
      c.rgb += vec3(1.,.8,.4) * uOr * (1. - v) * .35;
      c.rgb += (h(vUv*1000.) - .5) * .025;
      gl_FragColor = c;
    }`,
});
composer.addPass(finition);

// ---------- caméra ----------
export const ciblePt = new THREE.Vector3();
let SCENES = {};
function camSpec(t) {
  const p = PLANS.find(q => t >= q.a && t < q.b) || PLANS[PLANS.length - 1];
  const d = p.b - p.a, lt = t - p.a; return Object.assign({ fov: 45, roll: 0 }, SCENES[p.scene].cam(lt, d, clamp(lt / d), t));
}
export function plan(u, p0, p1, l0, l1, mvt = doux, f0 = 45, f1 = f0, r0 = 0, r1 = 0) {
  const k = mvt(clamp(u)); return { p: p0.clone().lerp(p1, k), l: l0.clone().lerp(l1, k), fov: lerp(f0, f1, k), roll: lerp(r0, r1, k) };
}
export function orbite(u, c, r, h, a0, a1, lh = 1.4, f = 45, mvt = doux) { const a = lerp(a0, a1, mvt(u)); return { p: V(c.x + Math.sin(a) * r, c.y + h, c.z - Math.cos(a) * r), l: V(c.x, c.y + lh, c.z), fov: f }; }
export function sousPlan(u, coupe, A, B) { return u < coupe ? A(u / coupe) : B((u - coupe) / (1 - coupe)); }
export const IMPACTS = [];
function secousse(t) { let s = 0; for (const [t0, a, dec] of IMPACTS) if (t >= t0 && t < t0 + 3) s += a * Math.exp(-(t - t0) * dec); return s; }
function appliqueCam(t) {
  const c = camSpec(t), s = secousse(t);
  camera.position.copy(c.p); ciblePt.copy(c.l);
  if (s > 0) { camera.position.x += Math.sin(t * 71) * s * .5; camera.position.y += Math.sin(t * 93 + 1) * s * .5; ciblePt.x += Math.sin(t * 57 + 2) * s * .3; }
  camera.position.y += Math.sin(t * 1.3) * .006;
  camera.up.set(0, 1, 0); camera.lookAt(ciblePt); camera.rotateZ(c.roll || 0);
  if (Math.abs(camera.fov - c.fov) > 1e-4) { camera.fov = c.fov; camera.updateProjectionMatrix(); }
}

// ---------- textes à l'écran ----------
const elMot = document.getElementById("mot"), elFlash = document.getElementById("flash"), elGrands = document.getElementById("grands");
const MOTS = NARR.flatMap(n => n.mots);
let motCourant = null;
function sousTitres(t, cache) {
  let m = null; if (!cache) for (const w of MOTS) { if (t >= w[1] - .02 && t < w[2] + .12) m = w; }
  if (!m) { elMot.style.opacity = 0; return; }
  if (m !== motCourant) { motCourant = m; elMot.textContent = m[0].replace(/[,.…:]+$/, "").replace(/^[«"]|[»"]$/g, ""); elMot.className = m[3] ? "j" : ""; }
  const age = t - m[1], k = expoOut(clamp(age / .16));
  elMot.style.opacity = clamp(age / .05);
  elMot.style.transform = `scale(${lerp(m[3] ? 1.45 : 1.25, 1, k)}) rotate(${(1 - k) * (hash(m[1]) - .5) * 8}deg)`;
}
let GRANDS = [];
function grandsTextes(t) {
  for (const g of GRANDS) {
    const a = t - g.a, on = t >= g.a && t < g.b; g.el.style.opacity = on ? clamp(a / .12) * clamp((g.b - t) / .15) : 0;
    if (on) { const k = expoOut(clamp(a / .45)); g.el.style.transform = `scale(${lerp(g.depart ?? 2.2, 1, k)})`; g.el.style.filter = `blur(${(1 - k) * 12}px)`; }
  }
}

// ---------- boucle ----------
let OPT = {};
const X = new THREE.Vector3(), A = new THREE.Vector3();
function flouMouvement(t) {
  let dx = 0, dy = 0; const dt = 1 / 30, p = PLANS.find(q => t >= q.a && t < q.b);
  if (p && t - dt >= p.a) { appliqueCam(t); camera.updateMatrixWorld(); X.copy(ciblePt); A.copy(X).project(camera); const ax = A.x, ay = A.y; appliqueCam(t - dt); camera.updateMatrixWorld(); A.copy(X).project(camera); dx = (ax - A.x) * .22; dy = (ay - A.y) * .22; }
  const L = Math.hypot(dx, dy); if (L > .03) { dx *= .03 / L; dy *= .03 / L; }
  finition.uniforms.uDir.value.set(dx, dy * W / H);
}
export const etat = { flash: 0, gel: 0, or: 0, teinte: 0xffffff, tk: 0, sansTexte: false, garde: 0, mul: [1, 1, 1], sepia: 0, glitch: 0 };
// masque des personnages qui gardent leurs couleurs quand le temps est figé (calque 1)
const rtMasque = new THREE.WebGLRenderTarget(W / 2, H / 2), noirM = new THREE.MeshBasicMaterial({ color: 0 }), blancM = new THREE.MeshBasicMaterial({ color: 0xffffff });
finition.uniforms.tMasque.value = rtMasque.texture;
export function garderCouleur(p) { p.g.traverse(o => o.layers.enable(1)); }
function rendMasque() {
  const ombre = renderer.shadowMap.autoUpdate, fog = scene.fog, bg = scene.background; renderer.shadowMap.autoUpdate = false; scene.fog = null;
  const cachees = []; scene.traverse(o => { if ((o.isPoints || o.isLine2 || o.isLine) && o.visible) { o.visible = false; cachees.push(o); } });
  renderer.setRenderTarget(rtMasque); renderer.setClearColor(0, 1); renderer.clear();
  scene.overrideMaterial = noirM; renderer.render(scene, camera);
  renderer.autoClear = false; camera.layers.set(1); scene.overrideMaterial = blancM; renderer.render(scene, camera);
  camera.layers.set(0); renderer.autoClear = true; scene.overrideMaterial = null; renderer.setRenderTarget(null);
  for (const o of cachees) o.visible = true; renderer.shadowMap.autoUpdate = ombre; scene.fog = fog;
}
function rendAt(t, sansRendu) {
  t = clamp(t, 0, DUREE - .001);
  flouMouvement(t); appliqueCam(t);
  NA.debut(); NN.debut(); necl = 0; nann = 0; nlum = 0; ECL.forEach(e => { e.c.visible = e.h.visible = false; });
  for (const m of INST) m.k = 0; rayon.visible = false; anneaux.forEach(a => a.visible = false); for (const l of LUMS) l.intensity = 0;
  for (const d of DYN) { d.g.visible = false; d.g.rotation.x = 0; }
  Object.assign(etat, { flash: 0, gel: 0, or: 0, teinte: 0xffffff, tk: 0, sansTexte: false, garde: OPT.garde || 0, mul: [1, 1, 1], sepia: 0, glitch: 0 });
  OPT.global?.(t);
  const p = PLANS.find(q => t >= q.a && t < q.b) || PLANS[PLANS.length - 1];
  SCENES[p.scene].run(t, t - p.a, p.b - p.a);
  OPT.apres?.(t);
  window.__caches = 0;
  for (const q of PERSOS) if (q.g.visible && !(OPT.proteges || []).includes(q) && Math.hypot(q.g.position.x - camera.position.x, q.g.position.z - camera.position.z) < 1.3 && Math.abs(q.g.position.y + 1 - camera.position.y) < 2) { q.g.visible = false; window.__caches++; }
  for (const m of INST) { m.count = m.k; m.instanceMatrix.needsUpdate = true; }
  cle.target.position.copy(ciblePt).setY(0); cle.position.copy(cle.target.position).add(V(9, 18, 12));
  const uE = H / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2)); NA.fin(uE); NN.fin(uE);
  const F = finition.uniforms; F.uT.value = Math.floor(t * 30) * .37; F.uGel.value = etat.gel; F.uOr.value = etat.or; F.uTeinte.value.set(etat.teinte); F.uTk.value = etat.tk; F.uMul.value.set(...etat.mul); F.uSat.value = etat.sepia; F.uGlitch.value = etat.glitch;
  if (sansRendu) return;
  elFlash.style.opacity = clamp(etat.flash);
  sousTitres(t, etat.sansTexte); grandsTextes(t);
  if (etat.garde && etat.gel > 0) rendMasque(); F.uGarde.value = etat.garde && etat.gel > 0 ? 1 : 0;
  composer.render();
}
export function demarrer(opt) {
  OPT = opt; SCENES = opt.SCENES;
  GRANDS = (opt.grands || []).map(g => { const el = document.createElement("div"); el.className = "grand " + (g.cls || ""); el.innerHTML = `<span>${g.txt}</span>`; elGrands.appendChild(el); return Object.assign({ el }, g); });
  window.__rendAt = rendAt; window.__dbg = { scene, camera, THREE };
  window.addEventListener("hf-seek", e => rendAt(e.detail.time));
  const tlm = window.__timelines.main; tlm.eventCallback("onUpdate", () => rendAt(tlm.time()));
  document.fonts.ready.then(() => {
    for (const p of PLANS) rendAt((p.a + p.b) / 2);
    rendAt(window.__hfThreeTime || 0); window.__pret = true;
    let pilote = false; const racine = document.getElementById("root");
    const tenir = () => { if (pilote) return; const k = Math.min(innerWidth / W, innerHeight / H); racine.style.transformOrigin = "0 0"; racine.style.transform = `translate(${(innerWidth - W * k) / 2}px, ${(innerHeight - H * k) / 2}px) scale(${k})`; document.body.style.overflow = "hidden"; };
    window.addEventListener("hf-seek", () => { pilote = true; tlm.pause(); racine.style.transform = ""; });
    tlm.eventCallback("onComplete", () => { if (!pilote) tlm.restart(); });
    setTimeout(() => { if (pilote || window.__hfThreeTime || navigator.webdriver) return; tenir(); addEventListener("resize", tenir); tlm.play(); }, 400);
  });
}
