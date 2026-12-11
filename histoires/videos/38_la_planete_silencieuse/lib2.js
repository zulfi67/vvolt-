// Décors et personnages ajoutés pour les épisodes 2 et 3 (s'appuie sur lib.js).
"use strict";
const ELIAS = { peau:[196,206,214], ombre:[104,116,138], cheveux:[30,28,30], meche:[62,66,80], yeux:[120,150,190], age:0 };
const LISE  = { peau:[236,192,160], ombre:[170,116,96], cheveux:[196,150,80], meche:[236,200,130], yeux:[80,110,150], age:0 };

// mouvement de bouche pour une réplique : alterne les formes selon le temps
function parle(t, a, b, base="severe"){ if(t<a||t>b) return base; const k=Math.sin(t*15)+Math.sin(t*9.3); return k>.6?"chuchote":(k<-.8?"neutre":base); }

function neige(t, n=160, vent=40, seed=4, alpha=.9){
  const r=rng(seed); c.save(); c.fillStyle="#fff";
  for(let i=0;i<n;i++){ const sz=1+r()*4, sp=40+r()*90, x0=r()*W, ph=r()*10;
    const y=((r()*H + t*sp*(sz*.4+.6)) % (H+40)) - 20, x=((x0 + t*vent*(sz*.3) + Math.sin(t*.8+ph)*30) % (W+40)+W+40)%(W+40)-20;
    c.globalAlpha=alpha*(.35+.65*(sz/5)); ell(x,y,sz,sz); c.fill(); }
  c.restore();
}
function rayons(x,y,ang,larg,long,a=.18,col="255,230,190"){
  c.save(); c.globalCompositeOperation="lighter"; c.translate(x,y); c.rotate(ang);
  for(let i=0;i<5;i++){ const w=larg*(.5+i*.25), al=a*(1-i*.17); c.fillStyle=linear(0,0,long,0,[[0,`rgba(${col},${al})`],[1,`rgba(${col},0)`]]);
    c.beginPath(); c.moveTo(0,-w*.3); c.lineTo(long,-w); c.lineTo(long,w); c.lineTo(0,w*.3); c.fill(); }
  c.restore();
}

// ---- chambre de Noah (matin) ----
function chambre(t, o={}){
  const lum=o.lum??1;
  c.fillStyle=linear(0,0,0,H,[[0,"#4a4a5a"],[1,"#2a2630"]]); c.fillRect(0,0,W,H);
  c.save(); c.globalAlpha=.18; for(let x=0;x<W;x+=48){ c.fillStyle=x%96?"#8a8aa0":"#5a5a70"; c.fillRect(x,0,48,1300); } c.restore();
  // fenêtre à gauche, lumière du matin
  c.fillStyle=linear(0,240,0,900,[[0,"#cfe0f0"],[1,"#f6e2c0"]]); c.fillRect(70,240,330,620);
  c.strokeStyle="#3a2a20"; c.lineWidth=18; c.strokeRect(70,240,330,620); c.lineWidth=10; c.beginPath(); c.moveTo(235,240); c.lineTo(235,860); c.moveTo(70,550); c.lineTo(400,550); c.stroke();
  c.fillStyle="rgba(240,230,215,.85)"; c.beginPath(); c.moveTo(40,210); c.quadraticCurveTo(120,560,60,900); c.lineTo(20,900); c.lineTo(20,210); c.fill();
  c.beginPath(); c.moveTo(430,210); c.quadraticCurveTo(360,560,420,900); c.lineTo(460,900); c.lineTo(460,210); c.fill();
  rayons(235,520,.55,160,1500,.16*lum);
  // tête de lit
  c.fillStyle=linear(0,900,0,1300,[[0,"#5a3a24"],[1,"#3a2414"]]); c.beginPath(); c.roundRect(160,880,880,520,40); c.fill();
  c.strokeStyle="rgba(0,0,0,.3)"; c.lineWidth=8; for(let x=240;x<1000;x+=110){ c.beginPath(); c.moveTo(x,930); c.lineTo(x,1380); c.stroke(); }
  // oreiller
  c.fillStyle="#e8e2d8"; c.beginPath(); c.ellipse(600,980,400,170,-.05,0,PI*2); c.fill(); c.fillStyle="rgba(120,110,140,.25)"; c.beginPath(); c.ellipse(620,1040,360,100,0,0,PI*2); c.fill();
  c.save(); c.globalCompositeOperation="lighter"; c.globalAlpha=.18*lum; c.fillStyle=radial(230,560,0,1100,[[0,"rgba(255,220,170,1)"],[1,"rgba(255,220,170,0)"]]); c.fillRect(0,0,W,H); c.restore();
}
function couverture(y, t){
  c.fillStyle=linear(0,y,0,H,[[0,"#6a7a9a"],[1,"#3a4660"]]);
  c.beginPath(); c.moveTo(-20,y+60); c.bezierCurveTo(200,y-20+Math.sin(t*1.6)*4,700,y+30,1100,y-10); c.lineTo(1100,H); c.lineTo(-20,H); c.fill();
  c.strokeStyle="rgba(0,0,0,.25)"; c.lineWidth=5; [[120,y+120,300,y+420],[520,y+60,640,y+380],[860,y+80,980,y+460]].forEach(([a,b,cc,d])=>{ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo((a+cc)/2+40,(b+d)/2,cc,d); c.stroke(); });
  c.strokeStyle="rgba(255,255,255,.15)"; c.lineWidth=3; for(let x=-20;x<1100;x+=60){ c.beginPath(); c.moveTo(x,y+90); c.lineTo(x+30,H); c.stroke(); }
}

