// Décors des histoires 19 à 50 : voiture, parc, bureau, rue, mairie, studio, bibliothèque, phare, salle de classe, gare, vaisseau.
import { THREE, V, scene, toile, tex, matC, matLum, bloc, pivot, stat, BOX, lumiere, hash, clamp, lerp, lisse, NA, NN, C, lueur, RoundedBoxGeometry, ambiance, voiture as voitureM, bus as busM } from "../moteur3d/moteur.js";
import { DECORS, ALIAS, AMB, mur, texSol, matTex, piece, val, vacille, texCache, L } from "./decors.js";
import { G, dyn, MAT, table, chaise, canape, lampe, etagere, tele, cadre, plante, porte, fenetre, texPanneau, texEcran, texte, objet, Animal } from "./objets.js";

AMB.bureau = ambiance({ haut: 0x6a9ad8, mil: 0xb0d0f0, hor: 0xf0f0f0, soleil: 0xffffff, nuages: 0, brume: 0xd8dce0, bp: [40, 200], hemi: [0xf4f8ff, 0x8a8a90, 1.45], cle: [0xffffff, 1.4], contre: [0xd0e0ff, .5], expo: 1.0 });
AMB.studio = ambiance({ haut: 0x0a0618, mil: 0x140a28, hor: 0x1a0e30, soleil: 0xa040ff, nuages: 0, brume: 0x10081c, bp: [20, 120], hemi: [0xb080ff, 0x201030, .8], cle: [0xffe0f0, 1.0], contre: [0x40c0ff, 1.0], expo: 1.15 });
AMB.espace = ambiance({ haut: 0x000004, mil: 0x02020a, hor: 0x060818, soleil: 0xffffff, etoiles: 1, nuages: 0, brume: 0x020208, bp: [200, 900], hemi: [0x8090c0, 0x101018, .6], cle: [0xfff4e0, 2.2], contre: [0x6080ff, 1.0], expo: 1.1 });

const doux2 = u => .5 - .5 * Math.cos(Math.PI * clamp(u));
function arbreRond(x, z, k = 1, coul = "#3a7a3a") {
  stat(new THREE.CylinderGeometry(.16 * k, .22 * k, 2.2 * k, 7), MAT.boisF, x, 1.1 * k, z);
  for (let i = 0; i < 3; i++) stat(new RoundedBoxGeometry(1.7 * k, 1.4 * k, 1.7 * k, 2, .35 * k), matC(coul, .85), x + (hash(i + x) - .5) * .8 * k, (2.6 + hash(i * 3 + z) * .9) * k, z + (hash(i * 7 + x) - .5) * .8 * k, hash(i) * 2, hash(i + 1) * 2, 0);
}
function facade(x, z, w, h, ry, coul, toitC = "#8a3a2a", vitrine = null, nuit = false) {
  const t = tex(toile(256, 256, (g) => {
    g.fillStyle = coul; g.fillRect(0, 0, 256, 256);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { g.fillStyle = nuit && hash(i + j * 5 + x) > .5 ? "#ffd890" : "#4a6a8a"; g.fillRect(24 + i * 78, 20 + j * 70, 50, 50); g.fillStyle = "#f4f0e8"; g.fillRect(20 + i * 78, 70 + j * 70, 58, 6); }
    if (vitrine) { g.fillStyle = "#3a5a7a"; g.fillRect(16, 170, 224, 76); g.fillStyle = vitrine[1] || "#c83a2a"; g.fillRect(10, 150, 236, 20); texte(g, vitrine[0], 128, 161, 18, "#fff"); }
    else { g.fillStyle = "#5a3a22"; g.fillRect(100, 170, 56, 86); }
  }));
  const m = new THREE.Mesh(BOX(w, h, 1), [matC(coul, .9), matC(coul, .9), matC(toitC, .8), matC(coul, .9), new THREE.MeshStandardMaterial({ map: t, roughness: .9 }), matC(coul, .9)]);
  m.position.set(x, h / 2, z); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; scene.add(m);
  const tt = new THREE.Mesh(new THREE.ConeGeometry(w * .75, 1.4, 4), matC(toitC, .8)); tt.rotation.y = Math.PI / 4; tt.scale.set(1, 1, .7); tt.position.set(x, h + .7, z); scene.add(tt);
}

