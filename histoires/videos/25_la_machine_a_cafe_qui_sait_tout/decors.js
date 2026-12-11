"use strict";
// Décors génériques plein écran (1080x1920). Signature : decor(t, o)
const D = {};
function fondDegrade(a,b,y0=0,y1=H){ c.fillStyle=linear(0,y0,0,y1,[[0,a],[1,b]]); c.fillRect(0,0,W,H); }
function sol(y,a,b){ c.fillStyle=linear(0,y,0,H,[[0,a],[1,b]]); c.fillRect(0,y,W,H-y); }
function rr(x,y,w,h,r,f){ c.fillStyle=f; c.beginPath(); c.roundRect(x,y,w,h,r); c.fill(); }
function lumiereDouce(x,y,r,cc,a){ c.save(); c.globalCompositeOperation="lighter"; c.globalAlpha=a; c.fillStyle=radial(x,y,0,r,[[0,cc],[1,"rgba(0,0,0,0)"]]); c.fillRect(0,0,W,H); c.restore(); }
function etoiles(t,a=1,seed=3){ const r=rng(seed); for(let i=0;i<220;i++){ const x=r()*W, y=r()*H, s=r()*2+.4, p=r()*6; c.fillStyle=`rgba(255,255,255,${a*(.4+.6*Math.abs(Math.sin(t*.8+p)))})`; c.fillRect(x,y,s,s); } }
function nuages(t,y,a,seed=2,teinte="255,255,255"){ const r=rng(seed); for(let i=0;i<9;i++){ const x=((r()*1400+t*(8+r()*10))%1600)-260, yy=y+r()*220, s=120+r()*160; c.fillStyle=`rgba(${teinte},${a*(.4+.4*r())})`; ell(x,yy,s*1.6,s*.45); c.fill(); ell(x+s*.5,yy-s*.2,s,s*.5); c.fill(); } }