// ---- cuisine ----
function cuisine(t, o={}){
  c.fillStyle=linear(0,0,0,H,[[0,"#5a4a3a"],[1,"#2a2018"]]); c.fillRect(0,0,W,H);
  // carrelage
  c.save(); c.globalAlpha=.35; for(let y=600;y<1150;y+=60) for(let x=0;x<W;x+=60){ c.fillStyle=((x+y)/60)%2?"#d8cfbf":"#b8ae9c"; c.fillRect(x+2,y+2,56,56); } c.restore();
  // fenêtre du fond
  c.fillStyle=linear(0,300,0,700,[[0,"#c8d4e0"],[1,"#e8dcc4"]]); c.fillRect(640,300,320,380); c.strokeStyle="#3a2a20"; c.lineWidth=14; c.strokeRect(640,300,320,380); c.beginPath(); c.moveTo(800,300); c.lineTo(800,680); c.stroke();
  rayons(800,500,2.35,150,1300,.14);
  // étagère, casseroles
  c.fillStyle="#3a2414"; c.fillRect(60,380,460,22); [[120,330,40],[220,320,50],[340,335,36],[440,325,44]].forEach(([x,y,r])=>{ c.fillStyle="#7a5a3a"; c.beginPath(); c.arc(x,y+30,r,PI,0); c.fill(); c.fillStyle="#2a1a10"; c.fillRect(x-r,y+28,2*r,6); });
  c.save(); c.globalCompositeOperation="lighter"; c.globalAlpha=.15; c.fillStyle=radial(800,500,0,900,[[0,"rgba(255,230,190,1)"],[1,"rgba(255,230,190,0)"]]); c.fillRect(0,0,W,H); c.restore();
}
function table(y){ c.fillStyle=linear(0,y,0,y+80,[[0,"#7a5232"],[1,"#4a2e18"]]); c.beginPath(); c.moveTo(-40,y); c.lineTo(W+40,y); c.lineTo(W+40,y+90); c.lineTo(-40,y+90); c.fill();
  c.fillStyle="#2e1c10"; c.fillRect(-40,y+90,W+80,H-y); c.strokeStyle="rgba(0,0,0,.25)"; c.lineWidth=3; for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(-40,y+12+i*13); c.bezierCurveTo(300,y+8+i*13,700,y+18+i*13,W+40,y+10+i*13); c.stroke(); } }