// ===== voiture (intérieur, route qui défile) =====
DECORS.voiture = (O) => {
  const car = matC("#b02a30", .45, .2), siege = matC("#3a3a44", .8);
  stat(BOX(2.5, .12, 3.6), car, O.x, .3, O.z - .2);
  for (const x of [-.55, .55]) { bloc(scene, .62, .18, .6, siege, O.x + x, .5, O.z, .06); bloc(scene, .62, .8, .16, siege, O.x + x, .95, O.z - .34, .06); bloc(scene, .34, .2, .12, siege, O.x + x, 1.45, O.z - .37, .04); }
  bloc(scene, 1.9, .7, .2, siege, O.x, .8, O.z - 1.5, .05);
  bloc(scene, 2.5, .5, .7, matC("#1e1e22", .6), O.x, .85, O.z + 1.15, .08);
  bloc(scene, 2.5, .35, 1.2, car, O.x, .55, O.z + 2.0, .1);
  const vol = new THREE.Mesh(new THREE.TorusGeometry(.2, .03, 8, 24), MAT.noir); vol.position.set(O.x - .55, 1.18, O.z + .72); vol.rotation.x = -.5; scene.add(vol);
  const gps = new THREE.Mesh(new THREE.PlaneGeometry(.34, .22), new THREE.MeshBasicMaterial({ map: texPanneau("GPS", "#0a1a2a", "#4af0ff", 256, 170, 70), toneMapped: false })); gps.position.set(O.x, 1.3, O.z + .84); gps.rotation.set(.3, Math.PI, 0, "YXZ"); scene.add(gps);
  const vitre = new THREE.MeshStandardMaterial({ color: 0x9ab8d0, transparent: true, opacity: .14, roughness: .05, side: THREE.DoubleSide });
  for (const s of [-1, 1]) { stat(BOX(.1, .55, 3.4), car, O.x + s * 1.2, .6, O.z - .2); stat(BOX(.06, .06, .5), MAT.noir, O.x + s * 1.2, 1.32, O.z + 1.4); }
  const pb = new THREE.Mesh(new THREE.PlaneGeometry(2.3, .45), vitre); pb.position.set(O.x, 1.32, O.z + 1.45); pb.rotation.x = -.45; scene.add(pb);
  stat(BOX(2.3, .05, .05), MAT.noir, O.x, 1.53, O.z + 1.36);
  // route et paysage qui défilent
  stat(BOX(8, .02, 400), matC("#3a3a3e", .9), O.x, 0, O.z); stat(BOX(400, .01, 400), matC("#5a8a3a", .95), O.x, -.02, O.z);
  const tirets = []; for (let i = 0; i < 30; i++) { const d = new THREE.Mesh(BOX(.12, .02, 1.6), matC("#f0f0f0", .6)); scene.add(d); tirets.push(d); }
  const arbres = []; for (let i = 0; i < 24; i++) { const a = new THREE.Group(); scene.add(a); bloc(a, .3, 2, .3, MAT.boisF, 0, 1, 0, .05); bloc(a, 2, 2, 2, matC(i % 2 ? "#3a7a3a" : "#4a8a3a", .85), 0, 2.8, 0, .4); a.userData.x = (i % 2 ? 1 : -1) * (6 + hash(i) * 8); arbres.push(a); }
  const lac = new THREE.Mesh(new THREE.CircleGeometry(30, 32).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x3a7ab0, roughness: .1, metalness: .3 })); lac.position.set(O.x + 12, .03, O.z + 40); scene.add(lac);
  return {
    slots: { conducteur: [-.55, 0, 0, "assis", .32], passager: [.55, 0, 0, "assis", .32], arriere: [-.4, -1.35, 0, "assis", .32] },
    cams: [[[1.6, 2.2, 3.4], [-.4, 1.3, 0]], [[.4, 2.3, -2.6], [-.2, 1.2, 2.5]], [[.25, 1.75, .25], [0, 1.25, .88]], [[-4.5, 2.4, 5.5], [0, .9, 0]]],
    box: [-3.5, 3.5, -4, 4.5, .6, 4],
    amb: o => o.nuit ? AMB.nuitExt : o.soir ? AMB.soirExt : AMB.jourExt,
    maj(t, lt, o) {
      const v = o.arret ? 0 : (o.vitesse ?? 14);
      tirets.forEach((d, i) => { const z = ((i * 6 - t * v) % 180 + 180) % 180 - 60; d.position.set(O.x, .02, O.z + z); });
      arbres.forEach((a, i) => { const z = ((i * 9 - t * v) % 216 + 216) % 216 - 70; a.position.set(O.x + a.userData.x, 0, O.z + z); });
      lac.visible = !!o.lac;
      if (o.gps) gps.material.map = texCache("gps" + o.gps, () => texPanneau(o.gps, "#0a1a2a", o.gpsC || "#4af0ff", 256, 170, o.gps.length > 6 ? 30 : 60));
      lumiere(L(O, 0, 1.4, .7), o.gpsC ? 0xff6080 : 0x4af0ff, o.gps ? 1.2 : .3, 2);
    },
  };
};

