"use strict";
// Personnages génériques : tête paramétrable, bustes, personnages en pied, enfants.
// P = { peau, ombre, cheveux, meche, yeux, age (0 jeune adulte, 1 âgé, 2 enfant),
//       coiffure, barbe, moustache, lunettes, levres, sansVisage, yeuxNoirs, alpha }
const PEAUX = {
  claire:[236,196,168], rosee:[226,170,134], mate:[200,146,106], brune:[150,98,66], foncee:[104,66,46], grise:[196,206,214], porcelaine:[242,232,226], verte:[150,190,150]
};
const CHEVEUX = { noir:[24,20,22], brun:[62,40,26], chatain:[110,72,42], roux:[176,80,34], blond:[214,170,96], blanc:[228,224,218], gris:[150,148,146], bleu:[60,90,170], rose:[220,120,160] };
function fonce(a,k=.62){ return [a[0]*k,a[1]*k*.92,a[2]*k*.95]; }
function eclaire(a,k=.35){ return mix(a,[255,255,255],k); }
function P_(o){ // fabrique une palette complète
  const peau = Array.isArray(o.peau)?o.peau:(PEAUX[o.peau||"rosee"]);
  const ch = Array.isArray(o.cheveux)?o.cheveux:(CHEVEUX[o.cheveux||"brun"]);
  return Object.assign({ peau, ombre:fonce(peau), cheveux:ch, meche:eclaire(ch,.25), yeux:[92,62,36], age:0, coiffure:"court" }, o, { peau, cheveux:ch, ombre:o.ombre||fonce(peau), meche:o.meche||eclaire(ch,.25) });
}

