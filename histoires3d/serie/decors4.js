// Décors supplémentaires des histoires 28 à 50 : quai de gare, stade.
import { THREE, V, scene, toile, tex, matC, matLum, bloc, stat, BOX, lumiere, hash, clamp, lerp, lueur } from "../moteur3d/moteur.js";
import { DECORS, ALIAS, AMB, mur, texSol, matTex, val, texCache, L } from "./decors.js";
import { G, dyn, MAT, texPanneau, texte } from "./objets.js";

// ===== quai de gare (train qui entre ou repart, horloge, bancs) =====
DECORS.quai = (O) => {
  stat(BOX(140, .1, 140), matC("#5a5a52", .95), O.x, -.6, O.z);
  stat(BOX(6, 1.0, 80), matTex(texSol("beton", "#b8b4aa"), [4, 40]), O.x - 1, -.5, O.z);
  stat(BOX(.35, .02, 80), matC("#f0c020", .5), O.x + 1.75, .01, O.z);
  for (const x of [3.2, 4.6]) stat(BOX(.12, .14, 140), matC("#8a8a90", .3, .7), O.x + x, -.5, O.z);
  for (let i = 0; i < 70; i++) stat(BOX(2.2, .1, .3), MAT.boisF, O.x + 3.9, -.56, O.z - 70 + i * 2);
  // auvent et piliers
  stat(BOX(5, .14, 40), matC("#3a4a5a", .6, .3), O.x - 1.2, 4.2, O.z);
  for (let i = 0; i < 6; i++) { stat(BOX(.22, 4.2, .22), matC("#2a3a4a", .5, .4), O.x - 2.6, 2.1, O.z - 15 + i * 6); stat(BOX(1.6, .08, .16), matLum(0xfff4dc, 1.4), O.x - 1.2, 4.1, O.z - 15 + i * 6); }
  // bancs
  for (const z of [-1.2, 4.8]) { bloc(scene, .5, .08, 1.8, MAT.bois, O.x - 2.0, .45, O.z + z, .02); bloc(scene, .08, .5, 1.8, MAT.bois, O.x - 2.25, .75, O.z + z, .02); for (const dz of [-.7, .7]) bloc(scene, .45, .45, .08, MAT.noir, O.x - 2.0, .22, O.z + z + dz, .01); }
  // horloge sur poteau
  stat(new THREE.CylinderGeometry(.06, .06, 3, 8), MAT.noir, O.x - .5, 1.5, O.z + 1.5);
  const cadran = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .1, 32).rotateZ(Math.PI / 2), MAT.blanc); cadran.position.set(O.x - .5, 3.2, O.z + 1.5); scene.add(cadran);
  const aig = []; for (const [l, w] of [[.26, .05], [.36, .03]]) { const a = new THREE.Mesh(BOX(.02, l, w), MAT.noir); a.geometry.translate(0, l / 2, 0); a.position.set(O.x - .44, 3.2, O.z + 1.5); scene.add(a); aig.push(a); }
  // panneau
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .5), new THREE.MeshBasicMaterial({ map: texPanneau("QUAI 3", "#0a1a3a", "#ffffff", 512, 116, 70), toneMapped: false }));
  pan.position.set(O.x - 1.0, 3.5, O.z - 4); pan.rotation.y = Math.PI / 2; scene.add(pan);
  // gare au fond : façade
  stat(BOX(14, 7, 2), matC("#c8b090", .9), O.x - 9, 3, O.z);
  for (let i = 0; i < 5; i++) stat(BOX(.1, 2.2, 1.4), matC("#3a5a7a", .2, .3), O.x - 7.95, 2, O.z - 10 + i * 5);
  // train
  const train = dyn(G());
  for (let w = 0; w < 4; w++) {
    const z0 = -w * 14.5; bloc(train, 3, 3.4, 14, matC(w ? "#d8d8dc" : "#c83a3a", .4, .2), 0, 1.4, z0, .4);
    bloc(train, 3.04, .9, 12.4, matC("#1a2a3a", .1, .4), 0, 2.0, z0, .05);
    bloc(train, 3.06, .3, 14, matC("#2a5ac8", .4), 0, .6, z0, .05);
    for (const dz of [-4.5, 4.5]) bloc(train, 3.08, 2.3, 1.2, matC("#8a8a90", .3, .4), 0, 1.15, z0 + dz, .05);
  }
  bloc(train, 2.6, .5, .1, matLum(0xfff0c0, 2), 0, .9, 7.02, .02);
  return {
    slots: { banc: [-2.0, -1.5, Math.PI / 2, "assis", -.05], banc2: [-2.0, -.6, Math.PI / 2, "assis", -.05], quai: [.2, 1.2, Math.PI / 2, "debout"], quai2: [-.6, 2.4, Math.PI / 2, "debout"], bord: [1.2, -1.2, Math.PI / 2, "debout"], centre: [-.4, 3.5, Math.PI, "debout"], loin: [-.8, -12, 0, "debout"], porte: [1.5, 4.5, -Math.PI / 2, "debout"], horloge: [-.9, 2.2, Math.PI * .6, "debout"] },
    cams: [[[-3.4, 2.0, 7.5], [1.0, 1.1, -3]], [[1.4, 1.6, 4.2], [-1.6, 1.0, -1.4]], [[-.6, 1.7, -7], [0, 1.2, 3]], [[-1.2, 4.6, 12], [1.5, .5, -6]]],
    box: [-3.6, 5.5, -30, 30, .3, 4],
    amb: o => o.nuit ? AMB.nuitExt : o.soir ? AMB.soirExt : AMB.jourExt,
    maj(t, lt, o) {
      const h = o.heure || [8, 14]; aig[0].rotation.x = -(h[0] % 12 + h[1] / 60) / 12 * Math.PI * 2; aig[1].rotation.x = -h[1] / 60 * Math.PI * 2;
      if (o.panneau) pan.material.map = texCache("quai" + o.panneau, () => texPanneau(o.panneau, "#0a1a3a", "#ffffff", 512, 116, o.panneau.length > 8 ? 46 : 70));
      if (o.train !== undefined) { train.visible = true; const u = typeof o.train === "number" ? o.train : val(o.train, o.__u); train.position.set(O.x + 3.9, 0, O.z + lerp(70, 8, clamp(u))); }
      for (let i = 0; i < 3; i++) lumiere(L(O, -1.2, 3.9, -6 + i * 6), 0xfff4dc, o.nuit ? 9 : 4, 9);
    },
  };
};
Object.assign(ALIAS, { gare: ["quai", {}], train: ["bus", { jour: 1 }], salle: ["boutique", {}] });