// ===== parc (lac, statue, bancs) =====
DECORS.parc = (O) => {
  stat(BOX(140, .1, 140), matTex(texSol("herbe", "#5a9a3a"), [30, 30]), O.x, -.05, O.z);
  const allee = matTex(texSol("terre", "#d8c8a0"), [2, 20]); mur(new THREE.PlaneGeometry(3, 60).rotateX(-Math.PI / 2), allee, O.x, .005, O.z);
  for (let i = 0; i < 26; i++) { const a = hash(i) * 6.28, r = 7 + hash(i + 50) * 25; arbreRond(O.x + Math.cos(a) * r, O.z + Math.sin(a) * r, .9 + hash(i + 9) * .5, ["#3a7a3a", "#4a8a3a", "#5a9a4a"][i % 3]); }
  const lac = new THREE.Mesh(new THREE.CircleGeometry(6, 32).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x3a7ab0, roughness: .1, metalness: .3 })); lac.position.set(O.x + 6, .02, O.z - 6); scene.add(lac);
  // statue
  stat(BOX(1.4, 1.2, 1.4), matC("#b8b0a0", .8), O.x - 3, .6, O.z - 3); stat(BOX(.6, 1.6, .5), matC("#8a9a8a", .5, .4), O.x - 3, 2.0, O.z - 3); stat(new THREE.SphereGeometry(.32, 12, 10), matC("#8a9a8a", .5, .4), O.x - 3, 3.05, O.z - 3); stat(BOX(1.2, .2, .2), matC("#8a9a8a", .5, .4), O.x - 3, 2.5, O.z - 3);
  // bancs, lampadaires, arche fleurie
  for (const z of [2, -1]) { bloc(scene, 1.6, .08, .5, MAT.bois, O.x + 2.2, .45, O.z + z, .02); bloc(scene, 1.6, .5, .08, MAT.bois, O.x + 2.4, .75, O.z + z, .02); }
  for (let i = 0; i < 3; i++) { stat(new THREE.CylinderGeometry(.06, .08, 3.2, 8), MAT.noir, O.x - 1.8, 1.6, O.z - 6 + i * 6); stat(new THREE.SphereGeometry(.2, 10, 8), matLum(0xfff0c0, 1.2), O.x - 1.8, 3.3, O.z - 6 + i * 6); }
  for (let i = 0; i < 40; i++) stat(new THREE.SphereGeometry(.12, 6, 5), matC(["#ff6a8a", "#ffd84a", "#ffffff", "#c86aff"][i % 4], .7), O.x + (hash(i) - .5) * 12, .12, O.z + 4 + hash(i + 3) * 3);
  return {
    slots: { allee: [0, 0, Math.PI, "debout"], allee2: [.8, .4, Math.PI, "debout"], statue: [-2.0, -1.8, Math.PI * .8, "debout"], haut: [-3, -3, 0, "debout", 1.2], banc: [2.2, 2, -Math.PI / 2, "assis", .3], lac: [3, -3, Math.PI * .75, "debout"], centre: [-.5, 1.2, Math.PI, "debout"], g1: [-1.2, 1.8, Math.PI, "debout"], g2: [.6, 2.2, Math.PI, "debout"], g3: [1.6, 1.2, Math.PI, "debout"] },
    cams: [[[3, 2.2, 7], [-1, 1.2, -2]], [[-1, 2, 4], [-3, 2.4, -3]], [[2, 1.6, 2], [6, .5, -8]], [[0, 1.6, -5], [0, 1.2, 2]]],
    box: [-40, 40, -40, 40, .3, 20],
    amb: o => o.soir ? AMB.soirExt : o.nuit ? AMB.nuitExt : AMB.jourExt,
    maj(t, lt, o) {},
  };
};

// ===== bureau (open space, machine à café, salle de réunion) =====
DECORS.bureau = (O) => {
  piece(O, { w: 9, d: 7, h: 2.9, sol: "moquette", solC: "#5a6a7a", mur: "#e8ecef", plafond: "#f4f4f4" });
  for (const [x, z] of [[-2.4, -1.2], [0, -1.2], [-2.4, 1.0], [0, 1.0]]) {
    table(O.x + x, O.z + z, 1.6, .8, "#e8e4dc", .76); chaise(O.x + x, O.z + z + .65, Math.PI, "#2a2a30");
    const ec = new THREE.Mesh(BOX(.6, .38, .04), MAT.noir); ec.position.set(O.x + x, 1.0, O.z + z - .2); scene.add(ec);
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(.56, .34), matLum(0x6a9ad8, .8)); sc.position.set(O.x + x, 1.0, O.z + z - .177); scene.add(sc);
  }
  // machine à café qui parle
  const mac = new THREE.Group(); scene.add(mac); mac.position.set(O.x + 3.6, 0, O.z - 2.6);
  bloc(mac, .7, 1.7, .6, matC("#2a2a30", .3, .5), 0, .85, 0, .05); const ecM = new THREE.Mesh(new THREE.PlaneGeometry(.4, .22), new THREE.MeshBasicMaterial({ map: texPanneau("☺", "#081018", "#4af0ff", 256, 140, 100), toneMapped: false })); ecM.position.set(0, 1.35, .31); mac.add(ecM);
  bloc(mac, .3, .06, .2, MAT.metal, 0, .55, .25, .01); const yeux = new THREE.Mesh(new THREE.PlaneGeometry(.4, .22), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 })); mac.add(yeux);
  bloc(scene, 1.0, .9, .6, matC("#d8dce0", .5), O.x + 2.6, .45, O.z - 2.8, .03);
  // tableau blanc, plantes, fenêtres
  const tb = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.1), new THREE.MeshStandardMaterial({ map: tex(toile(512, 256, (g) => { g.fillStyle = "#fafafa"; g.fillRect(0, 0, 512, 256); g.strokeStyle = "#2a6ad8"; g.lineWidth = 6; g.beginPath(); g.moveTo(40, 220); g.lineTo(160, 150); g.lineTo(280, 170); g.lineTo(460, 40); g.stroke(); texte(g, "OBJECTIFS", 256, 40, 40, "#c83a2a"); })) }));
  tb.position.set(O.x - 1.2, 1.6, O.z - 3.48); scene.add(tb);
  plante(O.x - 4, O.z - 3, 1.4); plante(O.x + 4, O.z + 3, 1.2);
  for (const x of [-3, 0, 3]) fenetre(O.x + x, 1.6, O.z + 3.48, Math.PI, 1.8, 1.4, "jour");
  porte(O.x + 4.49, O.z + 1.4, -Math.PI / 2, "#e8e4dc");
  const neons = []; for (const x of [-2.4, 0, 2.4]) { const n = new THREE.Mesh(BOX(1.4, .05, .3), matLum(0xffffff, 1.4)); n.position.set(O.x + x, 2.87, O.z); scene.add(n); neons.push(n); }
  return {
    machine: ecM,
    slots: { poste1: [-2.4, -.55, Math.PI, "assis", -.1], poste2: [0, -.55, Math.PI, "assis", -.1], poste3: [-2.4, 1.65, Math.PI, "assis", -.1], machine: [3.4, -1.6, Math.PI, "debout"], machine2: [2.6, -1.4, Math.PI * .8, "debout"], centre: [1.6, .2, Math.PI, "debout"], patron: [-1.2, -2.6, 0, "debout"], porte: [3.8, 1.4, -Math.PI / 2, "debout"], face: [1.6, -.8, 0, "debout"] },
    cams: [[[3.6, 2.0, 3.0], [-1.0, 1.0, -1.4]], [[-3.8, 1.7, 2.8], [1.5, 1.1, -1.5]], [[1.8, 1.45, -1.0], [3.6, 1.35, -2.6]], [[1.4, 1.6, 2.4], [-1.2, 1.4, -3.4]]],
    box: [-4.2, 4.2, -3.2, 3.2, .3, 2.7],
    amb: () => AMB.bureau,
    maj(t, lt, o) {
      if (o.ecran) ecM.material.map = texCache("caf" + o.ecran, () => texPanneau(o.ecran, "#081018", o.ecranC || "#4af0ff", 256, 140, o.ecran.length > 3 ? 40 : 100));
      lumiere(L(O, 3.6, 1.4, -2.2), o.ecranC ? 0xff4060 : 0x4af0ff, o.parle ? 3 + Math.sin(t * 20) * 1.5 : 1.5, 3);
      for (let i = 0; i < 3; i++) lumiere(L(O, -2.4 + i * 2.4, 2.6, 0), 0xffffff, 5 * vacille(t, o.vacille), 7);
    },
  };
};