function cheveuxArriere(P){ // couche derrière la tête (cheveux longs, tresses, queue)
  const k=P.coiffure; c.fillStyle=col(fonce(P.cheveux,.85));
  if(k==="long"||k==="longlisse"){ c.beginPath(); c.moveTo(-112,-60); c.bezierCurveTo(-140,80,-150,220,-120,300); c.lineTo(120,300); c.bezierCurveTo(150,220,140,80,112,-60); c.closePath(); c.fill();
    c.strokeStyle=col(P.meche,.35); c.lineWidth=3; for(let i=0;i<14;i++){ const x=-118+i*18; c.beginPath(); c.moveTo(x*.8,-40); c.quadraticCurveTo(x*1.15,140,x*1.02,290); c.stroke(); } }
  if(k==="queue"){ c.beginPath(); c.moveTo(70,-110); c.bezierCurveTo(190,-80,180,120,150,240); c.bezierCurveTo(130,140,120,0,60,-80); c.fill(); }
  if(k==="tresses"){ [-1,1].forEach(s=>{ for(let i=0;i<6;i++){ ell(s*112,10+i*38,22-i*1.5,24); c.fill(); } c.fillStyle="#c03a3a"; ell(s*112,236,14,9); c.fill(); c.fillStyle=col(fonce(P.cheveux,.85)); }); }
  if(k==="carre"){ c.beginPath(); c.moveTo(-114,-70); c.bezierCurveTo(-130,30,-126,90,-108,120); c.lineTo(108,120); c.bezierCurveTo(126,90,130,30,114,-70); c.fill(); }
  if(k==="afro"){ for(let i=0;i<22;i++){ const a=PI+i/21*PI; ell(Math.cos(a)*120,-40+Math.sin(a)*120,48,48); c.fill(); } ell(-118,0,44,50); c.fill(); ell(118,0,44,50); c.fill(); }
}
function cheveuxAvant(P){
  const k=P.coiffure, C=col(P.cheveux), M=P.meche; c.lineCap="round";
  if(k==="chauve"||P.age===1&&k==="court"){ // couronne de cheveux âgés
    c.fillStyle=col(P.cheveux); [-1,1].forEach(s=>{ c.beginPath(); c.moveTo(s*94,-20); c.bezierCurveTo(s*112,-70,s*96,-104,s*70,-112); c.bezierCurveTo(s*96,-80,s*92,-50,s*100,8); c.fill(); });
    if(k!=="chauve"){ c.strokeStyle=col(P.cheveux,.7); c.lineWidth=2; for(let i=0;i<10;i++){ c.beginPath(); c.moveTo(-40+i*8,-126); c.quadraticCurveTo(-30+i*8,-140,-20+i*9,-128); c.stroke(); } }
    c.fillStyle="rgba(255,255,255,.18)"; ell(-20,-108,40,14,-.2); c.fill(); return; }
  if(k==="court"||k==="meche"){
    c.fillStyle=C; c.beginPath(); c.moveTo(-104,-10);
    c.bezierCurveTo(-120,-120,-60,-170,10,-162); c.bezierCurveTo(80,-160,124,-110,104,-14);
    if(k==="meche"){ c.lineTo(96,-70); c.bezierCurveTo(60,-110,-20,-90,-92,-50); }
    else { c.lineTo(94,-54); c.quadraticCurveTo(80,-64,74,-80); c.quadraticCurveTo(60,-70,44,-82); c.quadraticCurveTo(30,-60,6,-84); c.quadraticCurveTo(-10,-56,-30,-80); c.quadraticCurveTo(-46,-60,-62,-76); c.quadraticCurveTo(-78,-58,-92,-60); }
    c.closePath(); c.fill();
    c.strokeStyle=col(M,.7); c.lineWidth=3; for(let i=0;i<16;i++){ const x=-90+i*12; c.beginPath(); c.moveTo(x*.6,-150+Math.abs(x)*.25); c.quadraticCurveTo(x*.95,-120,x+(i%2?6:-6),-78-(i%3)*4); c.stroke(); }
    return; }
  if(k==="rase"){ c.fillStyle=col(P.cheveux,.85); c.beginPath(); c.moveTo(-100,-30); c.bezierCurveTo(-110,-130,-50,-150,0,-148); c.bezierCurveTo(50,-150,110,-130,100,-30); c.quadraticCurveTo(90,-90,0,-100); c.quadraticCurveTo(-90,-90,-100,-30); c.fill(); return; }
  if(k==="boucles"||k==="afro"){ c.fillStyle=C; for(let i=0;i<13;i++){ const a=PI*1.05+i/12*PI*.9; ell(Math.cos(a)*92,-50+Math.sin(a)*92,34,32); c.fill(); }
    c.fillStyle=col(M,.5); for(let i=0;i<13;i++){ const a=PI*1.05+i/12*PI*.9; ell(Math.cos(a)*92-8,-58+Math.sin(a)*92,10,8); c.fill(); } return; }
  if(k==="chignon"){ c.fillStyle=C; ell(0,-168,52,44); c.fill(); }
  // coiffures lisses tirées vers l'arrière (long, queue, chignon, tresses, carre) : raie + mèches
  c.fillStyle=C; c.beginPath(); c.moveTo(-108,0); c.bezierCurveTo(-124,-130,-50,-168,0,-164); c.bezierCurveTo(60,-168,124,-130,108,0);
  if(k==="carre"||k==="longlisse"){ c.bezierCurveTo(96,-60,60,-96,10,-110); c.bezierCurveTo(-30,-100,-80,-70,-108,0); }
  else { c.bezierCurveTo(98,-70,50,-118,-6,-124); c.bezierCurveTo(-50,-118,-92,-80,-108,0); }
  c.fill(); c.save(); c.clip();
  c.strokeStyle=col(M,.55); c.lineWidth=3; for(let i=0;i<12;i++){ const x=-96+i*17; c.beginPath(); c.moveTo(-6,-150); c.quadraticCurveTo(x*.8,-140,x,-40+Math.abs(x)*.2); c.stroke(); } c.restore();
  c.fillStyle="rgba(255,255,255,.14)"; ell(-40,-130,30,10,-.4); c.fill();
}