// ===== stade (pelouse, buts, tribunes, projecteurs) =====
DECORS.stade = (O) => {
  const herbe = tex(toile(256, 256, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#3a8a3a" : "#46963e"; g.fillRect(0, i * 32, 256, 32); } }));
  herbe.wrapS = herbe.wrapT = THREE.RepeatWrapping; herbe.repeat.set(1, 6);
  stat(BOX(70, .1, 110), new THREE.MeshStandardMaterial({ map: herbe, roughness: .95 }), O.x, -.05, O.z);
  const ligne = matC("#f4f4f4", .6);
  stat(BOX(.12, .02, 90), ligne, O.x - 30, .01, O.z); stat(BOX(.12, .02, 90), ligne, O.x + 30, .01, O.z);
  stat(BOX(60, .02, .12), ligne, O.x, .01, O.z - 45); stat(BOX(60, .02, .12), ligne, O.x, .01, O.z); stat(BOX(60, .02, .12), ligne, O.x, .01, O.z + 45);
  const rond = new THREE.Mesh(new THREE.RingGeometry(8.9, 9.1, 64).rotateX(-Math.PI / 2), ligne); rond.position.set(O.x, .015, O.z); scene.add(rond);
  stat(BOX(16, .02, .12), ligne, O.x, .01, O.z - 31); for (const s of [-1, 1]) stat(BOX(.12, .02, 14), ligne, O.x + s * 8, .01, O.z - 38);
  // but
  const poteau = matC("#ffffff", .3);
  for (const s of [-1, 1]) stat(BOX(.14, 2.4, .14), poteau, O.x + s * 3.6, 1.2, O.z - 45);
  stat(BOX(7.3, .14, .14), poteau, O.x, 2.4, O.z - 45);
  const filet = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .25, side: THREE.DoubleSide });
  mur(new THREE.PlaneGeometry(7.2, 2.4), filet, O.x, 1.2, O.z - 46.5, 0);
  // tribunes avec public
  const coul = ["#c83a3a", "#3a5ac8", "#e8c040", "#f0f0f0", "#3a3a44", "#8a5a3a"];
  const geo = BOX(.42, .5, .3), mats = coul.map(c => matC(c, .8));
  const pub = []; const tribune = matC("#6a6a72", .9);
  for (const s of [-1, 1]) {
    for (let r = 0; r < 10; r++) {
      stat(BOX(4.0, .7, 100), tribune, O.x + s * (36 + r * 1.2), .35 + r * .7, O.z);
      for (let i = 0; i < 90; i++) { if (hash(i * 13 + r * 7 + s) < .25) continue; const m = new THREE.Mesh(geo, mats[Math.floor(hash(i + r * 91 + s * 7) * 6)]); m.position.set(O.x + s * (36 + r * 1.2), .95 + r * .7, O.z - 45 + i + hash(i + r) * .4); scene.add(m); pub.push(m); }
    }
  }
  // projecteurs
  const proj = [];
  for (const [x, z] of [[-34, -40], [34, -40], [-34, 40], [34, 40]]) {
    stat(BOX(.6, 22, .6), matC("#8a8a90", .4, .6), O.x + x, 11, O.z + z);
    stat(BOX(4, 2, .5), matLum(0xffffff, 2.2), O.x + x * .97, 22, O.z + z * .97);
    proj.push(V(O.x + x * .9, 20, O.z + z * .9));
  }
  return {
    slots: { tribune: [-36, 2, Math.PI / 2, "assis", .95], tribune2: [-36, 3, Math.PI / 2, "assis", .95], terrain: [0, -30, 0, "debout"], terrain2: [2, -32, 0, "debout"], but: [0, -44, 0, "debout"], centre: [0, 0, Math.PI, "debout"], bord: [-28, 0, Math.PI / 2, "debout"], penalty: [0, -34, Math.PI, "debout"] },
    cams: [[[-14, 6, 14], [2, 1, -20]], [[6, 2.2, -24], [-1, 1.2, -42]], [[-22, 3.5, 6], [-36, 2.5, 2]], [[0, 18, 30], [0, 0, -10]]],
    box: [-34, 34, -48, 48, .3, 30],
    amb: o => o.nuit ? AMB.nuitExt : o.soir ? AMB.soirExt : AMB.jourExt,
    maj(t, lt, o) {
      const vide = !!o.vide; pub.forEach((m, i) => { m.visible = !vide; if (!vide) m.position.y = m.userData.y0 ?? (m.userData.y0 = m.position.y), m.position.y = m.userData.y0 + (o.joie ? Math.max(0, Math.sin(t * 9 + i)) * .25 : 0); });
      if (o.nuit || o.soir) proj.forEach(p => lumiere(p, 0xffffff, 900, 90));
    },
  };
};