// ===== rue (jour) =====
DECORS.rueJour = (O) => {
  stat(BOX(140, .1, 140), matC("#9a9a9a", .9), O.x, -.05, O.z);
  stat(BOX(6, .02, 140), matC("#3a3a3e", .9), O.x, .01, O.z);
  for (let i = 0; i < 20; i++) stat(BOX(.15, .02, 1.6), matC("#f0f0f0", .6), O.x, .025, O.z - 50 + i * 5);
  for (let i = 0; i < 6; i++) stat(BOX(.5, .02, 3), matC("#f0f0f0", .6), O.x - 2.2 + i * .9, .025, O.z + 4);
  for (const s of [-1, 1]) { stat(BOX(3, .16, 140), matC("#c8c0b4", .9), O.x + s * 4.5, .08, O.z); for (let i = 0; i < 8; i++) facade(O.x + s * 8.5, O.z - 26 + i * 7, 6.5, 6 + hash(i + s) * 4, -s * Math.PI / 2, ["#e8c8a0", "#c8d8e8", "#f0e0c0", "#d8b8b8", "#c8e0c8"][(i + (s > 0 ? 2 : 0)) % 5], "#8a3a2a", i % 3 === 1 ? [["BOULANGERIE", "PHARMACIE", "CAFÉ", "FLEURS"][(i + s + 2) % 4], ["#c83a2a", "#3a9a5a", "#3a5aa0", "#c86aa0"][(i + 3) % 4]] : null); }
  for (let i = 0; i < 6; i++) { stat(new THREE.CylinderGeometry(.06, .08, 3.6, 8), MAT.noir, O.x + 3.4, 1.8, O.z - 15 + i * 6); stat(BOX(.5, .14, .3), matLum(0xfff0c0, .8), O.x + 3.2, 3.6, O.z - 15 + i * 6); arbreRond(O.x - 6.7, O.z - 12 + i * 6, .6); }
  const bus = dyn(G()); bloc(bus, 2.5, 2.8, 10, matC("#e8b020", .5), 0, 1.7, 0, .2); bloc(bus, 2.52, 1.0, 9.6, matC("#2a3a4a", .1, .3), 0, 2.2, 0, .05); bloc(bus, 2.3, .5, .1, matLum(0xfff0c0, 1.5), 0, 1.0, 5.02, .02); for (const z of [3.5, -3.5]) for (const x of [-1.2, 1.2]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .3, 12), MAT.noir); r.rotation.z = Math.PI / 2; r.position.set(x, .5, z); bus.add(r); }
  const voit = []; for (let i = 0; i < 3; i++) { const v = G(); bloc(v, 1.8, .7, 4, matC(["#c83a2a", "#3a5aa0", "#e8e8e8"][i], .4, .3), 0, .6, 0, .12); bloc(v, 1.6, .6, 2.1, matC("#2a3a4a", .2, .3), 0, 1.2, -.2, .1); v.position.set(O.x + 3.2, 0, O.z - 14 + i * 9); }
  return {
    slots: { trottoir: [-4, 0, Math.PI / 2, "debout"], trottoir2: [-4, 1.4, Math.PI / 2, "debout"], trottoirD: [4, 1, -Math.PI / 2, "debout"], passage: [0, 4, Math.PI / 2, "debout"], route: [-1.2, 4, Math.PI / 2, "debout"], centre: [-3.2, -1, 0, "debout"], loin: [0, -14, 0, "debout"], g1: [-4.6, -2, Math.PI / 2, "debout"], g2: [-4.8, -.8, Math.PI / 2, "debout"] },
    cams: [[[-1.5, 1.7, 8], [-3, 1.2, -2]], [[2.5, 1.5, 4], [-4, 1.3, 1]], [[-6.5, 2.2, 7], [1, 1, -2]], [[0, 9, 8], [0, 0, 0]]],
    box: [-6, 6, -40, 40, .3, 20],
    amb: o => o.soir ? AMB.soirExt : o.nuit ? AMB.nuitExt : AMB.jourExt,
    maj(t, lt, o) { if (o.bus !== undefined) { bus.visible = true; const u = val(o.bus, o.__u); bus.position.set(O.x + 1.4, 0, O.z + lerp(-40, 30, u)); } },
  };
};