// ---------- intérieurs ----------
D.bus = (t,o)=>{ const nuit=o.nuit??1;
  fondDegrade("#1a1e28","#0c0e14");
  // fenêtres latérales gauche/droite en perspective avec lumières qui défilent
  [-1,1].forEach(s=>{ const xo=s<0?0:W; c.save(); c.beginPath(); c.moveTo(xo,380); c.lineTo(540+s*170,820); c.lineTo(540+s*170,1000); c.lineTo(xo,1180); c.closePath(); c.clip();
    c.fillStyle=nuit?"#0a1020":"#9ab8d0"; c.fillRect(0,0,W,H);
    if(nuit) for(let i=0;i<8;i++){ const ph=((t*.9+i*.37)%1.4); const x=xo+s*(-100+ph*900); glow(x,700+((i*97)%300),90,i%3?"rgba(255,190,110,.9)":"rgba(140,200,255,.8)",.8); }
    else for(let i=0;i<5;i++){ const ph=((t*.5+i*.3)%1.5); c.fillStyle="#4a6a4a"; ell(xo+s*(-100+ph*900),900,120,160); c.fill(); }
    c.restore(); c.strokeStyle="#2a2e38"; c.lineWidth=16; [0,1,2].forEach(k=>{ const x=xo+s*(k*170); c.beginPath(); c.moveTo(x,380+k*120); c.lineTo(x,1180-k*50); c.stroke(); }); });
  // fond du bus : pare-brise
  c.fillStyle=nuit?"#081018":"#b8d0e0"; c.fillRect(370,820,340,180); if(nuit){ glow(540,960,160,"rgba(255,220,160,.6)",.6); }
  c.strokeStyle="#20242c"; c.lineWidth=10; c.strokeRect(370,820,340,180);
  // plafond + néons
  c.fillStyle="#2a2e38"; c.beginPath(); c.moveTo(0,0); c.lineTo(W,0); c.lineTo(710,820); c.lineTo(370,820); c.fill();
  for(let k=0;k<5;k++){ const u=k/5, y=60+u*700, w=300*(1-u)+30; const fl=o.vacille&&Math.sin(t*37+k)>.7?.2:1; c.fillStyle=`rgba(220,240,255,${.85*fl})`; c.fillRect(540-w/2,y,w,14*(1-u)+4); }
  lumiereDouce(540,300,900,"rgba(190,220,255,1)",.12*(o.vacille?(Math.sin(t*37)>.7?.3:1):1));
  // sol + allée
  c.fillStyle="#1a1c22"; c.beginPath(); c.moveTo(0,1180); c.lineTo(370,1000); c.lineTo(710,1000); c.lineTo(W,1180); c.lineTo(W,H); c.lineTo(0,H); c.fill();
  c.fillStyle="#2a2c34"; c.beginPath(); c.moveTo(380,H); c.lineTo(510,1000); c.lineTo(570,1000); c.lineTo(700,H); c.fill();
  // sièges
  for(let k=5;k>=0;k--){ const u=k/6, sc=1-u*.8; [-1,1].forEach(s=>{ const x=540+s*(150+330*sc), y=1000+500*sc;
    c.fillStyle=o.siege||"#2a4a7a"; c.beginPath(); c.roundRect(x-130*sc,y-360*sc,260*sc,300*sc,30*sc); c.fill(); c.fillStyle="rgba(0,0,0,.25)"; c.fillRect(x-130*sc,y-110*sc,260*sc,50*sc);
    c.strokeStyle="rgba(255,255,255,.08)"; c.lineWidth=3; for(let j=0;j<4;j++){ c.beginPath(); c.moveTo(x-110*sc,y-(330-j*60)*sc); c.lineTo(x+110*sc,y-(330-j*60)*sc); c.stroke(); } }); }
  // barres
  c.strokeStyle="#c8a040"; c.lineWidth=12; [[300,0,330,1700],[780,0,750,1700]].forEach(([a,b,cc,d])=>{ c.beginPath(); c.moveTo(a,b); c.lineTo(cc,d); c.stroke(); });
  if(o.compteur!=null) ecranLED(String(o.compteur),540,230,320,110,o.compteurRouge?"#ff3b2f":"#ffb020");
};
D.ascenseur = (t,o)=>{
  fondDegrade("#7a7e86","#3a3c42");
  c.save(); c.globalAlpha=.25; for(let x=0;x<W;x+=6){ c.fillStyle=x%12?"#fff":"#000"; c.fillRect(x,0,3,H); } c.restore();
  // miroir du fond
  c.fillStyle=linear(0,300,0,1500,[[0,"#4a5058"],[1,"#2a2e34"]]); c.fillRect(160,280,760,1240);
  if(o.reflet){ c.save(); c.beginPath(); c.rect(160,280,760,1240); c.clip(); o.reflet(t); c.fillStyle="rgba(120,160,200,.12)"; c.fillRect(160,280,760,1240); c.restore(); }
  c.strokeStyle="#c8ccd4"; c.lineWidth=16; c.strokeRect(160,280,760,1240);
  c.save(); c.globalAlpha=.12; c.fillStyle="#fff"; c.beginPath(); c.moveTo(200,280); c.lineTo(420,280); c.lineTo(200,900); c.fill(); c.restore();
  // panneau et afficheur
  rr(940,700,110,360,10,"#2a2c30"); for(let i=0;i<8;i++){ c.fillStyle=i===(o.bouton??-1)?"#ffb020":"#c8ccd4"; ell(995,740+i*40,13,13); c.fill(); }
  ecranLED(o.etage!=null?String(o.etage):"6",540,170,220,100,"#ff3b2f");
  lumiereDouce(540,0,1100,"rgba(255,245,220,1)",.2);
  sol(1520,"#3a3a3e","#1a1a1e");
};
D.chambreEnfant = (t,o)=>{ const nuit=o.nuit??1;
  fondDegrade(nuit?"#1a2038":"#8a9ab8",nuit?"#0e1220":"#5a6a88");
  c.save(); c.globalAlpha=.12; for(let i=0;i<40;i++){ const r=rng(i+9); c.fillStyle="#fff"; const x=r()*W, y=r()*1200; c.beginPath(); for(let k=0;k<5;k++){ const a=k*PI*.8; c.lineTo(x+Math.cos(a)*14,y+Math.sin(a)*14); } c.fill(); } c.restore();
  // fenêtre avec lune
  c.fillStyle=nuit?"#0a1430":"#cfe2f4"; c.fillRect(120,300,320,420); if(nuit){ c.fillStyle="#e8e4d0"; ell(330,400,40,40); c.fill(); glow(330,400,140,"rgba(200,210,255,.5)",.6); }
  c.strokeStyle="#e0d8c8"; c.lineWidth=14; c.strokeRect(120,300,320,420); c.beginPath(); c.moveTo(280,300); c.lineTo(280,720); c.moveTo(120,510); c.lineTo(440,510); c.stroke();
  // placard
  const ouv=o.placard||0; rr(640,260,360,1000,8,"#4a3a5a"); c.fillStyle="#0a0610"; c.fillRect(650,270,340*ouv,980);
  if(ouv>0&&o.yeuxPlacard){ glow(720,700,30,"rgba(255,60,40,.9)",ouv); glow(800,700,30,"rgba(255,60,40,.9)",ouv); }
  c.save(); c.translate(650+340*ouv,270); c.scale(1-ouv*.85,1); rr(0,0,340,980,6,"#5a4a6c"); c.strokeStyle="rgba(0,0,0,.3)"; c.lineWidth=6; c.strokeRect(30,40,280,420); c.strokeRect(30,520,280,420); c.fillStyle="#d8c070"; ell(300,500,12,12); c.fill(); c.restore();
  sol(1260,nuit?"#2a2234":"#8a6a4a",nuit?"#120e18":"#5a4430");
  // lit
  rr(60,1180,620,120,20,"#6a4a3a"); c.fillStyle=o.drap||"#3a6aa8"; c.beginPath(); c.moveTo(40,1250); c.bezierCurveTo(200,1200,500,1230,720,1230); c.lineTo(740,1480); c.lineTo(40,1480); c.fill();
  c.fillStyle="#e8e4dc"; ell(170,1215,120,50); c.fill(); rr(40,1470,700,40,10,"#4a3428");
  c.fillStyle="#050308"; c.fillRect(60,1510,660,300); // dessous du lit
  if(o.mainSousLit){ c.fillStyle="#7a8088"; const k=o.mainSousLit; ell(360,1540,40*k,26*k); c.fill(); for(let i=0;i<4;i++){ ell(340+i*16,1520,7*k,20*k); c.fill(); } }
  // veilleuse
  if(nuit){ c.fillStyle="#f0d080"; ell(860,1400,30,30); c.fill(); glow(860,1400,260,"rgba(255,200,120,.7)",.5); }
  lumiereDouce(330,400,1000,"rgba(150,170,255,1)",nuit?.1:.25);
};
D.couloir = (t,o)=>{ // couloir en perspective : style 'hotel' | 'vieux' | 'immeuble' | 'ecole'
  const st=o.style||"hotel", mur=st==="vieux"?"#5a4a3a":st==="immeuble"?"#6a6e74":st==="ecole"?"#c8b890":"#6a2a2a", sol_=st==="hotel"?"#3a1414":st==="vieux"?"#3a2a1a":"#4a4a4e";
  const vx=540, vy=880;
  c.fillStyle=col(fonce(hexA(mur),.6)); c.fillRect(0,0,W,H);
  c.fillStyle=mur; [-1,1].forEach(s=>{ c.beginPath(); c.moveTo(s<0?0:W,0); c.lineTo(vx+s*110,vy-170); c.lineTo(vx+s*110,vy+170); c.lineTo(s<0?0:W,H); c.fill(); });
  c.fillStyle=col(fonce(hexA(mur),.45)); c.fillRect(vx-110,vy-170,220,340);
  c.fillStyle=sol_; c.beginPath(); c.moveTo(0,H); c.lineTo(vx-110,vy+170); c.lineTo(vx+110,vy+170); c.lineTo(W,H); c.fill();
  if(st==="hotel"){ c.fillStyle="#8a6a20"; c.beginPath(); c.moveTo(300,H); c.lineTo(vx-40,vy+170); c.lineTo(vx+40,vy+170); c.lineTo(780,H); c.fill(); }
  c.fillStyle="#2a2a2e"; c.beginPath(); c.moveTo(0,0); c.lineTo(vx-110,vy-170); c.lineTo(vx+110,vy-170); c.lineTo(W,0); c.fill();
  // portes
  for(let k=0;k<5;k++){ const u1=k/5, u2=(k+.45)/5; [-1,1].forEach(s=>{ const p=(u)=>{ const z=1-Math.pow(u,.6)*.0; const xx=(s<0?0:W)+(vx+s*110-(s<0?0:W))*u; return xx; };
    const x1=p(u1*.92), x2=p(u2*.92), hT=(u)=>(0+(vy-170)*u*.92), hB=(u)=>(H-(H-vy-170)*u*.92);
    const yt1=hT(u1)+ (hB(u1)-hT(u1))*.18, yb1=hB(u1)-(hB(u1)-hT(u1))*.02, yt2=hT(u2)+(hB(u2)-hT(u2))*.18, yb2=hB(u2)-(hB(u2)-hT(u2))*.02;
    c.fillStyle=st==="hotel"?"#3a2014":"#4a3a2a"; c.beginPath(); c.moveTo(x1,yt1); c.lineTo(x2,yt2); c.lineTo(x2,yb2); c.lineTo(x1,yb1); c.fill();
    if(o.numeros){ c.fillStyle="#e8c060"; c.font=`700 ${40*(1-u1)+10}px Georgia`; c.textAlign="center"; c.fillText(o.numeros[k*2+(s>0?1:0)]||"",(x1+x2)/2,yt1+(yb1-yt1)*.12); } }); }
  // lumières
  for(let k=0;k<6;k++){ const u=k/6*.95, y=(vy-170)*u, w=(1-u)*160+10; const vac=o.bougies?(.8+.2*Math.sin(t*9+k)):1; glow(vx,y+20*(1-u),w*1.8,o.bougies?"rgba(255,170,80,.8)":"rgba(255,230,180,.7)",.5*vac); }
  lumiereDouce(vx,vy,700,"rgba(255,200,140,1)",.12);
};
D.salonG = (t,o)=>{ salon(t,o); };
D.cuisineG = (t,o)=>{ cuisine(t,o); table(1350); };
D.chambreG = (t,o)=>{ chambre(t,o); };
D.bureau = (t,o)=>{ const nuit=o.nuit??0;
  fondDegrade(nuit?"#1a2030":"#d8dee6",nuit?"#0e1018":"#a8b0bc");
  // baies vitrées avec ville
  c.fillStyle=nuit?"#0a1020":"#b8d4ec"; c.fillRect(0,200,W,700);
  const r=rng(5); for(let i=0;i<14;i++){ const x=i*80+r()*30, h=200+r()*380; c.fillStyle=nuit?"#141a2a":"#8aa0b8"; c.fillRect(x,900-h,70,h); if(nuit) for(let j=0;j<12;j++){ if(r()>.5){ c.fillStyle="rgba(255,210,120,.8)"; c.fillRect(x+8+(j%3)*20,900-h+20+Math.floor(j/3)*40,10,16);} } }
  c.strokeStyle="#5a6068"; c.lineWidth=14; for(let x=0;x<=W;x+=270){ c.beginPath(); c.moveTo(x,200); c.lineTo(x,900); c.stroke(); } c.fillStyle="#5a6068"; c.fillRect(0,890,W,20);
  sol(910,nuit?"#2a2e3a":"#8a8e98",nuit?"#141620":"#5a5e68");
  // bureaux + écrans
  [[200,1150,.8],[880,1150,.8],[540,1500,1.1]].forEach(([x,y,s])=>{ c.save(); c.translate(x,y); c.scale(s,s);
    rr(-260,0,520,30,6,"#e8e4dc"); c.fillStyle="#4a4e58"; c.fillRect(-240,30,20,260); c.fillRect(220,30,20,260);
    rr(-120,-200,240,170,10,"#1a1c22"); c.fillStyle=nuit?"#3a6aa8":"#5a9ad0"; c.fillRect(-108,-188,216,140); c.fillStyle="#2a2c32"; c.fillRect(-14,-30,28,30); c.restore(); });
  if(o.machine){ machineCafe(900,1380,1,t,o); }
  lumiereDouce(540,0,1300,"rgba(255,255,255,1)",nuit?.04:.12);
};
function machineCafe(x,y,s,t,o={}){ c.save(); c.translate(x,y); c.scale(s,s);
  rr(-120,-520,240,520,20,"#2a2c32"); rr(-100,-500,200,150,12,"#0a1420");
  c.fillStyle=o.ecranMachine||"#5ae0ff"; c.font="700 34px Courier New"; c.textAlign="center"; c.fillText(o.texteMachine||"☕ BONJOUR",0,-415);
  c.fillStyle=`rgba(90,224,255,${.5+.5*Math.sin(t*3)})`; ell(0,-380,40,6); c.fill();
  rr(-60,-300,120,140,10,"#141418"); c.fillStyle="#f2efe8"; c.beginPath(); c.moveTo(-30,-200); c.lineTo(30,-200); c.lineTo(24,-160); c.lineTo(-24,-160); c.fill();
  for(let i=0;i<3;i++){ c.strokeStyle=`rgba(255,255,255,${.3})`; c.lineWidth=4; c.beginPath(); c.moveTo(-10+i*10,-210); c.quadraticCurveTo(-20+i*10+Math.sin(t*3+i)*10,-250,-6+i*10,-280); c.stroke(); }
  c.restore(); }