function tasse(x,y,s,t){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle="#e8e2d6"; c.beginPath(); c.moveTo(-50,-70); c.lineTo(50,-70); c.lineTo(40,0); c.quadraticCurveTo(0,14,-40,0); c.fill(); c.strokeStyle="#e8e2d6"; c.lineWidth=12; c.beginPath(); c.arc(56,-40,20,-1.3,1.3); c.stroke();
  c.fillStyle="#3a2010"; c.beginPath(); c.ellipse(0,-70,50,10,0,0,PI*2); c.fill();
  c.strokeStyle="rgba(255,255,255,.35)"; c.lineWidth=6; c.lineCap="round"; for(let k=0;k<3;k++){ c.beginPath(); for(let i=0;i<20;i++){ const yy=-80-i*9, xx=(k-1)*16+Math.sin(t*2+i*.4+k)*10; i?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.globalAlpha=.6; c.stroke(); }
  c.restore(); }

// ---- carnet manuscrit (vu de dessus) ----
// lignes : [[texte, début, fin, style]] ; style : "titre" | "regle" | "date" | "nom" ...
function papier(x,y,w,h,seed){ c.fillStyle=linear(x,y,x+w,y+h,[[0,"#e8dcc0"],[1,"#d4c49e"]]); c.fillRect(x,y,w,h);
  const r=rng(seed); for(let i=0;i<120;i++){ c.fillStyle=`rgba(120,90,40,${r()*.06})`; const rr=10+r()*60; c.beginPath(); c.arc(x+r()*w,y+r()*h,rr,0,PI*2); c.fill(); }
  c.strokeStyle="rgba(90,110,150,.18)"; c.lineWidth=2; for(let yy=y+120; yy<y+h-40; yy+=62){ c.beginPath(); c.moveTo(x+30,yy); c.lineTo(x+w-30,yy); c.stroke(); } }
function ecriture(txt, x, y, prog_, taille=46, couleur="#1e1a2a", style="italic"){
  if(prog_<=0) return; c.save(); c.font=`${style} ${taille}px Georgia, serif`; c.fillStyle=couleur; c.textBaseline="alphabetic";
  const w=c.measureText(txt).width; c.beginPath(); c.rect(x-10,y-taille*1.2,(w+20)*clamp(prog_),taille*1.7); c.clip();
  c.fillText(txt,x,y); c.globalAlpha=.25; c.fillText(txt,x+1.2,y+.8); c.restore();
  // plume
  if(prog_>0&&prog_<1){ c.save(); c.font=`${style} ${taille}px Georgia, serif`; const px=x+c.measureText(txt).width*prog_; c.strokeStyle="#2a2018"; c.lineWidth=7; c.lineCap="round"; c.beginPath(); c.moveTo(px,y-6); c.lineTo(px+90,y-170); c.stroke(); c.strokeStyle="#c9b48a"; c.lineWidth=3; c.beginPath(); c.moveTo(px+60,y-120); c.lineTo(px+130,y-230); c.stroke(); c.restore(); }
}
function carnet(t, lignes, o={}){
  c.fillStyle=linear(0,0,W,H,[[0,"#3a2616"],[1,"#1e120a"]]); c.fillRect(0,0,W,H);
  c.strokeStyle="rgba(0,0,0,.3)"; c.lineWidth=3; for(let i=0;i<30;i++){ c.beginPath(); c.moveTo(0,i*70); c.bezierCurveTo(300,i*70+20,700,i*70-10,W,i*70+10); c.stroke(); }
  c.save(); c.translate(540,960); c.rotate(o.rot??-.04); c.translate(-540,-960);
  c.fillStyle="rgba(0,0,0,.5)"; c.fillRect(70,330,960,1300);
  c.fillStyle="#4a1e14"; c.fillRect(40,300,1000,1300);
  papier(70,320,940,1260,o.seed||3);
  lignes.forEach(([txt,a,b,st,x,y])=>{ const p=clamp((t-a)/(b-a)); const taille= st==="titre"?70:(st==="date"?66:60); const coul= st==="rouge"?"#7a1010":"#1e1a2a";
    ecriture(txt, x??120, y, p, taille, coul, st==="titre"?"bold italic":"italic"); });
  if(o.souligne){ const [x,y,w,p]=o.souligne; c.strokeStyle="#9a1010"; c.lineWidth=6; c.lineCap="round"; c.beginPath(); c.moveTo(x,y); c.lineTo(x+w*clamp(p),y+Math.sin(p*6)*3); c.stroke(); }
  if(o.cercle){ const [x,y,rx,ry,p]=o.cercle; c.strokeStyle="#9a1010"; c.lineWidth=6; c.beginPath(); c.ellipse(x,y,rx,ry,-.05,-PI/2,-PI/2+PI*2.1*clamp(p)); c.stroke(); }
  c.restore();
  if(o.bougie){ const [bx,by]=o.bougie; c.fillStyle="#e8dcc0"; c.fillRect(bx-24,by-200,48,200); const fl=1+.08*Math.sin(t*17)+.05*Math.sin(t*7);
    c.fillStyle="#fff6c0"; c.beginPath(); c.ellipse(bx,by-228,10*fl,26*fl,0,0,PI*2); c.fill(); glow(bx,by-230,420*fl,"rgba(255,170,70,.55)",1); }
}

// ---- porte en bois vue de près, avec prénoms à la craie ----
function porteCraie(t, o={}){
  c.fillStyle=o.teinte||"#3a4a44"; c.fillRect(0,0,W,H);
  for(let i=0;i<6;i++){ c.fillStyle=i%2?"rgba(0,0,0,.12)":"rgba(255,255,255,.04)"; c.fillRect(i*180,0,176,H); c.strokeStyle="rgba(0,0,0,.25)"; c.lineWidth=2;
    for(let k=0;k<7;k++){ c.beginPath(); c.moveTo(i*180+12+k*24,0); c.bezierCurveTo(i*180+30+k*24,H*.3,i*180+4+k*24,H*.7,i*180+20+k*24,H); c.stroke(); } }
  c.fillStyle="#1c1c20"; [380,1500].forEach(y=>{ c.fillRect(-10,y,W*.75,40); for(let k=0;k<5;k++){ c.fillStyle="#34343a"; c.beginPath(); c.arc(60+k*170,y+20,10,0,PI*2); c.fill(); c.fillStyle="#1c1c20"; } });
  (o.noms||[]).forEach(([txt,x,y,rot,a,barre])=>craie(txt,x,y,rot,clamp(a),barre));
  c.save(); c.globalCompositeOperation="multiply"; c.fillStyle=radial(540,900,200,1200,[[0,"rgba(255,255,255,1)"],[1,"rgba(60,60,80,1)"]]); c.fillRect(0,0,W,H); c.restore();
}
function craie(txt,x,y,rot,p,barre,taille=150){
  if(p<=0) return; c.save(); c.translate(x,y); c.rotate(rot); c.font=`bold ${taille}px "Comic Sans MS", Georgia, sans-serif`; const w=c.measureText(txt).width;
  c.beginPath(); c.rect(-10,-taille,(w+20)*clamp(p),taille*1.5); c.clip();
  const r=rng(txt.length*7); for(let k=0;k<5;k++){ c.globalAlpha=.25; c.fillStyle="#f4f2ea"; c.fillText(txt,(r()-.5)*5,(r()-.5)*5); }
  c.globalAlpha=1; c.globalCompositeOperation="destination-out"; for(let i=0;i<900;i++){ c.fillStyle=`rgba(0,0,0,${r()*.7})`; c.fillRect(r()*w,-taille+r()*taille*1.2,2+r()*4,1+r()*3); }
  c.restore();
  if(barre!==undefined&&barre>0){ c.save(); c.translate(x,y); c.rotate(rot); c.strokeStyle="rgba(244,242,234,.8)"; c.lineWidth=12; c.lineCap="round"; c.font=`bold ${taille}px "Comic Sans MS", Georgia, sans-serif`; const w2=c.measureText(txt).width;
    c.beginPath(); c.moveTo(-20,-taille*.3); c.lineTo(-20+(w2+40)*clamp(barre),-taille*.38); c.stroke(); c.restore(); }
}

// ---- façade de la maison du grand-père ----
function maisonPapi(t, o={}){
  const nuit=o.nuit??.35;
  ciel(t,nuit,[860,380],1300);
  c.fillStyle=col(mix([74,58,58],[30,30,44],nuit)); c.fillRect(80,600,920,900); c.fillStyle=col(mix([42,26,26],[14,14,22],nuit)); c.beginPath(); c.moveTo(40,620); c.lineTo(540,300); c.lineTo(1040,620); c.fill();
  const r=rng(17); for(let i=0;i<120;i++){ c.fillStyle=`rgba(${70+r()*40},${55+r()*30},${55+r()*30},${.6*(1-nuit*.7)})`; c.fillRect(80+r()*900,600+r()*880,40+r()*50,22+r()*14); }
  const lum=o.fenetres??1;
  c.fillStyle=lum>0?`rgba(255,179,92,${lum})`:"#141018"; c.fillRect(160,760,200,240); c.fillRect(720,760,200,240); if(lum>0){ glow(260,880,260,"rgba(255,160,70,.6)",.8*lum); glow(820,880,260,"rgba(255,160,70,.6)",.8*lum); }
  c.strokeStyle="#2a1a12"; c.lineWidth=12; [160,720].forEach(x=>{ c.strokeRect(x,760,200,240); c.beginPath(); c.moveTo(x+100,760); c.lineTo(x+100,1000); c.moveTo(x,880); c.lineTo(x+200,880); c.stroke(); });
  // porte
  const ouv=o.ouverture??0;
  if(ouv>0){ c.fillStyle="#ffb35c"; c.fillRect(440,1080,200,420); glow(540,1300,500*(.5+ouv),"rgba(255,160,70,.75)",ouv); }
  c.fillStyle="#3a2214"; const pw=200*(1-ouv); c.fillRect(440,1080,Math.max(pw,0),420);
  if(ouv>0){ c.beginPath(); c.moveTo(440,1080); c.lineTo(440-60*ouv,1060); c.lineTo(440-60*ouv,1520); c.lineTo(440,1500); c.fill(); }
  else { c.strokeStyle="rgba(0,0,0,.35)"; c.lineWidth=4; for(let k=1;k<5;k++){ c.beginPath(); c.moveTo(440+k*40,1080); c.lineTo(440+k*40,1500); c.stroke(); } c.fillStyle="#a89878"; c.beginPath(); c.arc(610,1300,9,0,PI*2); c.fill(); }
  if(o.craie) craie("NOAH",462,1220,-.06,o.craie,undefined,52);
  c.fillStyle="#1e1612"; c.fillRect(0,1500,W,H-1500); c.fillStyle="#2a201a"; c.fillRect(380,1500,320,40);
  if(ouv>0){ c.save(); c.globalCompositeOperation="lighter"; c.globalAlpha=.35*ouv; c.fillStyle=linear(0,1500,0,H,[[0,"rgba(255,170,80,1)"],[1,"rgba(255,170,80,0)"]]); c.beginPath(); c.moveTo(440,1500); c.lineTo(640,1500); c.lineTo(900,H); c.lineTo(180,H); c.fill(); c.restore(); }
}

// ---- chambre vide du grand-père (nuit) ----
function chambreVide(t){
  c.fillStyle=linear(0,0,0,H,[[0,"#141a26"],[1,"#0a0c12"]]); c.fillRect(0,0,W,H);
  c.fillStyle="#26364e"; c.fillRect(640,300,300,420); c.strokeStyle="#0a0a10"; c.lineWidth=14; c.strokeRect(640,300,300,420); c.beginPath(); c.moveTo(790,300); c.lineTo(790,720); c.stroke();
  c.fillStyle="#dfe6ff"; c.beginPath(); c.arc(860,380,26,0,PI*2); c.fill();
  rayons(790,520,2.2,140,1400,.12,"170,190,240");
  c.fillStyle="#2a1c14"; c.beginPath(); c.roundRect(80,900,700,360,30); c.fill();
  c.fillStyle="#9aa4b8"; c.beginPath(); c.moveTo(60,1180); c.bezierCurveTo(300,1100,600,1160,820,1120); c.lineTo(860,1500); c.lineTo(40,1500); c.fill();
  c.fillStyle="#7a849a"; c.beginPath(); c.moveTo(500,1150); c.bezierCurveTo(620,1240,760,1200,860,1320); c.lineTo(900,1560); c.bezierCurveTo(760,1500,640,1560,520,1500); c.fill(); // drap rejeté
  c.fillStyle="#c8ccd8"; c.beginPath(); c.ellipse(260,1110,150,52,0,0,PI*2); c.fill(); c.fillStyle="rgba(40,50,70,.35)"; c.beginPath(); c.ellipse(270,1112,70,22,0,0,PI*2); c.fill(); // creux dans l'oreiller
  c.fillStyle="#1a120c"; c.fillRect(0,1500,W,H-1500);
  c.fillStyle="#2a1c14"; c.fillRect(840,1180,180,320); c.fillStyle="#d8d0c0"; c.fillRect(905,1110,24,70); c.strokeStyle="rgba(200,200,220,.4)"; c.lineWidth=3; c.beginPath(); for(let i=0;i<14;i++){ c.lineTo(917+Math.sin(t*2+i*.6)*8,1100-i*12); } c.stroke();
  // lunettes posées
  c.strokeStyle="#6a5236"; c.lineWidth=5; c.beginPath(); c.ellipse(900,1172,22,14,0,0,PI*2); c.moveTo(966,1172); c.ellipse(944,1172,22,14,0,0,PI*2); c.stroke();
}

// ---- escalier qui monte dans le noir ----
function escalier(t, o={}){
  const lum=o.lum??0;
  c.fillStyle=col(mix([10,10,16],[120,110,120],lum*.5)); c.fillRect(0,0,W,H);
  for(let i=0;i<14;i++){ const k=i/14, y=H-i*110, w=lerp(900,380,k), x=540-w/2+lerp(0,90,k);
    c.fillStyle=col(mix(mix([70,44,28],[16,12,10],k),[180,140,110],lum*.25*(1-k))); c.fillRect(x,y-110,w,40);
    c.fillStyle=col(mix(mix([46,28,16],[10,8,6],k),[120,90,70],lum*.2*(1-k))); c.fillRect(x,y-70,w,70); }
  // rampe
  c.strokeStyle=col(mix([40,24,14],[150,110,80],lum*.4)); c.lineWidth=18; c.beginPath(); c.moveTo(80,H-40); c.lineTo(500,300); c.stroke();
  c.lineWidth=8; for(let i=0;i<12;i++){ const x=lerp(100,480,i/12), y=lerp(H-60,330,i/12); c.beginPath(); c.moveTo(x,y); c.lineTo(x+20,y+150); c.stroke(); }
  c.save(); c.fillStyle=radial(600,300,0,700,[[0,"rgba(0,0,0,0)"],[1,`rgba(0,0,0,${.85-.5*lum})`]]); c.fillRect(0,0,W,H); c.restore();
}

// ---- photo ancienne ----
function photoSepia(t, dessin){
  c.fillStyle="#1a120c"; c.fillRect(0,0,W,H);
  c.save(); c.translate(540,940); c.rotate(-.05);
  c.fillStyle="rgba(0,0,0,.6)"; c.fillRect(-370,-500,760,1010);
  c.fillStyle="#efe6d2"; c.fillRect(-390,-520,760,1010);
  c.save(); c.beginPath(); c.rect(-350,-480,680,820); c.clip(); c.translate(-10,-70); dessin(); c.restore();
  c.save(); c.globalCompositeOperation="color"; c.fillStyle="#8a6a40"; c.fillRect(-350,-480,680,820); c.restore();
  c.save(); c.globalCompositeOperation="multiply"; c.fillStyle=radial(0,-70,100,560,[[0,"rgba(255,240,210,1)"],[1,"rgba(90,60,30,1)"]]); c.fillRect(-350,-480,680,820); c.restore();
  c.fillStyle="#3a2a1a"; c.font="italic 40px Georgia"; c.fillText("Lise — 1976",-330,440);
  c.restore();
}
function lise(x,y,s,o={}){ // petite fille avec deux tresses
  c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle="#8a3a3a"; c.beginPath(); c.moveTo(-60,140); c.bezierCurveTo(-180,170,-240,240,-260,500); c.lineTo(260,500); c.bezierCurveTo(240,240,180,170,60,140); c.fill();
  c.fillStyle="#efe6dc"; c.beginPath(); c.moveTo(-70,140); c.lineTo(0,220); c.lineTo(70,140); c.lineTo(40,180); c.lineTo(0,200); c.lineTo(-40,180); c.fill();
  [-1,1].forEach(si=>{ c.fillStyle=col(LISE.cheveux); for(let k=0;k<6;k++){ c.beginPath(); c.ellipse(si*112,-10+k*42,26-k*1.5,30,si*.2,0,PI*2); c.fill(); c.strokeStyle="rgba(0,0,0,.25)"; c.lineWidth=3; c.stroke(); }
    c.fillStyle="#c03a3a"; c.beginPath(); c.ellipse(si*112,250,20,12,0,0,PI*2); c.fill(); });
  c.scale(.92,.92); tete(LISE,{expr:o.expr||"neutre",regard:[0,0],chaud:.4,froid:.2});
  c.restore();
}

// ---- éclats de givre / fissures ----
function fissures(cx,cy,p,seed=9,R0=520){
  const r=rng(seed); c.save(); c.lineCap="round";
  for(let b=0;b<14;b++){ let a=r()*PI*2, x=cx+(r()-.5)*80, y=cy+(r()-.5)*120; const L=R0*(.5+r()*.6)*clamp(p*1.2-b*.03);
    c.strokeStyle="rgba(210,235,255,.95)"; c.shadowColor="rgba(150,210,255,1)"; c.shadowBlur=18; c.lineWidth=5; c.beginPath(); c.moveTo(x,y);
    let d=0; while(d<L){ const st=20+r()*30; a+=(r()-.5)*.9; x+=Math.cos(a)*st; y+=Math.sin(a)*st; d+=st; c.lineTo(x,y);
      if(r()<.18){ c.stroke(); c.lineWidth*=.75; c.beginPath(); c.moveTo(x,y); } } c.stroke(); }
  c.restore();
}
function givre(alpha=.5, seed=5){ const r=rng(seed); c.save(); c.globalAlpha=alpha; for(let i=0;i<700;i++){ c.fillStyle=`rgba(230,245,255,${r()*.6})`; const x=r()*W, y=r()*H, s=1+r()*3; c.fillRect(x,y,s,s); } c.restore(); }

// ---- voyageur de 1726 (silhouette en cape) ----
function voyageur(x,y,s,t,frappe,affaisse=0){
  c.save(); c.translate(x,y); c.scale(s,s); c.rotate(affaisse*.5);
  c.fillStyle="#0c0c12";
  c.beginPath(); c.moveTo(-80,-560); c.quadraticCurveTo(-140,-200,-120,0); c.lineTo(120,0); c.quadraticCurveTo(140,-200,80,-560); c.fill();
  c.beginPath(); c.arc(0,-620,62,0,PI*2); c.fill(); c.beginPath(); c.ellipse(0,-660,120,22,0,0,PI*2); c.fill(); c.beginPath(); c.moveTo(-60,-660); c.lineTo(-50,-740); c.lineTo(50,-740); c.lineTo(60,-660); c.fill();
  const a = frappe ? -1.9 + Math.max(0,Math.sin(t*9))*.35 : -.3;
  c.save(); c.translate(-60,-500); c.rotate(a); c.fillRect(-18,0,36,280); c.beginPath(); c.arc(0,290,26,0,PI*2); c.fill(); c.restore();
  c.strokeStyle="rgba(230,240,255,.5)"; c.lineWidth=6; c.beginPath(); c.moveTo(-80,-560); c.quadraticCurveTo(-140,-200,-120,0); c.stroke(); // neige sur la cape
  c.restore();
}