// ===== mairie (salle des mariages) =====
DECORS.mairie = (O) => {
  piece(O, { w: 8, d: 8, h: 3.6, sol: "parquet", solC: "#8a5a3a", murTex: "rayures", mur: "#e8d8c0", mur2: "#e0ceb4", plafond: "#f4ecdc" });
  bloc(scene, 2.6, .95, .9, MAT.boisF, O.x, .48, O.z - 2.6, .03); stat(BOX(2.7, .05, 1.0), MAT.bois, O.x, .97, O.z - 2.6);
  const drap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2), new THREE.MeshStandardMaterial({ map: tex(toile(96, 160, (g) => { g.fillStyle = "#2a4aa0"; g.fillRect(0, 0, 32, 160); g.fillStyle = "#f4f4f4"; g.fillRect(32, 0, 32, 160); g.fillStyle = "#d82a2a"; g.fillRect(64, 0, 32, 160); })), side: THREE.DoubleSide })); drap.position.set(O.x - 2.4, 2.2, O.z - 3.95); scene.add(drap);
  const blason = new THREE.Mesh(new THREE.CircleGeometry(.5, 24), matC("#c8a040", .3, .6)); blason.position.set(O.x, 2.6, O.z - 3.95); scene.add(blason);
  for (let r = 0; r < 3; r++) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) chaise(O.x + s * (1.1 + i * .6), O.z + .4 + r * 1.1, Math.PI, "#c8a060");
  for (let i = 0; i < 2; i++) { stat(BOX(.6, 1.0, .6), MAT.blanc, O.x + (i ? 1.8 : -1.8), .5, O.z - 1.6); stat(new THREE.SphereGeometry(.4, 10, 8), matC("#f4f0f0", .7), O.x + (i ? 1.8 : -1.8), 1.3, O.z - 1.6); }
  for (const x of [-2.5, 2.5]) fenetre(O.x + x, 2.0, O.z + 3.98, Math.PI, 1.3, 2, "jour");
  const lustre = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8), matLum(0xfff0c0, 1.6)); lustre.position.set(O.x, 3.0, O.z); scene.add(lustre);
  return {
    slots: { maire: [0, -3.3, 0, "debout"], mariee: [-.45, -1.6, Math.PI, "debout"], marie: [.45, -1.6, Math.PI, "debout"], centre: [0, -1, Math.PI, "debout"], invite1: [-1.7, .4, Math.PI, "assis"], invite2: [1.7, .4, Math.PI, "assis"], invite3: [-1.1, 1.5, Math.PI, "assis"], porte: [0, 3.2, Math.PI, "debout"] },
    cams: [[[0, 2.0, 3.6], [0, 1.2, -2.4]], [[-2.8, 1.6, 0], [.4, 1.3, -2.2]], [[0, 1.5, -.2], [0, 1.6, -3.3]], [[2.6, 1.7, -.6], [-.4, 1.4, -2]]],
    box: [-3.7, 3.7, -3.7, 3.7, .3, 3.4],
    amb: () => AMB.jourInt,
    maj(t, lt, o) { lumiere(L(O, 0, 2.8, 0), 0xfff0d8, 9, 9); lumiere(L(O, 0, 2.4, -2.6), 0xffe0b0, 3, 5); },
  };
};