D.bibliotheque = (t,o)=>{
  fondDegrade("#2a1a10","#120a06");
  const vx=540, vy=820;
  for(let k=0;k<7;k++){ const u=k/7; [-1,1].forEach(s=>{ const x0=(s<0?0:W)+s*-1*(u*420), x1=(s<0?0:W)+s*-1*((u+1/7)*420), yT=u*600, yB=H-u*700;
    c.fillStyle="#4a2a16"; c.beginPath(); c.moveTo(x0,yT); c.lineTo(x1,yT+86); c.lineTo(x1,yB-100); c.lineTo(x0,yB); c.fill();
    const r=rng(k*7+(s>0?3:0)); for(let j=0;j<8;j++){ const yy=yT+(yB-yT)*(j/8); for(let b=0;b<6;b++){ const xa=x0+(x1-x0)*b/6, xb=x0+(x1-x0)*(b+.8)/6; c.fillStyle=`hsl(${r()*40},${30+r()*40}%,${18+r()*22}%)`; c.fillRect(Math.min(xa,xb),yy+8+(x1-x0)*0,Math.abs(xb-xa),(yB-yT)/8-14); } } }); }
  c.fillStyle="#1a0e08"; c.fillRect(vx-120,vy-200,240,400);
  if(o.allee){ glow(vx,vy,300,"rgba(255,220,140,.9)",.8); }
  sol(1500,"#3a2414","#1a0e06");
  for(let k=0;k<4;k++) glow(540,200+k*300,260,"rgba(255,190,110,.6)",.35);
  lumiereDouce(540,700,900,"rgba(255,190,120,1)",.15);
};
D.boutique = (t,o)=>{ const ty=o.type||"brocante";
  fondDegrade("#4a3424","#1e140c");
  // étagères du fond
  for(let j=0;j<4;j++){ c.fillStyle="#2a1a0e"; c.fillRect(60,300+j*240,960,18); const r=rng(j+11);
    for(let i=0;i<9;i++){ const x=100+i*104;
      if(ty==="horloger"){ c.fillStyle="#d8c8a0"; ell(x,250+j*240,38,38); c.fill(); c.strokeStyle="#3a2a1a"; c.lineWidth=4; c.stroke(); c.beginPath(); c.moveTo(x,250+j*240); c.lineTo(x+Math.cos(t*(1+i*.3)+i)*26,250+j*240+Math.sin(t*(1+i*.3)+i)*26); c.stroke(); }
      else if(ty==="tatoueur"){ c.fillStyle=`hsl(${r()*360},50%,45%)`; c.fillRect(x-36,190+j*240,72,100); c.strokeStyle="#111"; c.lineWidth=3; c.strokeRect(x-36,190+j*240,72,100); }
      else if(ty==="bocaux"){ c.fillStyle="rgba(200,230,255,.25)"; c.beginPath(); c.roundRect(x-34,200+j*240,68,96,12); c.fill(); glow(x,250+j*240,40,`rgba(255,${200+r()*55},${120+r()*80},.9)`,.6+.4*Math.sin(t*3+i)); }
      else { c.fillStyle=`hsl(${r()*50},${20+r()*30}%,${30+r()*30}%)`; const h=40+r()*80; c.fillRect(x-30,300+j*240-h,60,h); } } }
  // comptoir
  c.fillStyle=linear(0,1300,0,1600,[[0,"#7a5232"],[1,"#3a2414"]]); c.fillRect(0,1300,W,300); c.fillStyle="#9a6a42"; c.fillRect(0,1290,W,24);
  sol(1600,"#2a1a10","#120a06");
  glow(540,200,500,"rgba(255,210,150,.7)",.4); lumiereDouce(540,600,900,"rgba(255,200,140,1)",.12);
};
D.bunker = (t,o)=>{
  fondDegrade("#4a4a48","#222220");
  c.save(); c.globalAlpha=.15; const r=rng(4); for(let i=0;i<300;i++){ c.fillStyle=r()>.5?"#000":"#fff"; c.fillRect(r()*W,r()*H,r()*6+1,r()*6+1); } c.restore();
  c.strokeStyle="rgba(0,0,0,.25)"; c.lineWidth=4; for(let y=200;y<1500;y+=220){ c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke(); }
  // porte blindée
  rr(340,400,400,900,30,"#5a5e60"); c.strokeStyle="#2a2e30"; c.lineWidth=14; c.beginPath(); c.roundRect(360,420,360,860,24); c.stroke();
  c.strokeStyle="#8a8e90"; c.lineWidth=18; c.beginPath(); c.arc(540,850,90,0,PI*2); c.stroke(); for(let k=0;k<4;k++){ c.beginPath(); const a=k*PI/2+(o.volant||0); c.moveTo(540,850); c.lineTo(540+Math.cos(a)*90,850+Math.sin(a)*90); c.stroke(); }
  if(o.griffes){ c.strokeStyle="rgba(20,10,10,.7)"; c.lineWidth=6; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(400+i*30,500); c.lineTo(420+i*30,800); c.stroke(); } }
  sol(1300,"#3a3a38","#1a1a18");
  if(o.compteur!=null) ecranLED(String(o.compteur),540,250,360,110,"#5aff7a");
  c.fillStyle="#f0e0a0"; ell(540,90,40,30); c.fill(); glow(540,90,600,"rgba(255,230,160,.8)",.45);
};
D.studio = (t,o)=>{
  fondDegrade("#1a0a2a","#06020c");
  for(let i=0;i<7;i++){ const x=i*180, a=Math.sin(t*.8+i)*.3; c.save(); c.globalCompositeOperation="lighter"; c.translate(x,0); c.rotate(a); c.fillStyle=linear(0,0,0,1400,[[0,`hsla(${(i*50+t*20)%360},80%,60%,.35)`],[1,"rgba(0,0,0,0)"]]); c.beginPath(); c.moveTo(-20,0); c.lineTo(20,0); c.lineTo(160,1400); c.lineTo(-160,1400); c.fill(); c.restore(); }
  // plateau
  c.fillStyle=linear(0,1100,0,1400,[[0,"#3a2a5a"],[1,"#140c24"]]); c.beginPath(); c.ellipse(540,1250,700,160,0,0,PI*2); c.fill();
  c.strokeStyle="#ff4ad0"; c.lineWidth=6; c.beginPath(); c.ellipse(540,1250,700,160,0,0,PI*2); c.stroke();
  for(let i=0;i<20;i++){ c.fillStyle=`hsl(${i*18},90%,60%)`; ell(80+i*48,1100+Math.sin(i)*10,8,8); c.fill(); }
  // public
  const r=rng(8); for(let j=0;j<3;j++) for(let i=0;i<14;i++){ c.fillStyle=`rgba(10,6,20,${.9})`; const x=i*80+(j%2)*40, y=1560+j*110; ell(x,y,34,40); c.fill(); c.fillRect(x-46,y+30,92,120); }
  if(o.ecran){ ecranLED(o.ecran,540,300,700,180,"#ffd040"); }
};
D.bunkerG = D.bunker;