// ===== cour d'école (façade, préau, marronnier, marelle, cloche) =====
DECORS.cour = (O) => {
  stat(BOX(120, .1, 120), matC("#a8a49a", .95), O.x, -.05, O.z);
  const fac = tex(toile(512, 256, (g) => {
    g.fillStyle = "#e8d8b8"; g.fillRect(0, 0, 512, 256);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 6; i++) { g.fillStyle = "#4a6a8a"; g.fillRect(22 + i * 82, 26 + j * 110, 52, 70); g.fillStyle = "#f4f0e8"; g.fillRect(18 + i * 82, 96 + j * 110, 60, 6); }
    g.fillStyle = "#5a3a22"; g.fillRect(226, 150, 60, 106); texte(g, "ÉCOLE", 256, 128, 26, "#3a2a1a");
  }));
  const m = new THREE.Mesh(BOX(20, 8, 1), [matC("#e8d8b8", .9), matC("#e8d8b8", .9), matC("#8a3a2a", .8), matC("#e8d8b8", .9), new THREE.MeshStandardMaterial({ map: fac, roughness: .9 }), matC("#e8d8b8", .9)]);
  m.position.set(O.x, 4, O.z - 8); scene.add(m);
  const toit = new THREE.Mesh(BOX(21, 1.4, 3), matC("#8a3a2a", .8)); toit.position.set(O.x, 8.5, O.z - 8.2); scene.add(toit);
  // préau
  stat(BOX(8, .2, 4), matC("#6a5a4a", .8), O.x + 7, 3.2, O.z - 5.5); for (const x of [3.4, 10.6]) stat(BOX(.25, 3.2, .25), matC("#4a3a2a", .8), O.x + x, 1.6, O.z - 3.7);
  // marronnier
  stat(new THREE.CylinderGeometry(.35, .5, 4, 8), MAT.boisF, O.x - 6, 2, O.z - 1);
  for (let i = 0; i < 4; i++) stat(BOX(3, 2.4, 3), matC(["#3a7a3a", "#4a8a3a"][i % 2], .85), O.x - 6 + (hash(i) - .5) * 2, 4.6 + hash(i + 3) * 1.4, O.z - 1 + (hash(i + 7) - .5) * 2);
  // marelle
  const mar = matC("#f4f4f4", .6); for (let i = 0; i < 6; i++) { stat(BOX(.9, .02, .06), mar, O.x + 2, .01, O.z + 2 + i * .9); for (const s of [-1, 1]) stat(BOX(.06, .02, .9), mar, O.x + 2 + s * .45, .01, O.z + 2.45 + i * .9); }
  // cloche
  stat(BOX(.1, .9, .1), MAT.noir, O.x + 1.6, 3.2, O.z - 7.4);
  const cl = new THREE.Mesh(new THREE.CylinderGeometry(.12, .25, .35, 12, 1, true), matC("#c8a040", .3, .7)); cl.material.side = THREE.DoubleSide; cl.position.set(O.x + 1.6, 2.6, O.z - 7.3); scene.add(cl);
  // muret et grille
  for (const s of [-1, 1]) stat(BOX(.4, 1, 24), matC("#c8c0b0", .9), O.x + s * 12, .5, O.z + 2);
  return {
    slots: { centre: [0, 0, Math.PI, "debout"], porte: [0, -7, 0, "debout"], cloche: [1.6, -6.7, Math.PI, "debout"], inst: [0, -5.2, 0, "debout"], g1: [-2.4, -1, Math.PI, "debout"], g2: [-1.2, -1.4, Math.PI, "debout"], g3: [1.2, -1.4, Math.PI, "debout"], g4: [2.4, -1, Math.PI, "debout"], g5: [-1.8, .4, Math.PI, "debout"], g6: [1.8, .4, Math.PI, "debout"], marelle: [2, 3, Math.PI, "debout"] },
    cams: [[[0, 2.2, 7], [0, 1.4, -4]], [[-4, 1.8, -2], [1, 1.4, -5.5]], [[0, 1.6, -3.6], [0, 1.3, 1]], [[6, 5, 9], [-1, .5, -3]]],
    box: [-11, 11, -7, 30, .3, 20],
    amb: o => o.soir ? AMB.soirExt : AMB.jourExt,
    maj(t, lt, o) { if (o.sonne) cl.rotation.z = Math.sin(t * 12) * .35; else cl.rotation.z = 0; },
  };
};