// ===== studio (live, néons, projecteurs) =====
DECORS.studio = (O) => {
  piece(O, { w: 9, d: 8, h: 4, sol: "beton", solC: "#1a1a24", mur: "#141420", plafond: "#0a0a12" });
  const scene0 = bloc(scene, 5, .3, 3, matC("#2a2a3a", .4, .3), O.x, .15, O.z - 2, .05);
  const neonC = [0xff40c0, 0x40c0ff, 0xffe040, 0x80ff60];
  const neons = []; for (let i = 0; i < 4; i++) { const n = new THREE.Mesh(BOX(.12, 3, .12), matLum(neonC[i], 2.4)); n.position.set(O.x - 3 + i * 2, 2, O.z - 3.9); scene.add(n); neons.push(n); }
  const ecran = new THREE.Mesh(new THREE.PlaneGeometry(4, 1.6), new THREE.MeshBasicMaterial({ map: texPanneau("LIVE", "#120018", "#ff40c0", 512, 200, 140), toneMapped: false })); ecran.position.set(O.x, 2.8, O.z - 3.95); scene.add(ecran);
  for (const s of [-1, 1]) { stat(new THREE.CylinderGeometry(.05, .05, 2.2, 8), MAT.noir, O.x + s * 3, 1.1, O.z + 1); const pj = new THREE.Mesh(new THREE.CylinderGeometry(.25, .18, .4, 12), MAT.noir); pj.position.set(O.x + s * 3, 2.3, O.z + 1); pj.rotation.x = .9; pj.rotation.z = -s * .4; scene.add(pj); }
  const cam = G(); bloc(cam, .4, .3, .6, MAT.noir, 0, 1.5, 0, .04); stat(new THREE.CylinderGeometry(.03, .03, 1.4, 6), MAT.noir, O.x + 1.8, .7, O.z + 2.2); cam.position.set(O.x + 1.8, 0, O.z + 2.2); cam.rotation.y = Math.PI + .5;
  stat(new THREE.CylinderGeometry(.03, .03, 1.5, 6), MAT.metal, O.x, .75 + .3, O.z - 1.2); stat(new THREE.SphereGeometry(.06, 8, 6), MAT.noir, O.x, 1.85, O.z - 1.2);
  return {
    ecran,
    slots: { scene: [0, -1.6, 0, "debout", .3], scene2: [-.8, -1.8, .3, "debout", .3], scene3: [.8, -1.8, -.3, "debout", .3], public: [0, 1.4, Math.PI, "debout"], cote: [-3, 0, Math.PI / 2, "debout"] },
    cams: [[[0, 1.8, 4], [0, 1.4, -2]], [[-2.4, 1.3, 1.8], [.4, 1.6, -1.8]], [[2.4, 2.6, 2.6], [-.5, 1, -1.8]]],
    box: [-4.2, 4.2, -3.7, 3.7, .3, 3.7],
    amb: () => AMB.studio,
    maj(t, lt, o) {
      if (o.ecran) ecran.material.map = texCache("st" + o.ecran, () => texPanneau(o.ecran, "#120018", o.ecranC || "#ff40c0", 512, 200, o.ecran.length > 6 ? 70 : 130));
      neons.forEach((n, i) => { const k = .6 + .4 * Math.sin(t * 3 + i * 1.7); n.material.color.setRGB(...new THREE.Color(neonC[i]).toArray().map(c => c * 2.4 * k)); lumiere(V(n.position.x, 2, n.position.z + .4), neonC[i], 5 * k, 6); });
      for (const s of [-1, 1]) lumiere(L(O, s * 2.4, 2.4, .2), 0xfff0e0, 10, 7);
    },
  };
};

// ===== bibliothèque =====
DECORS.bibliotheque = (O) => {
  piece(O, { w: 10, d: 10, h: 4.2, sol: "parquet", solC: "#5a3a22", murTex: "rayures", mur: "#5a3a2a", mur2: "#4a2e20", plafond: "#3a2418" });
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) etagere(O.x + s * 2.2, O.z - 3.5 + i * 2.2, s > 0 ? -Math.PI / 2 : Math.PI / 2, 2, 3.4, true);
  for (let i = 0; i < 3; i++) etagere(O.x - 3 + i * 3, O.z - 4.9, 0, 2.6, 3.8, true);
  table(O.x, O.z + 2.6, 2.2, 1.1, "#6a4022"); chaise(O.x - .5, O.z + 3.4, Math.PI); chaise(O.x + .5, O.z + 1.8, 0);
  const lb = []; for (const x of [-.6, .6]) { const l = lampe(O.x + x, .85, O.z + 2.6, 0xa0ffa0, false); lb.push(l); }
  // allée secrète lumineuse
  const allee = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 8).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd890, transparent: true, opacity: 0, depthWrite: false })); allee.position.set(O.x, .02, O.z - 1.2); scene.add(allee);
  const livresL = []; for (let i = 0; i < 40; i++) { const b = dyn(G()); bloc(b, .12, .3, .2, matC(["#c83a2a", "#3a5aa0", "#3a9a5a", "#e8c040"][i % 4], .6), 0, 0, 0, .01); b.userData = { i }; livresL.push(b); }
  return {
    slots: { table: [-.5, 3.1, Math.PI, "assis", -.1], tableDort: [-.5, 3.1, Math.PI, "assis", -.1], allee: [0, 0, Math.PI, "debout"], fond: [0, -3, 0, "debout"], rayon: [1.4, -1.4, -Math.PI / 2, "debout"], bib: [.6, -2.2, Math.PI * .9, "debout"] },
    cams: [[[2.2, 2.4, 4.6], [-.4, 1.0, 1.6]], [[0, 1.6, 4.2], [0, 1.6, -4]], [[-1.2, 1.4, -.6], [1.6, 1.6, -2]], [[0, 3.6, 2.5], [0, 0, -2]]],
    box: [-1.3, 1.3, -4.5, 4.6, .3, 4],
    amb: () => AMB.nuitInt,
    maj(t, lt, o) {
      const nuit = o.minuit; lumiere(L(O, 0, 1.3, 2.6), 0xc0ffb0, 6, 5);
      lumiere(L(O, 0, 3.8, 0), nuit ? 0x6080c0 : 0xffe0b0, nuit ? 2 : 8, 12);
      allee.material.opacity = o.allee ? .35 : 0; if (o.allee) lumiere(L(O, 0, 2, -2), 0xffd890, 12, 9);
      if (o.livres) livresL.forEach((b, i) => { b.visible = true; const a = t * .4 + i * .7; b.position.set(O.x + Math.sin(a) * (1 + (i % 3) * .3), 1.8 + Math.sin(t + i) * .6 + (i % 5) * .3, O.z - 1.5 + Math.cos(a) * 1.2); b.rotation.set(t + i, t * .7 + i, 0); });
    },
  };
};