// ---------- extérieurs urbains ----------
D.rueNuit = (t,o)=>{ ciel(t,1,[760,380],1000); rue(t,Object.assign({nuit:1,vy:1000,volets:()=>1,allume:.6,lampe:true},o)); couchesBrume(t,860,380,o.brume??.3,8); };
D.rueJour = (t,o)=>{ ciel(t,0,[540,700],1000); rue(t,Object.assign({nuit:0,vy:1000,volets:()=>0,allume:0,lampe:false},o)); };
D.ville = (t,o)=>{ const nuit=o.nuit??0, eau=o.inonde||0;
  fondDegrade(nuit?"#0a1024":(o.couchant?"#f08a5a":"#7ab0e0"),nuit?"#1a2038":(o.couchant?"#f6d0a0":"#cfe4f4"),0,1100);
  if(nuit) etoiles(t,.6); else nuages(t,180,.7);
  if(o.pluie) { c.fillStyle="rgba(40,50,70,.5)"; c.fillRect(0,0,W,H); }
  const r=rng(21); for(let pl=0;pl<3;pl++){ const base=1150+pl*80; for(let i=0;i<12;i++){ const x=-40+i*100+r()*40, w=80+r()*60, h=(260+r()*520)*(1-pl*.2);
    const cc=nuit?mix([20,26,44],[40,46,70],pl/2):mix([120,140,170],[70,80,100],pl/2); c.fillStyle=col(cc); c.fillRect(x,base-h,w,h+400);
    for(let yy=base-h+20; yy<base-10; yy+=46) for(let xx=x+10; xx<x+w-20; xx+=30){ const on=nuit?(r()>.55):false; c.fillStyle=on?"rgba(255,210,120,.85)":(nuit?"rgba(10,12,20,.6)":"rgba(200,220,240,.5)"); c.fillRect(xx,yy,16,24); } } }
  if(eau>0){ const y=1500-eau*500; c.fillStyle=linear(0,y,0,H,[[0,nuit?"rgba(30,40,60,.95)":"rgba(90,110,100,.95)"],[1,nuit?"rgba(10,14,24,1)":"rgba(50,60,50,1)"]]); c.fillRect(0,y,W,H-y);
    c.strokeStyle="rgba(255,255,255,.25)"; c.lineWidth=3; for(let i=0;i<14;i++){ const yy=y+20+i*30; c.beginPath(); for(let x=0;x<=W;x+=20) c.lineTo(x,yy+Math.sin(x*.02+t*2+i)*6); c.stroke(); } }
  else sol(1500,nuit?"#1a1c24":"#5a5e66",nuit?"#0a0a10":"#2a2c32");
  if(o.toit){ c.fillStyle="#3a3a40"; c.fillRect(0,1450,W,500); c.fillStyle="#5a5a60"; c.fillRect(0,1440,W,20); if(o.sos){ c.fillStyle="#f2efe8"; c.save(); c.translate(540,1680); c.scale(1,.45); c.font="900 300px Georgia"; c.textAlign="center"; c.fillText("SOS",0,100); c.restore(); } }
};
D.centreCommercial = (t,o)=>{
  fondDegrade("#d8d4cc","#8a8680");
  // verrière
  c.fillStyle=o.brouillard?"#c8ccd0":"#a8c8e8"; c.beginPath(); c.moveTo(0,0); c.lineTo(W,0); c.lineTo(W,200); c.lineTo(0,200); c.fill(); c.strokeStyle="#5a5e66"; c.lineWidth=8; for(let x=0;x<W;x+=120){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,200); c.stroke(); }
  // étages de boutiques
  [[260,"#f2efe8"],[760,"#ece8e0"]].forEach(([y,cc])=>{ c.fillStyle=cc; c.fillRect(0,y,W,380); for(let i=0;i<5;i++){ const x=30+i*210; const hue=(i*67+y)%360; c.fillStyle=`hsl(${hue},40%,${o.vide?25:55}%)`; c.fillRect(x,y+60,180,280); c.fillStyle=o.vide?"rgba(0,0,0,.5)":"rgba(255,255,255,.5)"; c.fillRect(x+12,y+120,156,200); c.fillStyle="#fff"; c.font="700 30px Georgia"; c.textAlign="center"; c.fillText(["MODE","SPORT","JOUETS","CAFÉ","SUPER"][i],x+90,y+100); }
    c.fillStyle="#9a9690"; c.fillRect(0,y+340,W,40); c.strokeStyle="#c8ccd4"; c.lineWidth=4; c.beginPath(); c.moveTo(0,y+330); c.lineTo(W,y+330); c.stroke(); });
  // escalator
  c.fillStyle="#6a6e76"; c.beginPath(); c.moveTo(200,1700); c.lineTo(700,1140); c.lineTo(780,1140); c.lineTo(300,1700); c.fill();
  c.strokeStyle="#2a2c30"; c.lineWidth=3; for(let i=0;i<20;i++){ const u=((i/20)+t*.05)%1; const x=200+u*500, y=1700-u*560; c.beginPath(); c.moveTo(x,y); c.lineTo(x+90,y); c.stroke(); }
  sol(1140,"#e8e4dc","#a8a49c");
  c.save(); c.globalAlpha=.15; for(let x=0;x<W;x+=120){ c.strokeStyle="#000"; c.beginPath(); c.moveTo(x,1140); c.lineTo(x*1.6-300,H); c.stroke(); } c.restore();
  if(o.vide){ c.fillStyle="rgba(10,14,24,.35)"; c.fillRect(0,0,W,H); }
  if(o.brouillard){ couchesBrume(t,0,400,.5,6); }
  lumiereDouce(540,100,1200,"rgba(255,255,240,1)",.12);
};
D.gare = (t,o)=>{ const nuit=o.nuit??0, soir=o.soir;
  fondDegrade(nuit?"#0a1020":soir?"#e0905a":"#a0c0e0",nuit?"#1a2030":soir?"#f4d0a0":"#e0ecf4",0,1000);
  // verrière métallique
  c.strokeStyle="#3a3e46"; c.lineWidth=12; for(let i=0;i<8;i++){ c.beginPath(); c.arc(540,1000,300+i*140,PI,0); c.stroke(); } for(let a=0;a<=10;a++){ const an=PI+a*PI/10; c.beginPath(); c.moveTo(540+Math.cos(an)*300,1000+Math.sin(an)*300); c.lineTo(540+Math.cos(an)*1300,1000+Math.sin(an)*1300); c.stroke(); }
  // horloge
  c.fillStyle="#f2efe8"; ell(540,420,90,90); c.fill(); c.strokeStyle="#1a1a1a"; c.lineWidth=8; c.stroke(); const hh=o.heure||[18,12]; c.lineWidth=8; c.beginPath(); c.moveTo(540,420); c.lineTo(540+Math.sin(hh[0]%12/12*PI*2)*50,420-Math.cos(hh[0]%12/12*PI*2)*50); c.stroke(); c.lineWidth=5; c.beginPath(); c.moveTo(540,420); c.lineTo(540+Math.sin(hh[1]/60*PI*2)*75,420-Math.cos(hh[1]/60*PI*2)*75); c.stroke();
  // quai + rails
  c.fillStyle="#6a6a6a"; c.beginPath(); c.moveTo(0,1100); c.lineTo(W,1100); c.lineTo(W,H); c.lineTo(0,H); c.fill();
  c.fillStyle="#e8d040"; c.beginPath(); c.moveTo(620,1100); c.lineTo(660,1100); c.lineTo(1080,1600); c.lineTo(1080,1680); c.fill();
  c.fillStyle="#2a2624"; c.beginPath(); c.moveTo(660,1100); c.lineTo(W,1100); c.lineTo(W,1600); c.fill();
  if(o.train){ const x=o.trainX??0; c.save(); c.translate(x,0); c.fillStyle="#c83a2a"; c.beginPath(); c.moveTo(700,700); c.lineTo(1300,600); c.lineTo(1300,1500); c.lineTo(700,1150); c.fill(); c.fillStyle="#1a2a3a"; for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(740+i*170,760-i*28); c.lineTo(860+i*170,740-i*28); c.lineTo(860+i*170,880-i*12); c.lineTo(740+i*170,900-i*12); c.fill(); } c.fillStyle="#f2efe8"; c.fillRect(700,1000,600,30); c.restore(); }
  lumiereDouce(540,300,1000,soir?"rgba(255,180,100,1)":"rgba(255,255,255,1)",.12);
};
D.parc = (t,o)=>{
  fondDegrade("#8ac4f0","#e4f2fa",0,1000); nuages(t,150,.8,5);
  c.fillStyle="#6aa04a"; c.beginPath(); c.moveTo(0,950); c.quadraticCurveTo(540,880,W,950); c.lineTo(W,H); c.lineTo(0,H); c.fill();
  sol(1050,"#7ab45a","#4a7a34");
  c.fillStyle="#d8c8a0"; c.beginPath(); c.moveTo(380,H); c.quadraticCurveTo(560,1300,520,1000); c.lineTo(560,1000); c.quadraticCurveTo(640,1300,700,H); c.fill();
  const r=rng(14); [[120,1000,1.2],[960,1020,1.3],[300,940,.7],[800,950,.75]].forEach(([x,y,s])=>arbre(x,y,s,t,r));
  if(o.statue){ c.fillStyle="#9a9a96"; c.fillRect(470,880,140,140); c.fillStyle="#b8b8b4"; ell(540,760,40,44); c.fill(); c.beginPath(); c.moveTo(490,880); c.lineTo(500,790); c.lineTo(580,790); c.lineTo(590,880); c.fill(); c.fillRect(580,780,70,20); }
  if(o.banc){ rr(700,1300,300,30,6,"#7a4a2a"); rr(700,1240,300,24,6,"#7a4a2a"); c.fillStyle="#2a2a2a"; c.fillRect(720,1330,14,80); c.fillRect(966,1330,14,80); }
};
function arbre(x,y,s,t,r){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle="#5a3a24"; c.fillRect(-26,-300,52,300);
  [["#3a7a3a",0,-400,180],["#4a8a44",-90,-330,130],["#4a8a44",90,-340,130],["#5a9a50",0,-480,130]].forEach(([cc,dx,dy,rr_])=>{ c.fillStyle=cc; ell(dx+Math.sin(t*.8+dx)*4,dy,rr_,rr_*.9); c.fill(); }); c.restore(); }