function teteG(P, o={}){
  const e=o.expr||"neutre", chaud=o.chaud??.5, froid=o.froid??.35, [rx,ry]=o.regard||[0,0];
  const vieux=P.age===1, enfant=P.age===2;
  c.save(); if(P.alpha!=null) c.globalAlpha=P.alpha;
  if(enfant) c.scale(1.04,1.0);
  if(!o.sansArriere) cheveuxArriere(P);
  // cou
  c.fillStyle=linear(0,60,0,200,[[0,col(P.ombre)],[1,col(mix(P.ombre,[30,20,25],.4))]]);
  c.beginPath(); c.moveTo(-44,40); c.lineTo(-48,200); c.lineTo(48,200); c.lineTo(44,40); c.fill();
  // oreilles
  [-1,1].forEach(s=>{ c.fillStyle=col(mix(P.peau,P.ombre,.35)); c.beginPath(); c.moveTo(s*90,-30); c.bezierCurveTo(s*122,-48,s*126,10,s*92,34); c.fill();
    if(P.boucles){ c.fillStyle="#e8c060"; ell(s*104,42,7,7); c.fill(); } });
  if(o.dos){ c.fillStyle=col(P.cheveux); c.beginPath(); c.moveTo(-98,-10); c.bezierCurveTo(-110,-140,110,-140,98,-10); c.bezierCurveTo(100,50,60,80,0,84); c.bezierCurveTo(-60,80,-100,50,-98,-10); c.fill();
    if(P.coiffure==="chauve"){ c.fillStyle=col(P.peau); ell(0,-60,92,70); c.fill(); }
    c.strokeStyle=col(P.meche,.5); c.lineWidth=3; for(let i=0;i<20;i++){ const a=-PI+i/19*PI; c.beginPath(); c.moveTo(Math.cos(a)*20,-120); c.quadraticCurveTo(Math.cos(a)*90,-60,Math.cos(a)*80,50); c.stroke(); }
    c.restore(); return; }
  // visage
  const vis=new Path2D(); vis.moveTo(0,-128);
  if(enfant){ vis.bezierCurveTo(80,-128,104,-80,102,-10); vis.bezierCurveTo(100,60,62,112,0,114); vis.bezierCurveTo(-62,112,-100,60,-102,-10); vis.bezierCurveTo(-104,-80,-80,-128,0,-128); }
  else { vis.bezierCurveTo(74,-128,100,-82,97,-18);
    vieux ? vis.bezierCurveTo(96,52,70,112,0,122) : vis.bezierCurveTo(95,44,62,104,0,118);
    vieux ? vis.bezierCurveTo(-70,112,-96,52,-97,-18) : vis.bezierCurveTo(-62,104,-95,44,-97,-18);
    vis.bezierCurveTo(-100,-82,-74,-128,0,-128); }
  c.fillStyle=col(P.peau); c.fill(vis);
  c.save(); c.clip(vis);
  c.fillStyle=radial(-10,-30,20,170,[[0,"rgba(255,235,215,.25)"],[.7,"rgba(0,0,0,0)"],[1,col(P.ombre,.6)]]); c.fillRect(-130,-140,260,280);
  c.fillStyle=linear(-100,0,100,0,[[0,`rgba(40,70,140,${.55*froid})`],[.45,"rgba(0,0,0,0)"],[.6,"rgba(0,0,0,0)"],[1,`rgba(255,140,60,${.45*chaud})`]]); c.fillRect(-130,-140,260,280);
  c.globalCompositeOperation="multiply"; c.globalAlpha=.5; c.drawImage(peau,-130,-140,260,280); c.globalAlpha=1; c.globalCompositeOperation="source-over";
  const rouge = e==="pleure"||e==="rire"||enfant ? .34 : .22;
  [-55,55].forEach(x=>{ c.fillStyle=radial(x,35,0,40,[[0,`rgba(220,90,80,${rouge})`],[1,"rgba(220,90,80,0)"]]); c.fillRect(x-45,-10,90,90); });
  [-38,38].forEach(x=>{ c.fillStyle=radial(x,-20,0,40,[[0,col(P.ombre,.35)],[1,col(P.ombre,0)]]); c.fillRect(x-45,-60,90,80); });
  if(vieux){ c.strokeStyle=col(P.ombre,.55); c.lineWidth=2.5; c.lineCap="round";
    [[-60,-62,60,-62,-70],[-50,-50,50,-50,-58]].forEach(([a,b,cc,d,m])=>{ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo(0,m,cc,d); c.stroke(); });
    [-1,1].forEach(s=>{ c.beginPath(); c.moveTo(s*62,-6); c.lineTo(s*80,-14); c.moveTo(s*62,2); c.lineTo(s*82,4); c.stroke(); c.beginPath(); c.moveTo(s*28,26); c.quadraticCurveTo(s*50,60,s*44,86); c.stroke(); }); }
  if(P.cicatrice){ c.strokeStyle="rgba(120,50,50,.6)"; c.lineWidth=4; c.beginPath(); c.moveTo(50,-40); c.lineTo(70,30); c.stroke(); }
  c.restore();
  if(P.sansVisage){ c.fillStyle=col(P.ombre,.35); ell(0,10,60,70); c.fill(); cheveuxAvant(P); c.restore(); return; }
  // yeux
  const peur=e==="peur"||e==="terreur", surpris=e==="surpris", big=e==="terreur"?1.25:(peur||surpris?1.14:1)*(enfant?1.15:1);
  const ferme = e==="dort"?1:(e==="rire"?.75:(e==="triste"||e==="pleure"?.25:0)), cl=Math.max(o.cligne||0,ferme);
  [-1,1].forEach(s=>{ const x=s*(enfant?40:38), y=enfant?-4:-12;
    if(cl>=.95){ c.strokeStyle="#241614"; c.lineWidth=5; c.lineCap="round"; c.beginPath(); c.moveTo(x-24,y); c.quadraticCurveTo(x,y+(e==="rire"?-12:10),x+24,y); c.stroke(); return; }
    c.save(); const oeil=new Path2D(); oeil.moveTo(x-25*big,y); oeil.bezierCurveTo(x-12,y-17*big*(1-cl),x+12,y-17*big*(1-cl),x+25*big,y+(vieux?2:0)); oeil.bezierCurveTo(x+12,y+12*big*(1-cl*.5),x-12,y+12*big*(1-cl*.5),x-25*big,y);
    c.fillStyle=P.yeuxNoirs?"#050506":"#f2ebe2"; c.fill(oeil); c.clip(oeil);
    if(!P.yeuxNoirs){ const ir=(peur?8.5:10.5)*(enfant?1.2:1), ix=x+rx*9, iy=y+ry*5;
      c.fillStyle=radial(ix,iy,1,ir,[[0,col(mix(P.yeux,[255,255,255],.2))],[.75,col(P.yeux)],[1,"#1a1210"]]); ell(ix,iy,ir,ir); c.fill();
      c.fillStyle="#080606"; ell(ix,iy,peur?3:4.6,peur?3:4.6); c.fill();
      c.fillStyle="rgba(255,255,255,.9)"; ell(ix-3,iy-4,2.8,2.8); c.fill(); }
    else { c.fillStyle="rgba(255,255,255,.5)"; ell(x-6,y-4,3,3); c.fill(); }
    c.fillStyle="rgba(60,30,30,.25)"; c.fillRect(x-30,y-20,60,8); c.restore();
    c.strokeStyle="#241614"; c.lineWidth=P.levres?6:4.5; c.lineCap="round"; c.beginPath(); c.moveTo(x-26*big,y+1); c.bezierCurveTo(x-12,y-18*big*(1-cl),x+12,y-18*big*(1-cl),x+26*big,y); c.stroke();
    if(P.levres){ c.lineWidth=3; c.beginPath(); c.moveTo(x+s*22,y-6); c.lineTo(x+s*32,y-12); c.stroke(); }
    if(e==="pleure"||o.larmes){ c.fillStyle="rgba(170,210,255,.85)"; const ly=y+12+((o.t||0)*60%60); ell(x+s*8,ly,5,8); c.fill(); c.fillStyle="rgba(170,210,255,.35)"; c.fillRect(x+s*8-3,y+10,6,ly-y-10); }
  });
  // sourcils
  c.strokeStyle=vieux?col(eclaire(P.cheveux,.2)):col(fonce(P.cheveux,.9)); c.lineWidth=vieux?11:8; c.lineCap="round";
  [-1,1].forEach(s=>{ let inY=-42, outY=-46;
    if(e==="moque"&&s>0){ inY=-50; outY=-60; } if(peur||e==="triste"||e==="pleure"){ inY=-56; outY=-44; } if(surpris){ inY=-58; outY=-60; }
    if(e==="severe"||e==="colere"){ inY=e==="colere"?-28:-34; outY=-50; } if(e==="rire"||e==="sourire"){ inY=-46; outY=-50; }
    const dy=enfant?6:0; c.beginPath(); c.moveTo(s*14,inY+dy); c.quadraticCurveTo(s*40,Math.min(inY,outY)-8+dy,s*64,outY+dy); c.stroke(); });
  // nez
  c.strokeStyle=col(P.ombre,.75); c.lineWidth=3.5;
  if(enfant){ c.fillStyle=col(P.ombre,.4); ell(0,30,12,7); c.fill(); }
  else { c.beginPath(); c.moveTo(-8,-6); c.bezierCurveTo(-12,14,-16,30,-18,38); c.stroke(); c.fillStyle=col(P.ombre,.45); ell(-12,42,10,5); c.fill(); ell(14,42,10,5); c.fill();
    c.strokeStyle=col(P.ombre,.85); c.beginPath(); c.moveTo(-22,36); c.quadraticCurveTo(0,52,22,36); c.stroke(); }
  // bouche (o.parle : ouverture animée 0..1)
  const lv = P.levres? "#b0303a" : "#7a3a34", my=enfant?70:74; c.lineCap="round";
  const ouv = o.parle||0;
  if(e==="rire"){ c.fillStyle="#3a1010"; c.beginPath(); c.moveTo(-36,my-4); c.quadraticCurveTo(0,my+50+ouv*6,36,my-4); c.closePath(); c.fill(); c.fillStyle="#f4ece4"; c.fillRect(-28,my-4,56,10); c.fillStyle="#d06060"; ell(0,my+26,16,8); c.fill(); }
  else if(peur||surpris){ const ow=e==="terreur"?24:16, oh=(e==="terreur"?20:11)+ouv*4; c.fillStyle="#2a0e0e"; ell(0,my+2,ow,oh); c.fill(); c.strokeStyle=lv; c.lineWidth=3; ell(0,my+2,ow,oh); c.stroke(); }
  else if(ouv>.15){ c.fillStyle="#3a1512"; ell(0,my+2,18+ouv*4,4+ouv*12); c.fill(); c.strokeStyle=lv; c.lineWidth=4; ell(0,my+2,19+ouv*4,5+ouv*12); c.stroke(); }
  else if(e==="chuchote"){ c.fillStyle="#3a1512"; ell(0,my+2,12,5); c.fill(); c.strokeStyle=lv; c.lineWidth=3; ell(0,my+2,13,6); c.stroke(); }
  else if(e==="sourire"||e==="moque"){ c.strokeStyle=lv; c.lineWidth=5; c.beginPath(); if(e==="moque"){ c.moveTo(-30,my-2); c.quadraticCurveTo(0,my+4,34,my-12); } else { c.moveTo(-32,my-6); c.quadraticCurveTo(0,my+18,32,my-6); } c.stroke(); }
  else if(e==="triste"||e==="pleure"){ c.strokeStyle=lv; c.lineWidth=5; c.beginPath(); c.moveTo(-26,my+8); c.quadraticCurveTo(0,my-6,26,my+8); c.stroke(); }
  else if(e==="colere"||e==="severe"){ c.strokeStyle=lv; c.lineWidth=6; c.beginPath(); c.moveTo(-28,my+4); c.quadraticCurveTo(0,my-2,28,my+4); c.stroke(); }
  else if(e==="mechant"){ c.strokeStyle="#3a0a0a"; c.lineWidth=6; c.beginPath(); c.moveTo(-50,my-14); c.quadraticCurveTo(0,my+24,50,my-14); c.stroke(); }
  else { c.strokeStyle=lv; c.lineWidth=5; c.beginPath(); c.moveTo(-26,my); c.quadraticCurveTo(0,my+6,26,my); c.stroke(); }
  // barbe, moustache
  if(P.barbe){ const B=Array.isArray(P.barbe)?P.barbe:P.cheveux; c.fillStyle=col(B); c.beginPath(); c.moveTo(-90,10); c.bezierCurveTo(-90,110,-40,150,0,152); c.bezierCurveTo(40,150,90,110,90,10); c.bezierCurveTo(80,60,50,96,0,96); c.bezierCurveTo(-50,96,-80,60,-90,10); c.fill();
    c.strokeStyle=col(eclaire(B,.25),.6); c.lineWidth=2; for(let i=0;i<30;i++){ const x=-80+i*5.5; c.beginPath(); c.moveTo(x,60+Math.abs(x)*.2); c.quadraticCurveTo(x*.9,110,x*.6,140-Math.abs(x)*.3); c.stroke(); } }
  if(P.moustache||P.barbe){ const B=Array.isArray(P.barbe)?P.barbe:P.cheveux; c.fillStyle=col(eclaire(B,.1)); c.beginPath(); c.moveTo(-6,my-18); c.bezierCurveTo(-30,my-26,-58,my-14,-60,my+4); c.bezierCurveTo(-40,my-6,-20,my-4,0,my-6); c.bezierCurveTo(20,my-4,40,my-6,60,my+4); c.bezierCurveTo(58,my-14,30,my-26,6,my-18); c.fill(); }
  cheveuxAvant(P);
  if(P.lunettes){ c.strokeStyle=P.lunettes===true?"#3a3030":P.lunettes; c.lineWidth=5; [-1,1].forEach(s=>{ c.beginPath(); c.roundRect(s*38-32,-38,64,50,14); c.stroke(); c.fillStyle="rgba(200,220,255,.12)"; c.fill(); });
    c.beginPath(); c.moveTo(-6,-16); c.quadraticCurveTo(0,-22,6,-16); c.stroke(); }
  if(P.casquette){ c.fillStyle=P.casquette; c.beginPath(); c.moveTo(-106,-60); c.bezierCurveTo(-110,-170,110,-170,106,-60); c.closePath(); c.fill(); c.beginPath(); c.ellipse(30,-62,120,22,-.05,0,PI*2); c.fill(); c.fillStyle="rgba(0,0,0,.25)"; c.fillRect(-106,-72,212,10); }
  if(P.chapeau){ c.fillStyle=P.chapeau; ell(0,-112,150,26); c.fill(); c.beginPath(); c.roundRect(-84,-230,168,124,20); c.fill(); c.fillStyle="rgba(0,0,0,.4)"; c.fillRect(-84,-130,168,18); }
  if(P.casque){ c.fillStyle="rgba(230,236,244,.95)"; c.beginPath(); c.arc(0,-10,160,PI*1.02,PI*-.02); c.lineTo(160,40); c.lineTo(-160,40); c.closePath(); c.save(); c.globalCompositeOperation="destination-over"; c.fill(); c.restore();
    c.strokeStyle="rgba(240,246,255,.9)"; c.lineWidth=14; c.beginPath(); c.arc(0,-10,160,0,PI*2); c.stroke(); c.fillStyle="rgba(160,200,255,.12)"; ell(0,-10,150,150); c.fill(); c.fillStyle="rgba(255,255,255,.35)"; ell(-70,-90,40,20,-.6); c.fill(); }
  c.restore();
}