// ===== phare (extérieur de nuit, mer, lanterne qui tourne) =====
DECORS.phare = (O) => {
  const geo = new THREE.PlaneGeometry(260, 260, 60, 60); geo.rotateX(-Math.PI / 2);
  const mer = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x0a2a40, roughness: .2, metalness: .3 })); mer.position.set(O.x, -.6, O.z); scene.add(mer); const P0 = geo.attributes.position.array.slice();
  for (let i = 0; i < 22; i++) { const b = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4 + hash(i) * 2, 0), matC("#4a4a4a", .9)); b.position.set(O.x + (hash(i + 1) - .5) * 12, -.8, O.z + (hash(i + 2) - .5) * 12); b.rotation.set(hash(i) * 3, hash(i + 4) * 3, 0); scene.add(b); }
  stat(new THREE.CylinderGeometry(6, 7, 1.6, 20), matC("#5a5a50", .95), O.x, -.2, O.z);
  const tour = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.8, 14, 20), new THREE.MeshStandardMaterial({ map: tex(toile(64, 256, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#c83a2a" : "#f4f0e8"; g.fillRect(0, i * 32, 64, 32); } })), roughness: .8 }));
  tour.position.set(O.x - 2, 7.6, O.z - 2.5); tour.castShadow = true; scene.add(tour);
  stat(new THREE.CylinderGeometry(1.6, 1.6, .3, 20), MAT.noir, O.x - 2, 14.7, O.z - 2.5); stat(new THREE.CylinderGeometry(1.1, 1.1, 1.6, 16), new THREE.MeshStandardMaterial({ color: 0xfff4c0, emissive: 0xffe080, emissiveIntensity: 1.5 }), O.x - 2, 15.6, O.z - 2.5); stat(new THREE.ConeGeometry(1.4, 1.2, 16), MAT.noir, O.x - 2, 17, O.z - 2.5);
  const faisceau = new THREE.Mesh(new THREE.ConeGeometry(4, 40, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: .1, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
  const fp = new THREE.Group(); fp.position.set(O.x - 2, 15.6, O.z - 2.5); scene.add(fp); faisceau.rotation.z = Math.PI / 2; faisceau.position.x = 20; fp.add(faisceau);
  const porteP = new THREE.Mesh(BOX(.9, 1.9, .1), matC("#3a5a3a", .6)); porteP.position.set(O.x - 1.0, 1.55, O.z - .95); porteP.rotation.y = .5; scene.add(porteP);
  const fenP = new THREE.Mesh(new THREE.PlaneGeometry(.5, .7), matLum(0xffd890, 1.5)); fenP.position.set(O.x - .55, 5, O.z - 1.4); fenP.rotation.y = .6; scene.add(fenP);
  const lueurs = []; for (let i = 0; i < 18; i++) lueurs.push([(hash(i) - .5) * 30, 20 + hash(i + 7) * 30]);
  return {
    slots: { seuil: [.2, .4, Math.PI * .85, "debout", .6], rocher: [2.4, 1.6, Math.PI * .7, "debout", .6], quai: [1.2, 3.4, Math.PI, "debout", .6], mer1: [4, 6.5, -2.4, "debout", -.2], mer2: [2.6, 7.4, -2.6, "debout", -.2], mer3: [5.4, 7.8, -2.4, "debout", -.2] },
    cams: [[[6, 3, 9], [-1, 3, -2]], [[-2, 1.8, 6], [2, 1.2, 0]], [[1, 1.7, 1.2], [6, .5, 20]], [[10, 12, 16], [-2, 8, -2]]],
    box: [-40, 40, -40, 40, .4, 30],
    amb: o => o.aube ? AMB.aube : AMB.nuitExt,
    maj(t, lt, o) {
      const p = geo.attributes.position.array; for (let i = 0; i < p.length; i += 3) p[i + 1] = Math.sin(P0[i] * .2 + t * 1.2) * .15 + Math.sin(P0[i + 2] * .25 - t) * .12; geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
      fp.rotation.y = t * .6; lumiere(V(O.x - 2, 15.6, O.z - 2.5), 0xfff0b0, 30, 40); lumiere(L(O, -.6, 2.5, -.2), 0xffd890, 6, 7);
      const n = o.lueurs ?? 0; if (n) for (let i = 0; i < Math.min(n, lueurs.length); i++) { const [x, z] = lueurs[i]; const k = val(o.approche ?? 0, o.__u); lueur(V(O.x + x * (1 - k * .6), .3 + Math.sin(t * 2 + i) * .1, O.z + z * (1 - k * .7)), 0xa0d8ff, .7, 1.4); }
      if (o.morse) { const on = (Math.floor(t * 4) % 5) < 2; lueur(L(O, 8, .4, 40), 0xffffff, on ? 1 : 0, 3); }
    },
  };
};

// ===== salle de classe =====
DECORS.ecole = (O) => {
  piece(O, { w: 8, d: 7, h: 3, sol: "carreaux", solC: "#d8d0c0", solC2: "#c8c0b0", mur: "#f0e8c8", plafond: "#f4f4f0" });
  const tab = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.3), new THREE.MeshStandardMaterial({ map: tex(toile(512, 196, (g) => { g.fillStyle = "#2a4a3a"; g.fillRect(0, 0, 512, 196); texte(g, "Lundi 12 mars", 256, 50, 34, "#f4f4f0"); g.strokeStyle = "#f4f4f0"; g.lineWidth = 3; g.beginPath(); g.moveTo(60, 120); g.lineTo(450, 120); g.stroke(); texte(g, "2 + 2 = ?", 256, 160, 40, "#f4f4f0"); })), roughness: .9 }));
  tab.position.set(O.x, 1.6, O.z - 3.48); scene.add(tab); stat(BOX(3.6, .08, .12), MAT.bois, O.x, .9, O.z - 3.42);
  bloc(scene, 1.6, .8, .7, MAT.boisF, O.x + 2, .4, O.z - 2.4, .03);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) { table(O.x - 2.4 + i * 2.4, O.z - .8 + r * 1.5, 1.2, .55, "#c8a070", .7); chaise(O.x - 2.4 + i * 2.4, O.z - .8 + r * 1.5 + .45, Math.PI, "#3a6ab0"); }
  for (const z of [-2, 0, 2]) fenetre(O.x - 3.98, 1.7, O.z + z, Math.PI / 2, 1.2, 1.3, "jour");
  porte(O.x + 3.99, O.z + 2.6, -Math.PI / 2, "#5a7a9a");
  return {
    slots: { prof: [1.2, -2.8, 0, "debout"], eleve1: [-2.4, -.35, Math.PI, "assis", -.1], eleve2: [0, -.35, Math.PI, "assis", -.1], eleve3: [2.4, -.35, Math.PI, "assis", -.1], eleve4: [-2.4, 1.15, Math.PI, "assis", -.1], eleve5: [0, 1.15, Math.PI, "assis", -.1], eleve6: [2.4, 1.15, Math.PI, "assis", -.1], centre: [-.8, -1.8, 0, "debout"], porte: [3.4, 2.6, -Math.PI / 2, "debout"] },
    cams: [[[2.8, 2.2, 3.2], [-.6, 1, -1.5]], [[0, 1.7, -3.0], [0, 1.0, 1.5]], [[-3.4, 1.6, 2.8], [1, 1.2, -1]]],
    box: [-3.7, 3.7, -3.2, 3.2, .3, 2.8],
    amb: () => AMB.jourInt,
    maj(t, lt, o) { lumiere(L(O, 0, 2.7, 0), 0xfff8f0, 8, 9); },
  };
};

// ===== vaisseau (cockpit) =====
DECORS.vaisseau = (O) => {
  piece(O, { w: 6, d: 6, h: 2.8, sol: "beton", solC: "#3a3e48", mur: "#c8ccd4", plafond: "#9aa0aa" });
  const hub = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2), new THREE.MeshBasicMaterial({ color: 0x000004 })); hub.position.set(O.x, 1.6, O.z - 2.98); scene.add(hub);
  const terre = new THREE.Mesh(new THREE.SphereGeometry(6, 32, 24), new THREE.MeshStandardMaterial({ map: tex(toile(256, 128, (g) => { g.fillStyle = "#1a4a9a"; g.fillRect(0, 0, 256, 128); g.fillStyle = "#3a8a3a"; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(hash(i) * 256, 20 + hash(i + 3) * 88, 6 + hash(i + 5) * 14, 0, 7); g.fill(); } g.fillStyle = "rgba(255,255,255,.6)"; for (let i = 0; i < 30; i++) g.fillRect(hash(i + 9) * 256, hash(i + 11) * 128, 30, 4); })), roughness: .8 }));
  terre.position.set(O.x + 4, -2, O.z - 20); scene.add(terre);
  bloc(scene, 5, .9, .8, matC("#2a2e38", .4, .5), O.x, .45, O.z - 2.4, .05);
  const ecr = []; for (let i = 0; i < 4; i++) { const e = new THREE.Mesh(new THREE.PlaneGeometry(.8, .4), matLum([0x40c0ff, 0x60ff80, 0xffc040, 0xff4060][i], 1.2)); e.position.set(O.x - 1.8 + i * 1.2, 1.0, O.z - 2.0); e.rotation.x = -.6; scene.add(e); ecr.push(e); }
  for (const x of [-.8, .8]) { bloc(scene, .7, .15, .7, matC("#3a3a44", .7), O.x + x, .5, O.z - 1, .05); bloc(scene, .7, .9, .15, matC("#3a3a44", .7), O.x + x, 1.0, O.z - .6, .05); }
  return {
    slots: { pilote: [-.8, -1, Math.PI, "assis", -.1], copilote: [.8, -1, Math.PI, "assis", -.1], centre: [0, .6, Math.PI, "debout"], fond: [0, 2.2, Math.PI, "debout"] },
    cams: [[[1.6, 1.7, 2.4], [-.4, 1.2, -1.5]], [[0, 1.5, -2.2], [0, 1.2, 1.5]], [[-2.4, 1.6, 1.0], [1, 1.4, -2.2]]],
    box: [-2.7, 2.7, -2.4, 2.7, .3, 2.6],
    amb: () => AMB.espace,
    maj(t, lt, o) { const al = o.alarme ? (Math.sin(t * 8) > 0 ? 1 : .2) : 0; lumiere(L(O, 0, 2.5, 0), al ? 0xff2020 : 0xe0f0ff, al ? 8 * al : 6, 7); terre.rotation.y = t * .02; ecr.forEach((e, i) => e.material.color.setScalar(1 + .3 * Math.sin(t * 3 + i))); },
  };
};

Object.assign(ALIAS, {
  gare: ["bus", { jour: 1 }], train: ["bus", { jour: 1 }], ville: ALIAS.ville || ["toits", {}], rue: ["rueJour", {}], rueNuit: ["rueJour", { nuit: 1 }],
  centreVille: ["rueJour", {}], cimetiere: ["chantier", {}], espace: ["vaisseau", {}], station: ["vaisseau", {}],
});