D.jardin = (t,o)=>{ // maison de banlieue, jour
  fondDegrade("#8ac4f0","#e8f4fa",0,1000); nuages(t,140,.8,7);
  c.fillStyle="#e8dcc4"; c.fillRect(160,560,760,560); c.fillStyle="#9a3a2a"; c.beginPath(); c.moveTo(100,580); c.lineTo(540,280); c.lineTo(980,580); c.fill();
  [[260,700],[680,700]].forEach(([x,y])=>{ c.fillStyle="#9ac0dc"; c.fillRect(x,y,140,140); c.strokeStyle="#f2efe8"; c.lineWidth=10; c.strokeRect(x,y,140,140); });
  c.fillStyle="#5a3a24"; c.fillRect(480,880,120,240);
  sol(1120,"#6aa84a","#3a7a2a");
  c.fillStyle="#2a6a2a"; c.beginPath(); c.roundRect(-20,1060,W+40,150,60); c.fill(); c.fillStyle="rgba(255,255,255,.08)"; for(let i=0;i<40;i++){ ell(i*28,1080+Math.sin(i)*10,20,14); c.fill(); }
  if(o.bunker){ rr(700,1380,320,200,30,"#7a7e80"); rr(780,1420,160,120,10,"#4a4e50"); }
};
D.mairie = (t,o)=>{
  fondDegrade("#8ac4f0","#e8f4fa",0,900); nuages(t,140,.7,9);
  c.fillStyle="#e8e0cc"; c.fillRect(60,420,960,800); c.fillStyle="#d8ccb0"; c.beginPath(); c.moveTo(40,440); c.lineTo(540,240); c.lineTo(1040,440); c.fill();
  for(let i=0;i<6;i++){ c.fillStyle="#f2ece0"; c.fillRect(120+i*160,520,60,600); }
  c.fillStyle="#2a3a6a"; c.fillRect(470,860,140,260);
  c.fillStyle="#1a3aa0"; c.fillRect(500,250,26,60); c.fillStyle="#f2efe8"; c.fillRect(526,250,26,60); c.fillStyle="#d02a2a"; c.fillRect(552,250,26,60);
  c.fillStyle="#2a2a2a"; c.font="700 50px Georgia"; c.textAlign="center"; c.fillText("MAIRIE",540,480);
  sol(1220,"#d8d0c0","#a8a090"); for(let i=0;i<4;i++){ c.fillStyle=`rgba(0,0,0,${.06*i})`; c.fillRect(0,1220+i*40,W,4); }
  if(o.confettis) confettis(t);
};
function confettis(t){ const r=rng(12); for(let i=0;i<120;i++){ const x=(r()*W+Math.sin(t*2+i)*40), y=((r()*H+t*(200+r()*200))%H); c.fillStyle=`hsl(${r()*360},80%,60%)`; c.save(); c.translate(x,y); c.rotate(t*3+i); c.fillRect(-8,-4,16,8); c.restore(); } }
D.chantier = (t,o)=>{
  ciel(t,1,[860,300],1000);
  sol(1000,"#2a2a2e","#141418");
  c.fillStyle="#3a3a40"; c.beginPath(); c.moveTo(340,H); c.lineTo(520,1000); c.lineTo(560,1000); c.lineTo(740,H); c.fill();
  for(let i=0;i<12;i++){ const u=i/12, y=1000+Math.pow(u,1.8)*920, w=4+u*30; c.fillStyle="#f2efe8"; c.fillRect(540-w/2,y,w,10+u*40); }
  for(let i=0;i<5;i++){ const u=(i+1)/6, s=u*1.4; [-1,1].forEach(si=>{ const x=540+si*(60+u*500), y=1000+Math.pow(u,1.6)*800; rr(x-60*s,y-90*s,120*s,90*s,6,"#e05a1a"); c.fillStyle="#f2efe8"; c.fillRect(x-60*s,y-60*s,120*s,20*s); glow(x,y-110*s,50*s,"rgba(255,160,40,.9)",Math.sin(t*6+i)>0?1:.2); }); }
  if(o.borne){ c.fillStyle="#b8b4a8"; c.beginPath(); c.moveTo(640,1500); c.lineTo(640,1300); c.arc(720,1300,80,PI,0); c.lineTo(800,1500); c.fill(); c.fillStyle="#2a2a2a"; c.font="900 46px Georgia"; c.textAlign="center"; c.fillText("KM 0",720,1330); }
  if(o.lanternes){ for(let i=0;i<o.lanternes;i++){ const u=1-(i/Math.max(1,o.lanternes))*.8, y=1000+Math.pow(u,2)*500, x=540+Math.sin(i*1.7)*60*u; glow(x,y-80*u,60*u,"rgba(255,200,120,.9)",.8); c.fillStyle="rgba(10,10,14,.9)"; c.fillRect(x-14*u,y-140*u,28*u,140*u); ell(x,y-160*u,14*u,16*u); c.fill(); } }
  couchesBrume(t,900,300,.35,6);
};
D.studioTV = D.studio;