// Bustes : v = { type:'sweat'|'veste'|'gilet'|'robe'|'tshirt'|'uniforme'|'combi'|'tablier'|'costume'|'pull', c1, c2 }
function buste2(v, chaud=.5, froid=.35){
  const t=v.type||"tshirt", c1=v.c1||"#36474f", c2=v.c2||"#d9d2c4";
  const forme=()=>{ c.beginPath(); c.moveTo(-60,150); c.bezierCurveTo(-200,170,-300,220,-330,420); c.lineTo(-340,700); c.lineTo(340,700); c.lineTo(330,420); c.bezierCurveTo(300,220,200,170,60,150); c.closePath(); };
  const tissu=(cc)=>{ const k=hexA(cc); return linear(-300,0,300,0,[[0,col(fonce(k,.7))],[.5,col(k)],[1,col(fonce(k,.8))]]); };
  if(t==="veste"||t==="costume"||t==="gilet"||t==="uniforme"||t==="tablier"){
    c.fillStyle=c2; c.beginPath(); c.moveTo(-80,150); c.lineTo(0,300); c.lineTo(80,150); c.fill();
    if(t==="costume"){ c.fillStyle=v.c3||"#7a1a1a"; c.beginPath(); c.moveTo(-14,180); c.lineTo(14,180); c.lineTo(20,330); c.lineTo(0,360); c.lineTo(-20,330); c.fill(); }
    c.fillStyle=tissu(c1);
    [-1,1].forEach(s=>{ c.beginPath(); c.moveTo(s*60,150); c.bezierCurveTo(s*210,170,s*300,230,s*330,430); c.lineTo(s*340,700); c.lineTo(s*20,700); c.lineTo(s*30,330); c.closePath(); c.fill(); });
    c.strokeStyle="rgba(0,0,0,.3)"; c.lineWidth=4; [-1,1].forEach(s=>{ c.beginPath(); c.moveTo(s*62,152); c.lineTo(s*120,320); c.lineTo(s*30,340); c.stroke(); });
    if(t==="gilet"){ c.strokeStyle="rgba(0,0,0,.2)"; c.lineWidth=2; for(let y=200;y<700;y+=14){ c.beginPath(); c.moveTo(-330,y+40); c.lineTo(-40,y); c.moveTo(330,y+40); c.lineTo(40,y); c.stroke(); } }
    if(t==="uniforme"){ c.fillStyle="#e8c060"; [400,500,600].forEach(y=>{ ell(-6,y,9,9); c.fill(); }); c.fillStyle=v.badge||"#d8b040"; c.beginPath(); c.moveTo(-210,330); c.lineTo(-170,320); c.lineTo(-160,370); c.lineTo(-190,390); c.lineTo(-220,370); c.fill(); }
    if(t==="tablier"){ c.fillStyle="#f2efe8"; c.beginPath(); c.moveTo(-150,330); c.lineTo(150,330); c.lineTo(170,700); c.lineTo(-170,700); c.fill(); c.strokeStyle="#f2efe8"; c.lineWidth=12; c.beginPath(); c.moveTo(-140,330); c.lineTo(-60,170); c.moveTo(140,330); c.lineTo(60,170); c.stroke(); }
  } else if(t==="robe"||t==="pull"||t==="tshirt"||t==="sweat"){
    c.fillStyle=tissu(c1); forme(); c.fill();
    if(t==="sweat"){ c.fillStyle=col(fonce(hexA(c1),.8)); c.beginPath(); c.moveTo(-120,130); c.bezierCurveTo(-150,220,-70,250,0,250); c.bezierCurveTo(70,250,150,220,120,130); c.bezierCurveTo(90,190,-90,190,-120,130); c.fill();
      c.strokeStyle=c2; c.lineWidth=6; c.lineCap="round"; c.beginPath(); c.moveTo(-28,240); c.quadraticCurveTo(-34,300,-26,350); c.moveTo(28,240); c.quadraticCurveTo(36,300,30,346); c.stroke(); }
    if(t==="tshirt"){ c.strokeStyle="rgba(0,0,0,.3)"; c.lineWidth=6; c.beginPath(); c.moveTo(-60,152); c.quadraticCurveTo(0,210,60,152); c.stroke(); if(v.motif){ c.fillStyle=c2; c.font="900 120px Georgia"; c.textAlign="center"; c.fillText(v.motif,0,470); } }
    if(t==="pull"){ c.strokeStyle="rgba(0,0,0,.18)"; c.lineWidth=3; for(let x=-300;x<=300;x+=22){ c.beginPath(); c.moveTo(x,220); c.lineTo(x*1.05,700); c.stroke(); } c.fillStyle=col(fonce(hexA(c1),.75)); c.beginPath(); c.moveTo(-70,148); c.quadraticCurveTo(0,200,70,148); c.lineTo(80,175); c.quadraticCurveTo(0,230,-80,175); c.fill(); }
    if(t==="robe"){ c.fillStyle=c2; c.beginPath(); c.moveTo(-70,150); c.quadraticCurveTo(0,250,70,150); c.lineTo(60,150); c.quadraticCurveTo(0,225,-60,150); c.fill(); if(v.collier){ c.strokeStyle="#e8c060"; c.lineWidth=4; c.beginPath(); c.moveTo(-50,160); c.quadraticCurveTo(0,240,50,160); c.stroke(); } }
  } else if(t==="combi"){ // combinaison spatiale
    c.fillStyle=linear(-300,0,300,0,[[0,"#a8b0bc"],[.5,"#eef2f6"],[1,"#b4bcc8"]]); forme(); c.fill();
    c.fillStyle="#c8ccd4"; c.beginPath(); c.roundRect(-200,140,400,90,40); c.fill(); c.fillStyle="#2a5aa0"; c.fillRect(-60,320,120,70); c.fillStyle="#d03a2a"; c.fillRect(150,300,60,40);
    c.fillStyle="#3a3a42"; [[-140,450],[-100,450],[-60,450]].forEach(([x,y])=>{ ell(x,y,12,12); c.fill(); });
  }
  c.fillStyle=linear(-340,0,340,0,[[0,`rgba(40,70,140,${.4*froid})`],[.5,"rgba(0,0,0,0)"],[1,`rgba(255,140,60,${.3*chaud})`]]); c.fillRect(-340,140,680,560);
}
function hexA(h){ if(Array.isArray(h)) return h; const n=parseInt(h.slice(1),16); return [(n>>16)&255,(n>>8)&255,n&255]; }
// portrait (buste) : x,y = centre de la tête
function portrait(P, v, x, y, s, o={}){ c.save(); c.translate(x,y); c.scale(s,s); if(o.rot) c.rotate(o.rot); if(P.alpha!=null) c.globalAlpha=P.alpha;
  if(!o.dos){ cheveuxArriere(P); buste2(v,o.chaud,o.froid); } else { c.fillStyle=linear(-300,0,300,0,[[0,col(fonce(hexA(v.c1||"#444"),.6))],[1,col(fonce(hexA(v.c1||"#444"),.85))]]); c.beginPath(); c.moveTo(-60,150); c.bezierCurveTo(-200,170,-300,220,-330,420); c.lineTo(-340,700); c.lineTo(340,700); c.lineTo(330,420); c.bezierCurveTo(300,220,200,170,60,150); c.fill(); }
  teteG(P,Object.assign({},o,{sansArriere:!o.dos}));
  if(o.mains){ mainsG(P,o.mains,o.t||0); } c.restore(); }