// ---------- nature ----------
D.foret = (t,o)=>{ const nuit=o.nuit??0, soir=o.soir;
  fondDegrade(nuit?"#0a1020":soir?"#e0905a":"#a8c8b8",nuit?"#1a2a2a":soir?"#5a4a3a":"#5a7a5a");
  if(nuit) etoiles(t,.5);
  for(let pl=0;pl<4;pl++){ const r=rng(30+pl), k=pl/3; const cc=nuit?mix([10,20,24],[4,8,10],k):mix([110,140,120],[30,50,34],k);
    for(let i=0;i<9;i++){ const x=-80+i*150+r()*80, w=(30+pl*30)*(1+r()*.4); c.fillStyle=col(cc); c.fillRect(x-w/2,0,w,1300+pl*120);
      c.beginPath(); c.moveTo(x-w*4,500+pl*150+r()*100); c.lineTo(x,100+r()*200); c.lineTo(x+w*4,500+pl*150+r()*100); c.fill(); } }
  sol(1250,nuit?"#141e1a":"#4a5a34",nuit?"#060a08":"#2a341c");
  if(o.chemin!==false){ c.fillStyle=nuit?"#2a2a24":"#8a7a54"; c.beginPath(); c.moveTo(380,H); c.quadraticCurveTo(520,1500,520,1250); c.lineTo(560,1250); c.quadraticCurveTo(600,1500,720,H); c.fill(); }
  if(o.riviere){ c.fillStyle=linear(0,1250,0,H,[[0,"#4a7a9a"],[1,"#2a4a6a"]]); c.beginPath(); c.moveTo(0,1600); c.quadraticCurveTo(540,1300,W,1500); c.lineTo(W,1700); c.quadraticCurveTo(540,1500,0,1800); c.fill(); c.strokeStyle="rgba(255,255,255,.3)"; c.lineWidth=3; for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(((t*80+i*200)%W),1560+i*20); c.lineTo(((t*80+i*200)%W)+60,1556+i*20); c.stroke(); } }
  if(o.croix){ for(let i=0;i<o.croix;i++){ const x=170+i*260, y=700; c.strokeStyle=i===0?"#e8e0c8":"#7a8a5a"; c.lineWidth=10; c.beginPath(); c.moveTo(x-30,y-30); c.lineTo(x+30,y+30); c.moveTo(x+30,y-30); c.lineTo(x-30,y+30); c.stroke(); } }
  couchesBrume(t,1000,400,nuit?.35:.2,5);
  if(!nuit) { c.save(); c.globalCompositeOperation="lighter"; rayons(800,0,2.0,140,1800,.1,"255,240,200"); c.restore(); }
};
D.mer = (t,o)=>{ const nuit=o.nuit??0, temp=o.tempete||0;
  fondDegrade(nuit?"#0a1020":temp?"#3a4450":"#7ab8e8",nuit?"#1a2a40":temp?"#6a7480":"#e0f0fa",0,900);
  if(nuit) etoiles(t,.6); else nuages(t,120,temp?.9:.6,3,temp?"90,96,110":"255,255,255");
  if(o.soleil&&!nuit){ c.fillStyle="#fff4c0"; ell(780,380,70,70); c.fill(); glow(780,380,300,"rgba(255,230,150,.8)",.6); }
  const hor=900; c.fillStyle=linear(0,hor,0,H,[[0,nuit?"#14243a":temp?"#3a4a54":"#2a7ab0"],[1,nuit?"#050a14":temp?"#141c22":"#0a3a60"]]); c.fillRect(0,hor,W,H-hor);
  for(let i=0;i<26;i++){ const y=hor+Math.pow(i/26,1.6)*1000, a=6+i*(1+temp*3); c.strokeStyle=`rgba(255,255,255,${.08+i*.006})`; c.lineWidth=1+i*.15; c.beginPath(); for(let x=0;x<=W;x+=20) c.lineTo(x,y+Math.sin(x*.01*(1+i*.05)+t*(1.2+temp)+i)*a); c.stroke(); }
  if(temp>.3&&Math.sin(t*1.7)>.97){ c.fillStyle="rgba(255,255,255,.5)"; c.fillRect(0,0,W,H); }
  if(o.bateau){ const bx=o.bateauX??540, by=hor+250, roul=Math.sin(t*1.4)*.08*(1+temp*2); c.save(); c.translate(bx,by+Math.sin(t*1.3)*14); c.rotate(roul);
    c.fillStyle="#f2efe8"; c.beginPath(); c.moveTo(-220,0); c.lineTo(220,0); c.lineTo(170,70); c.lineTo(-170,70); c.fill(); c.fillStyle="#c83a2a"; c.fillRect(-170,50,340,10);
    c.fillStyle="#5a4a3a"; c.fillRect(-8,-420,16,420); c.fillStyle="rgba(250,248,240,.95)"; c.beginPath(); c.moveTo(10,-410); c.quadraticCurveTo(170,-200,180,-10); c.lineTo(10,-10); c.fill(); c.beginPath(); c.moveTo(-10,-380); c.lineTo(-170,-20); c.lineTo(-10,-20); c.fill();
    if(o.fissure){ c.strokeStyle="#1a1a1a"; c.lineWidth=5; c.beginPath(); c.moveTo(60,0); c.lineTo(80,30); c.lineTo(70,50); c.lineTo(90,70); c.stroke(); } c.restore(); }
  if(o.cargo){ c.fillStyle="#2a2a32"; c.beginPath(); c.moveTo(o.cargo-300,hor+20); c.lineTo(o.cargo+300,hor+20); c.lineTo(o.cargo+260,hor+70); c.lineTo(o.cargo-280,hor+70); c.fill(); c.fillRect(o.cargo+140,hor-60,80,80); c.fillStyle="#c83a2a"; for(let i=0;i<6;i++) c.fillRect(o.cargo-260+i*60,hor-10,50,30); }
  if(o.pluie||temp>.5) pluie(t,.6+temp*.3);
};
D.desert = (t,o)=>{ const nuit=o.nuit??0;
  fondDegrade(nuit?"#0a0e24":"#f0b060",nuit?"#2a2440":"#fae8c0",0,1000);
  if(nuit) etoiles(t,1); else { c.fillStyle="#fff8e0"; ell(540,420,110,110); c.fill(); glow(540,420,420,"rgba(255,240,180,.8)",.7); }
  [[1000,"#d89a5a","#a86a3a"],[1150,"#c8884a","#8a5a2a"],[1350,"#b8783a","#6a4220"]].forEach(([y,a,b],k)=>{ c.fillStyle=nuit?col(mix(hexA(a),[30,30,60],.75)):linear(0,y,0,H,[[0,a],[1,b]]); c.beginPath(); c.moveTo(0,y+60); for(let x=0;x<=W;x+=40) c.lineTo(x,y+Math.sin(x*.004+k*2)*80+Math.sin(x*.011+k)*30); c.lineTo(W,H); c.lineTo(0,H); c.fill(); });
  if(o.voiture){ c.fillStyle="#3a4a3a"; c.beginPath(); c.roundRect(620,1080,280,110,20); c.fill(); c.fillRect(680,1030,170,60); c.fillStyle="#1a1a1a"; ell(670,1190,34,34); c.fill(); ell(850,1190,34,34); c.fill(); }
  if(o.route){ c.fillStyle="#2a2a2e"; c.fillRect(0,1240,W,90); c.fillStyle="#f2efe8"; for(let x=0;x<W;x+=160) c.fillRect(x,1280,90,10); }
  c.save(); c.globalAlpha=nuit?0:.12; c.fillStyle="#fff"; for(let i=0;i<5;i++){ c.fillRect(0,900+i*30+Math.sin(t*3+i)*4,W,6); } c.restore();
};
D.montagne = (t,o)=>{ const tempete=o.tempete;
  fondDegrade(tempete?"#5a6270":"#8ab4e0",tempete?"#9aa2ae":"#e8f0f8",0,1100); nuages(t,200,tempete?.9:.5,4,tempete?"140,146,160":"255,255,255");
  [[900,"#6a7a90","#f2f4f8"],[1100,"#4a5a70","#e8ecf2"],[1300,"#3a4a5a","#dfe4ea"]].forEach(([y,a,b],k)=>{ const r=rng(40+k); c.fillStyle=a; c.beginPath(); c.moveTo(0,H); let x=0; c.lineTo(0,y); while(x<W){ const xp=x+120+r()*160, yp=y-200-r()*400+k*80; c.lineTo((x+xp)/2,yp); c.lineTo(xp,y-r()*80); x=xp; } c.lineTo(W,H); c.fill();
    c.fillStyle=b; c.globalAlpha=.85; c.fillRect(0,y+20,W,H); c.globalAlpha=1; });
  if(o.cable){ c.strokeStyle="#1a1a1a"; c.lineWidth=5; c.beginPath(); c.moveTo(-50,300); c.lineTo(W+50,700); c.stroke(); const cx=o.cabineX??540, cy=300+(cx+50)/(W+100)*400; c.save(); c.translate(cx,cy+Math.sin(t*2)*8); c.rotate(Math.sin(t*1.5)*.05); c.strokeStyle="#1a1a1a"; c.lineWidth=8; c.beginPath(); c.moveTo(0,0); c.lineTo(0,90); c.stroke(); rr(-110,90,220,170,20,"#c83a2a"); c.fillStyle="#cfe4f4"; c.fillRect(-90,110,180,80); c.restore(); }
  if(tempete||o.neige) neige(t,220,tempete?120:30,4,.9);
};
D.telepherique = (t,o)=>{ // intérieur de la cabine
  D.montagne(t,{tempete:o.tempete??1}); c.fillStyle="rgba(0,0,0,.25)"; c.fillRect(0,0,W,H);
  c.fillStyle="#7a2a20"; c.fillRect(0,0,W,260); c.fillRect(0,1300,W,620); c.fillRect(0,0,70,H); c.fillRect(W-70,0,70,H); c.fillRect(510,260,60,1040);
  c.fillStyle="rgba(255,255,255,.07)"; c.beginPath(); c.moveTo(70,260); c.lineTo(300,260); c.lineTo(70,900); c.fill();
  rr(70,1300,940,80,10,"#5a1a14"); c.fillStyle="#3a3a3e"; c.fillRect(0,1380,W,540);
  if(o.lampe){ c.fillStyle="#fff0c0"; ell(540,1360,30,20); c.fill(); glow(540,1360,500,"rgba(255,220,150,.8)",.5); }
  if(o.givre) givre(.35,3);
};
D.grotte = (t,o)=>{
  c.fillStyle="#050405"; c.fillRect(0,0,W,H);
  const lx=o.lampeX??540, ly=o.lampeY??800, lum=o.lum??1;
  c.save(); c.fillStyle=radial(lx,ly,0,800*lum,[[0,"#6a5a4a"],[.5,"#2a221c"],[1,"#050405"]]); c.fillRect(0,0,W,H);
  const r=rng(77); c.globalCompositeOperation="multiply"; for(let i=0;i<60;i++){ c.fillStyle=`rgba(0,0,0,${.2+r()*.3})`; ell(r()*W,r()*H,60+r()*200,40+r()*120,r()*3); c.fill(); } c.restore();
  // stalactites
  c.fillStyle="#1a1410"; for(let i=0;i<14;i++){ const x=i*80+20, h=80+((i*53)%160); c.beginPath(); c.moveTo(x-30,0); c.lineTo(x,h); c.lineTo(x+30,0); c.fill(); }
  if(o.eau!=null){ const y=1900-o.eau*900; c.fillStyle="rgba(20,40,60,.85)"; c.fillRect(0,y,W,H-y); c.strokeStyle="rgba(140,180,220,.35)"; c.lineWidth=3; for(let i=0;i<6;i++){ c.beginPath(); for(let x=0;x<=W;x+=20) c.lineTo(x,y+i*24+Math.sin(x*.02+t*2+i)*5); c.stroke(); } }
  if(o.jour){ glow(540,300,300,"rgba(220,240,255,.9)",.9); }
};
D.phare = (t,o)=>{
  ciel(t,1,[260,340],1100);
  c.fillStyle="#0a1424"; c.fillRect(0,1150,W,H); for(let i=0;i<14;i++){ const y=1170+i*50; c.strokeStyle=`rgba(150,180,220,${.08+i*.01})`; c.lineWidth=2; c.beginPath(); for(let x=0;x<=W;x+=20) c.lineTo(x,y+Math.sin(x*.02+t*1.5+i)*6); c.stroke(); }
  c.fillStyle="#141418"; c.beginPath(); c.moveTo(500,H); c.lineTo(560,1150); c.quadraticCurveTo(800,1060,W,1100); c.lineTo(W,H); c.fill();
  // phare
  c.fillStyle=linear(700,0,900,0,[[0,"#a8a8a8"],[.5,"#f2efe8"],[1,"#8a8a8a"]]); c.beginPath(); c.moveTo(720,1110); c.lineTo(760,560); c.lineTo(860,560); c.lineTo(900,1110); c.fill();
  c.fillStyle="#c83a2a"; [700,860,1000].forEach(y=>{ const w=(y-560)/550*40; c.beginPath(); c.moveTo(760-w,y); c.lineTo(860+w,y); c.lineTo(860+w+8,y+60); c.lineTo(760-w-8,y+60); c.fill(); });
  c.fillStyle="#2a2a2e"; c.fillRect(740,500,140,60); c.fillStyle="#fff4c0"; c.fillRect(760,440,100,60); c.fillStyle="#2a2a2e"; c.beginPath(); c.moveTo(740,440); c.lineTo(810,380); c.lineTo(880,440); c.fill();
  const a=t*(o.vitesse??1.1); c.save(); c.globalCompositeOperation="lighter"; const dx=Math.cos(a); c.fillStyle=linear(810,470,810+dx*900,470,[[0,"rgba(255,240,180,.7)"],[1,"rgba(255,240,180,0)"]]); c.beginPath(); c.moveTo(810,470); c.lineTo(810+dx*1200,470-140); c.lineTo(810+dx*1200,470+140); c.fill(); c.restore();
  glow(810,470,120,"rgba(255,240,180,1)",1);
  if(o.lueurs){ for(let i=0;i<o.lueurs;i++){ const x=100+((i*173)%600), y=1250+((i*97)%400); glow(x,y+Math.sin(t*2+i)*10,40,"rgba(170,230,255,.9)",.6+.3*Math.sin(t*3+i)); } }
};
D.espace = (t,o)=>{
  c.fillStyle="#02030a"; c.fillRect(0,0,W,H); etoiles(t,1,8); etoiles(t,.6,9);
  c.save(); c.globalAlpha=.25; c.fillStyle=radial(300,600,0,700,[[0,"rgba(120,60,200,1)"],[1,"rgba(0,0,0,0)"]]); c.fillRect(0,0,W,H); c.restore();
  if(o.planete){ const pc=o.planete===true?"#c87a4a":o.planete; c.fillStyle=radial(700,1500,80,700,[[0,pc],[1,"#1a0a08"]]); ell(700,1600,600,600); c.fill(); c.strokeStyle="rgba(255,220,180,.25)"; c.lineWidth=6; ell(700,1600,610,610); c.stroke(); }
  if(o.terre){ c.fillStyle=radial(300,1650,60,520,[[0,"#4a9ae0"],[.8,"#1a4a8a"],[1,"#081830"]]); ell(300,1700,500,500); c.fill(); c.fillStyle="rgba(80,160,80,.7)"; ell(200,1500,120,70,.3); c.fill(); ell(420,1620,90,60); c.fill(); }
  if(o.station){ c.save(); c.translate(540,700); c.rotate(t*.05); c.fillStyle="#b8bcc4"; c.fillRect(-300,-20,600,40); c.fillStyle="#2a4a8a"; c.fillRect(-460,-90,160,180); c.fillRect(300,-90,160,180); c.fillStyle="#d8dce4"; ell(0,0,90,90); c.fill(); glow(0,0,60,"rgba(255,220,150,.7)",.5); c.restore(); }
  if(o.cable){ c.strokeStyle="#8a8e96"; c.lineWidth=14; c.beginPath(); c.moveTo(540,H); c.lineTo(540,0); c.stroke(); const y=o.cabineY??900; rr(440,y-120,200,240,30,"#d8dce4"); c.fillStyle="#2a3a5a"; c.fillRect(470,y-80,140,80); }
};
D.vaisseau = (t,o)=>{ // intérieur de station spatiale
  fondDegrade("#2a3038","#14181e");
  c.fillStyle="#02030a"; c.beginPath(); c.ellipse(540,620,360,300,0,0,PI*2); c.fill(); c.save(); c.clip(); etoiles(t,1,10); if(o.terre){ c.fillStyle=radial(540,1000,60,500,[[0,"#4a9ae0"],[1,"#081830"]]); ell(540,1050,460,460); c.fill(); } c.restore();
  c.strokeStyle="#8a929e"; c.lineWidth=30; c.beginPath(); c.ellipse(540,620,360,300,0,0,PI*2); c.stroke();
  for(let i=0;i<10;i++){ c.strokeStyle="#5a626e"; c.lineWidth=6; c.beginPath(); c.moveTo(0,1000+i*90); c.lineTo(W,1000+i*90); c.stroke(); }
  for(let i=0;i<8;i++){ c.fillStyle=`hsl(${(i*40+t*30)%360},70%,${o.eteint?15:55}%)`; ell(120+i*120,1060,12,12); c.fill(); }
  sol(1500,"#3a424e","#1a1e24");
  if(o.plantes){ for(let i=0;i<6;i++){ const x=120+i*170; rr(x-50,1400,100,90,10,"#5a4a3a"); c.strokeStyle=o.plantesMortes?"#7a6a4a":"#4aa04a"; c.lineWidth=8; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(x,1400); c.quadraticCurveTo(x+k*30,1330,x+k*40+Math.sin(t+i)*4,1280); c.stroke(); } } }
  lumiereDouce(540,300,900,o.alerte?"rgba(255,60,40,1)":"rgba(160,200,255,1)",o.alerte?(.2+.15*Math.sin(t*6)):.1);
};
D.voiture = (t,o)=>{ const nuit=o.nuit??1;
  fondDegrade(nuit?"#050810":"#8ab4e0",nuit?"#141824":"#dce8f2",0,900);
  if(nuit) etoiles(t,.4);
  // route vue à travers le pare-brise
  c.fillStyle=nuit?"#0a0c10":"#5a5e66"; c.beginPath(); c.moveTo(-200,1300); c.lineTo(520,860); c.lineTo(560,860); c.lineTo(1280,1300); c.fill();
  c.fillStyle=nuit?"#1a2a1a":"#5a8a4a"; c.beginPath(); c.moveTo(0,860); c.lineTo(520,860); c.lineTo(-200,1300); c.lineTo(0,1300); c.fill(); c.beginPath(); c.moveTo(W,860); c.lineTo(560,860); c.lineTo(1280,1300); c.lineTo(W,1300); c.fill();
  for(let i=0;i<8;i++){ const u=((i/8)+t*.6)%1, y=860+Math.pow(u,2.2)*440, w=2+u*30; c.fillStyle=nuit?"rgba(255,240,200,.8)":"#f2efe8"; c.fillRect(540-w/2,y,w,4+u*40); }
  if(nuit){ c.save(); c.globalCompositeOperation="lighter"; c.fillStyle=linear(0,1300,0,860,[[0,"rgba(255,240,200,.35)"],[1,"rgba(255,240,200,0)"]]); c.beginPath(); c.moveTo(100,1300); c.lineTo(520,880); c.lineTo(560,880); c.lineTo(980,1300); c.fill(); c.restore(); }
  // habitacle
  c.fillStyle="#0e0e12"; c.fillRect(0,0,W,180); c.beginPath(); c.moveTo(0,180); c.lineTo(120,180); c.lineTo(0,1300); c.fill(); c.beginPath(); c.moveTo(W,180); c.lineTo(W-120,180); c.lineTo(W,1300); c.fill();
  c.fillStyle="#16161c"; c.beginPath(); c.moveTo(0,1260); c.quadraticCurveTo(540,1180,W,1260); c.lineTo(W,H); c.lineTo(0,H); c.fill();
  // rétroviseur
  rr(400,200,280,90,20,"#1a1a1e"); c.fillStyle=nuit?"#1a2030":"#7a8a9a"; c.beginPath(); c.roundRect(412,210,256,70,16); c.fill(); if(o.retro){ c.save(); c.beginPath(); c.roundRect(412,210,256,70,16); c.clip(); if(typeof o.retro==="function") o.retro(t); else { c.fillStyle="#2a2a34"; c.fillRect(440,230,200,60); c.fillStyle="#3a3a46"; c.beginPath(); c.roundRect(470,222,140,40,10); c.fill(); } c.restore(); }
  c.fillStyle="#3a7aff"; c.font="700 30px Courier New"; c.textAlign="center"; if(o.radio){ rr(420,1330,240,60,8,"#0a0a0e"); c.fillStyle="#5ae0ff"; c.fillText(o.radio,540,1372); }
  c.fillStyle="rgba(255,255,255,.04)"; c.beginPath(); c.moveTo(120,180); c.lineTo(500,180); c.lineTo(120,900); c.fill();
};
D.stade = (t,o)=>{ const soir=o.soir;
  fondDegrade(soir?"#e88a5a":"#8ac4f0",soir?"#f6d4a8":"#e8f4fa",0,800);
  c.fillStyle="#5a5a64"; c.fillRect(0,560,W,240); const r=rng(44); for(let i=0;i<200;i++){ c.fillStyle=`hsl(${r()*360},40%,${40+r()*30}%)`; ell(r()*W,580+r()*200,8,10); c.fill(); }
  c.fillStyle="#4a9a3a"; c.fillRect(0,800,W,H); for(let i=0;i<8;i++){ c.fillStyle=i%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)"; c.beginPath(); const y1=800+Math.pow(i/8,1.5)*1120, y2=800+Math.pow((i+1)/8,1.5)*1120; c.rect(0,y1,W,y2-y1); c.fill(); }
  c.strokeStyle="rgba(255,255,255,.8)"; c.lineWidth=6; c.beginPath(); c.moveTo(0,1100); c.lineTo(W,1100); c.stroke(); c.beginPath(); c.ellipse(540,1100,300,60,0,0,PI*2); c.stroke();
  if(o.but){ c.strokeStyle="#f2efe8"; c.lineWidth=14; c.beginPath(); c.moveTo(240,1000); c.lineTo(240,700); c.lineTo(840,700); c.lineTo(840,1000); c.stroke(); c.strokeStyle="rgba(255,255,255,.3)"; c.lineWidth=2; for(let x=260;x<840;x+=30){ c.beginPath(); c.moveTo(x,700); c.lineTo(x+20,980); c.stroke(); } for(let y=720;y<1000;y+=30){ c.beginPath(); c.moveTo(240,y); c.lineTo(840,y+10); c.stroke(); } }
  for(let i=0;i<4;i++){ c.fillStyle="#2a2a2e"; c.fillRect(60+i*320,200,20,400); glow(70+i*320,200,120,"rgba(255,255,240,.9)",soir?.9:.3); }
};
D.ecole = (t,o)=>{ // classe (tableau) ou cour
  if(o.cour){ fondDegrade("#8ac4f0","#e8f4fa",0,900); nuages(t,120,.7,6); c.fillStyle="#d8c8a8"; c.fillRect(0,420,W,640); c.fillStyle="#9a3a2a"; c.fillRect(0,380,W,60);
    for(let i=0;i<5;i++){ c.fillStyle="#9ac0dc"; c.fillRect(70+i*200,520,130,180); c.strokeStyle="#f2efe8"; c.lineWidth=8; c.strokeRect(70+i*200,520,130,180); }
    c.fillStyle="#5a3a24"; c.fillRect(470,800,140,260); c.fillStyle="#d8b040"; ell(540,460,40,40); c.fill(); c.strokeStyle="#2a2a2a"; c.lineWidth=4; c.stroke();
    sol(1060,"#9a9a9a","#6a6a6a"); arbre(160,1120,1.1,t,rng(2)); arbre(940,1140,1.2,t,rng(3)); return; }
  fondDegrade("#e8dcc0","#b8a888");
  rr(110,280,860,520,10,"#2a4a3a"); c.strokeStyle="#7a5a3a"; c.lineWidth=20; c.strokeRect(110,280,860,520);
  c.fillStyle="rgba(255,255,255,.85)"; c.font="italic 56px Georgia"; c.textAlign="center"; (o.tableau||["Bonne retraite !"]).forEach((l,i)=>c.fillText(l,540,420+i*90));
  sol(1100,"#8a6a4a","#5a4430");
  for(let j=0;j<2;j++) for(let i=0;i<3;i++){ const x=200+i*340, y=1250+j*300, s=.8+j*.2; rr(x-130*s,y,260*s,24*s,4,"#c8a070"); c.fillStyle="#4a4a4a"; c.fillRect(x-120*s,y+24*s,12*s,160*s); c.fillRect(x+108*s,y+24*s,12*s,160*s); }
  lumiereDouce(900,300,900,"rgba(255,240,200,1)",.15);
};
D.fond = (t,o)=>{ const cc=o.couleur||"#140c18"; c.fillStyle=cc; c.fillRect(0,0,W,H); c.fillStyle=radial(540,800,50,1100,[[0,o.lumiere||"rgba(255,220,180,.25)"],[1,"rgba(0,0,0,0)"]]); c.fillRect(0,0,W,H); };
D.noir = (t,o)=>{ c.fillStyle="#000"; c.fillRect(0,0,W,H); };
D.blanc = (t,o)=>{ c.fillStyle="#f6f2ea"; c.fillRect(0,0,W,H); };

// ---------- effets ----------
function pluie(t,a=.6){ c.save(); c.strokeStyle=`rgba(200,220,255,${a*.5})`; c.lineWidth=2; const r=rng(6); for(let i=0;i<220;i++){ const x=(r()*W*1.2+t*200)%(W*1.2)-100, y=(r()*H+t*(1400+r()*400))%H; c.beginPath(); c.moveTo(x,y); c.lineTo(x-14,y+50); c.stroke(); } c.restore(); }
function ecranLED(txt,x,y,w,h,cc){ rr(x-w/2,y-h/2,w,h,10,"#0a0a0c"); c.save(); c.shadowColor=cc; c.shadowBlur=24; c.fillStyle=cc; c.font=`700 ${h*.62}px "Courier New",monospace`; c.textAlign="center"; c.textBaseline="middle"; c.fillText(txt,x,y+4); c.restore(); }
function panneau(txt,x,y,w,h,fondC="#f2efe8",texteC="#1a1a1a",taille=48){ rr(x-w/2,y-h/2,w,h,12,fondC); c.fillStyle=texteC; c.font=`700 ${taille}px Georgia`; c.textAlign="center"; c.textBaseline="middle"; c.fillText(txt,x,y+2); c.textBaseline="alphabetic"; }
D.escalierG = (t,o)=>{ escalier(t,{lum:Math.max(.5,o.lum??.6)}); };
D.maisonNuit = (t,o)=>{ maisonPapi(t,Object.assign({nuit:1,fenetres:1},o)); };
D.salle = (t,o)=>{ // grande salle vide (fête, réunion)
  fondDegrade(o.c1||"#4a3a5a",o.c2||"#1a1424"); for(let i=0;i<6;i++){ glow(90+i*180,120,140,"rgba(255,220,150,.8)",.5); }
  c.fillStyle="rgba(0,0,0,.2)"; for(let x=0;x<W;x+=120) c.fillRect(x,0,4,1200); sol(1200,"#5a4030","#2a1a10"); };