function mainsG(P, kind, t){ // mains : 'visage' (peur), 'tient' (téléphone à l'oreille), 'leve' (main levée), 'bouche' (main sur la bouche)
  const paume=(x,y,r,sx=1)=>{ c.save(); c.translate(x,y); c.rotate(r); c.scale(sx,1); c.fillStyle=col(P.peau); c.beginPath(); c.roundRect(-34,-30,68,80,26); c.fill();
    for(let f=0;f<4;f++){ c.beginPath(); c.roundRect(-32+f*17,-82,15,60,8); c.fill(); } c.beginPath(); c.ellipse(-40,6,12,30,-.5,0,PI*2); c.fill();
    c.strokeStyle=col(P.ombre,.5); c.lineWidth=2; for(let f=1;f<4;f++){ c.beginPath(); c.moveTo(-32+f*17-1,-70); c.lineTo(-32+f*17-1,-30); c.stroke(); } c.restore(); };
  if(kind==="visage"){ paume(-112,40,.35,-1); paume(112,40,-.35); }
  if(kind==="bouche"){ paume(0,92,0); }
  if(kind==="leve"){ paume(200,-10+Math.sin(t*8)*6,-.2); }
  if(kind==="tient"){ rr(92,-80,44,150,10,"#16161c"); c.fillStyle="#2a3a5a"; c.fillRect(98,-70,32,120); paume(130,40,-.15); }
}
// Personnage en pied, pieds à y=0, tête vers -900*(taille)
// v : vêtements {haut:'#hex', bas:'#hex', chaussures:'#hex', robe:bool}
function enPied(P, v, x, y, s, o={}){
  c.save(); c.translate(x,y); c.scale(s*(o.miroir?-1:1),s); if(P.alpha!=null) c.globalAlpha=P.alpha;
  const t=o.t||0, m=o.marche||0, ph=Math.sin(t*6.5)*m, sw=ph*24, enfant=P.age===2, k=enfant?.72:1;
  c.scale(k,k);
  const haut=v.haut||"#3a4c55", bas=v.bas||"#2b3a55", ch=v.chaussures||"#e8e2d8";
  if(o.ombre!==false){ c.fillStyle="rgba(0,0,0,.28)"; ell(0,6,150,22); c.fill(); }
  // jambes
  if(!v.robe) [[-40,sw],[40,-sw]].forEach(([dx,a])=>{ c.save(); c.translate(dx,-460); c.rotate(a*PI/180*.8); c.fillStyle=bas; c.beginPath(); c.moveTo(-34,0); c.lineTo(34,0); c.lineTo(26,430); c.lineTo(-28,430); c.fill();
    c.fillStyle=ch; c.beginPath(); c.roundRect(-34,420,78,40,16); c.fill(); c.restore(); });
  else { [[-30,sw],[30,-sw]].forEach(([dx,a])=>{ c.save(); c.translate(dx,-300); c.rotate(a*PI/180*.6); c.fillStyle=col(P.peau); c.fillRect(-16,0,32,270); c.fillStyle=ch; c.beginPath(); c.roundRect(-22,262,54,36,14); c.fill(); c.restore(); });
    c.fillStyle=haut; c.beginPath(); c.moveTo(-130,-560); c.lineTo(-190,-280); c.quadraticCurveTo(0,-250,190,-280); c.lineTo(130,-560); c.fill(); }
  if(!o.dos){ c.save(); c.translate(0,-930); c.scale(.92,.92); cheveuxArriere(P); c.restore(); }
  // corps
  c.fillStyle=linear(-140,0,140,0,[[0,col(fonce(hexA(haut),.7))],[.5,haut],[1,col(fonce(hexA(haut),.8))]]);
  c.beginPath(); c.moveTo(-130,-470); c.lineTo(-140,-760); c.quadraticCurveTo(0,-830,140,-760); c.lineTo(130,-470); c.fill();
  if(v.sac){ c.fillStyle=v.sac; c.beginPath(); c.roundRect(-160,-790,60,280,26); c.fill(); }
  if(v.cape){ c.fillStyle=v.cape; c.beginPath(); c.moveTo(-140,-780); c.quadraticCurveTo(-220+Math.sin(t*3)*20,-400,-200,-120); c.lineTo(200,-120); c.quadraticCurveTo(220+Math.sin(t*3+1)*20,-400,140,-780); c.save(); c.globalCompositeOperation="destination-over"; c.fill(); c.restore(); }
  // bras
  const br=o.bras||"bas"; // 'bas' | 'haut' (panique) | 'avant' (tend) | 'salut' | 'porte'
  [[-1,-sw],[1,sw]].forEach(([si,a])=>{ c.save(); c.translate(si*130,-760);
    let r=(a*.9)*PI/180;
    if(br==="haut") r=-si*(2.5+Math.sin(t*9+si)*.18);
    if(br==="avant") r=-si*1.25;
    if(br==="salut") r= si>0 ? -2.4+Math.sin(t*8)*.3 : r;
    if(br==="porte") r=si*.55;
    if(br==="hanches") r=-si*.5;
    c.rotate(r);
    c.fillStyle=col(fonce(hexA(haut),.85)); c.beginPath(); c.roundRect(-30,0,60,320,28); c.fill();
    c.fillStyle=col(P.peau); ell(0,335,26,30); c.fill(); c.restore(); });
  c.save(); c.translate(0,-930); c.scale(.92,.92); teteG(P,{sansArriere:!o.dos,expr:o.expr||"neutre",regard:o.regard||[0,0],dos:o.dos,parle:o.parle,t, larmes:o.larmes}); c.restore();
  c.restore();
}
