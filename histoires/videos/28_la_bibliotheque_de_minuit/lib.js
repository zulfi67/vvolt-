"use strict";
const W = 1080, H = 1920;
const cv = document.getElementById("scene"), c = cv.getContext("2d");
const { clamp, lerp, doux, expoOut, prog } = U;
function rng(seed){ return function(){ seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const PI = Math.PI;
function mk(w,h){ const k=document.createElement("canvas"); k.width=w; k.height=h; return k; }
function rgba(r,g,b,a){ return `rgba(${r|0},${g|0},${b|0},${a})`; }
function mix(c1,c2,u){ return [lerp(c1[0],c2[0],u),lerp(c1[1],c2[1],u),lerp(c1[2],c2[2],u)]; }
function col(a,al=1){ return rgba(a[0],a[1],a[2],al); }
function ell(x,y,rx,ry,r=0){ c.beginPath(); c.ellipse(x,y,Math.abs(rx),Math.abs(ry),r,0,PI*2); }
function radial(x,y,r0,r1,stops){ const g=c.createRadialGradient(x,y,r0,x,y,r1); stops.forEach(([o,s])=>g.addColorStop(o,s)); return g; }
function linear(x0,y0,x1,y1,stops){ const g=c.createLinearGradient(x0,y0,x1,y1); stops.forEach(([o,s])=>g.addColorStop(o,s)); return g; }
function glow(x,y,r,color,a=1){ c.save(); c.globalCompositeOperation="lighter"; c.globalAlpha=a; c.fillStyle=radial(x,y,0,r,[[0,color],[1,"rgba(0,0,0,0)"]]); c.fillRect(x-r,y-r,2*r,2*r); c.restore(); }

// ---------- textures pré-calculées ----------
const grains = [0,1,2,3].map(i=>{ const k=mk(540,960), g=k.getContext("2d"), d=g.createImageData(540,960), r=rng(100+i);
  for(let p=0;p<d.data.length;p+=4){ const v=r()*255; d.data[p]=d.data[p+1]=d.data[p+2]=v; d.data[p+3]=255; } g.putImageData(d,0,0); return k; });
const brume = (()=>{ const k=mk(1024,512), g=k.getContext("2d"), r=rng(7);
  for(let i=0;i<260;i++){ const x=r()*1024, y=r()*512, rr=40+r()*130; const gr=g.createRadialGradient(x,y,0,x,y,rr);
    gr.addColorStop(0,`rgba(200,215,235,${.05+r()*.07})`); gr.addColorStop(1,"rgba(200,215,235,0)"); g.fillStyle=gr; g.fillRect(x-rr,y-rr,2*rr,2*rr);
    // répétition horizontale
    if(x<rr){ g.save(); g.translate(1024,0); g.fillRect(x-rr,y-rr,2*rr,2*rr); g.restore(); }
    if(x>1024-rr){ g.save(); g.translate(-1024,0); g.fillRect(x-rr,y-rr,2*rr,2*rr); g.restore(); } }
  return k; })();
const peau = (()=>{ const k=mk(512,512), g=k.getContext("2d"), r=rng(31);
  for(let i=0;i<5000;i++){ const x=r()*512,y=r()*512; g.fillStyle=`rgba(${r()<.5?40:255},${r()<.5?30:250},${r()<.5?40:240},${r()*.08})`; g.fillRect(x,y,1+r()*2.5,1+r()*2.5); }
  // veines
  g.lineCap="round";
  for(let v=0;v<28;v++){ let x=r()*512,y=r()*512,a=r()*PI*2; g.strokeStyle=`rgba(40,60,90,${.12+r()*.18})`; g.lineWidth=.6+r()*1.6; g.beginPath(); g.moveTo(x,y);
    for(let s=0;s<22;s++){ a+= (r()-.5)*.9; x+=Math.cos(a)*7; y+=Math.sin(a)*7; g.lineTo(x,y); if(r()<.08){ g.stroke(); g.lineWidth*=.7; g.beginPath(); g.moveTo(x,y);} } g.stroke(); }
  return k; })();
const ETOILES = (()=>{ const r=rng(3), a=[]; for(let i=0;i<260;i++) a.push([r()*W, r()*H*.6, r()*1.6+.3, r()*6]); return a; })();

// ---------- ciel ----------
function ciel(t, nuit, lune=[760,380], hauteur=H){
  const jour=[[255,150,90],[196,96,90],[60,46,80],[18,20,40]], noct=[[10,16,32],[12,20,40],[16,26,48],[24,34,58]];
  const g=c.createLinearGradient(0,0,0,hauteur);
  const s0=mix(jour[3],noct[0],nuit), s1=mix(jour[2],noct[1],nuit), s2=mix(jour[1],noct[2],nuit), s3=mix(jour[0],noct[3],nuit);
  g.addColorStop(0,col(s0)); g.addColorStop(.45,col(s1)); g.addColorStop(.75,col(s2)); g.addColorStop(1,col(s3));
  c.fillStyle=g; c.fillRect(0,0,W,hauteur);
  if(nuit>.2){ c.save(); ETOILES.forEach(([x,y,r,ph])=>{ if(y>hauteur*.8) return; c.globalAlpha=(nuit-.2)*(.5+.5*Math.sin(t*2+ph)); c.fillStyle="#dfe8ff"; c.fillRect(x,y,r,r); }); c.restore(); }
  // lune
  const [lx,ly]=lune;
  glow(lx,ly,420,"rgba(170,200,255,.35)",.4+.6*nuit);
  c.save(); c.globalAlpha=.25+.75*nuit; ell(lx,ly,62,62); c.fillStyle=radial(lx-15,ly-15,5,70,[[0,"#f6f8ff"],[1,"#b9c6e0"]]); c.fill();
  c.fillStyle="rgba(120,135,170,.35)"; [[-18,-8,14],[16,12,10],[6,-24,7],[-6,22,8]].forEach(([a,b,r])=>{ ell(lx+a,ly+b,r,r); c.fill(); }); c.restore();
  // nuages qui passent devant la lune
  c.save(); for(let i=0;i<5;i++){ const x=((t*14+i*260)%1500)-250, y=lune[1]+(i-2)*90+Math.sin(i)*40;
    c.globalAlpha=.55; c.fillStyle=col(mix([70,50,70],[20,28,46],nuit)); ell(x,y,190,26); c.fill(); ell(x+80,y-14,110,22); c.fill(); } c.restore();
}
function grainEtVignette(t, force=1){
  c.save(); c.globalAlpha=.07*force; c.globalCompositeOperation="overlay"; c.drawImage(grains[Math.floor(t*24)%4],0,0,W,H); c.restore();
  c.save(); c.fillStyle=radial(W/2,H*.48,H*.25,H*.78,[[0,"rgba(0,0,0,0)"],[1,`rgba(0,0,0,${.75*force})`]]); c.fillRect(0,0,W,H); c.restore();
}
function couchesBrume(t, y, h, a, vit=20){
  c.save(); c.globalAlpha=a; const o=(t*vit)%1024; for(let x=-o-1024; x<W+1024; x+=1024) c.drawImage(brume,x,y,1024,h); c.restore();
}

// ---------- personnages : têtes (Noah et grand-père partagent le même dessin, profils différents) ----------
const NOAH = { peau:[226,170,134], ombre:[150,96,80], cheveux:[38,26,20], meche:[78,56,40], yeux:[92,62,36], age:0 };
const PAPI = { peau:[214,160,128], ombre:[140,90,78], cheveux:[226,222,214], meche:[255,255,255], yeux:[70,92,110], age:1 };
// o : {expr, regard:[x,y], chaud, froid, cligne, dos}
function tete(P, o){
  const e=o.expr||"neutre", chaud=o.chaud??.6, froid=o.froid??.4, [rx,ry]=o.regard||[0,0];
  const vieux=P.age>0;
  // cou
  c.fillStyle=linear(0,60,0,200,[[0,col(P.ombre)],[1,col(mix(P.ombre,[30,20,25],.4))]]);
  c.beginPath(); c.moveTo(-46,40); c.lineTo(-50,200); c.lineTo(50,200); c.lineTo(46,40); c.fill();
  // oreilles
  [-1,1].forEach(s=>{ c.fillStyle=col(mix(P.peau,P.ombre,.35)); c.beginPath(); c.moveTo(s*90,-30); c.bezierCurveTo(s*122,-48,s*126,10,s*92,34); c.fill();
    c.strokeStyle=col(P.ombre,.8); c.lineWidth=3; c.beginPath(); c.moveTo(s*96,-22); c.bezierCurveTo(s*114,-30,s*114,6,s*96,20); c.stroke(); });
  if(o.dos){ // vue de dos : nuque + cheveux
    c.fillStyle=col(P.cheveux); c.beginPath(); c.moveTo(-98,-10); c.bezierCurveTo(-110,-140,110,-140,98,-10); c.bezierCurveTo(100,50,60,80,0,84); c.bezierCurveTo(-60,80,-100,50,-98,-10); c.fill();
    c.strokeStyle=col(P.meche,.5); c.lineWidth=3; for(let i=0;i<26;i++){ const a=-PI+i/25*PI; c.beginPath(); c.moveTo(Math.cos(a)*20,-120+Math.abs(Math.sin(a))*8);
      c.quadraticCurveTo(Math.cos(a)*90,-60,Math.cos(a)*(70+i%3*10),40+(i%4)*10); c.stroke(); }
    c.fillStyle=radial(70,-30,10,150,[[0,"rgba(255,170,90,.25)"],[1,"rgba(0,0,0,0)"]]); c.fill();
    return;
  }
  // visage
  const vis=new Path2D(); vis.moveTo(0,-128); vis.bezierCurveTo(74,-128,100,-82,97,-18);
  vieux ? vis.bezierCurveTo(96,52,70,112,0,122) : vis.bezierCurveTo(95,44,62,104,0,118);
  vieux ? vis.bezierCurveTo(-70,112,-96,52,-97,-18) : vis.bezierCurveTo(-62,104,-95,44,-97,-18);
  vis.bezierCurveTo(-100,-82,-74,-128,0,-128);
  c.fillStyle=col(P.peau); c.fill(vis);
  c.save(); c.clip(vis);
  c.fillStyle=radial(-10,-30,20,170,[[0,"rgba(255,235,215,.25)"],[.7,"rgba(0,0,0,0)"],[1,col(P.ombre,.6)]]); c.fillRect(-130,-140,260,280);
  c.fillStyle=linear(-100,0,100,0,[[0,`rgba(40,70,140,${.55*froid})`],[.45,"rgba(0,0,0,0)"],[.6,"rgba(0,0,0,0)"],[1,`rgba(255,140,60,${.45*chaud})`]]); c.fillRect(-130,-140,260,280);
  c.globalCompositeOperation="multiply"; c.globalAlpha=.6; c.drawImage(peau,-130,-140,260,280); c.globalAlpha=1; c.globalCompositeOperation="source-over";
  // joues
  c.fillStyle=radial(-55,35,0,40,[[0,"rgba(220,90,80,.22)"],[1,"rgba(220,90,80,0)"]]); c.fillRect(-100,-10,90,90);
  c.fillStyle=radial(55,35,0,40,[[0,"rgba(220,90,80,.22)"],[1,"rgba(220,90,80,0)"]]); c.fillRect(10,-10,90,90);
  // ombre sous les arcades
  c.fillStyle=radial(-38,-18,0,44,[[0,col(P.ombre,.0)],[.6,col(P.ombre,.0)],[1,col(P.ombre,.0)]]);
  [-38,38].forEach(x=>{ c.fillStyle=radial(x,-20,0,40,[[0,col(P.ombre,.35)],[1,col(P.ombre,0)]]); c.fillRect(x-45,-60,90,80); });
  // rides du grand-père
  if(vieux){ c.strokeStyle=col(P.ombre,.55); c.lineWidth=2.5; c.lineCap="round";
    [[-60,-62,60,-62,-70],[-50,-50,50,-50,-58],[-56,-40,56,-40,-46]].forEach(([a,b,cc,d,m])=>{ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo(0,m,cc,d); c.stroke(); });
    [-1,1].forEach(s=>{ c.beginPath(); c.moveTo(s*62,-6); c.lineTo(s*80,-14); c.moveTo(s*62,0); c.lineTo(s*82,2); c.moveTo(s*60,6); c.lineTo(s*78,16); c.stroke();
      c.beginPath(); c.moveTo(s*28,26); c.quadraticCurveTo(s*50,60,s*44,86); c.stroke(); }); }
  c.restore();
  // yeux
  const peur = e==="peur"||e==="terreur", big = e==="terreur"?1.25:(e==="peur"?1.12:1), cl=o.cligne||0;
  [-1,1].forEach(s=>{ const x=s*38, y=-12;
    c.save(); const oeil=new Path2D(); oeil.moveTo(x-25*big,y); oeil.bezierCurveTo(x-12,y-17*big*(1-cl),x+12,y-17*big*(1-cl),x+25*big,y+(vieux?2:0)); oeil.bezierCurveTo(x+12,y+12*big*(1-cl),x-12,y+12*big*(1-cl),x-25*big,y);
    c.fillStyle="#f2ebe2"; c.fill(oeil); c.clip(oeil);
    const ir = peur? 8.5 : 10.5, ix=x+rx*9, iy=y+ry*5;
    c.fillStyle=radial(ix,iy,1,ir,[[0,col(mix(P.yeux,[255,255,255],.2))],[.75,col(P.yeux)],[1,"#1a1210"]]); ell(ix,iy,ir,ir); c.fill();
    c.fillStyle="#080606"; ell(ix,iy,peur?3:4.6,peur?3:4.6); c.fill();
    c.fillStyle="rgba(255,255,255,.9)"; ell(ix-3,iy-4,2.6,2.6); c.fill();
    c.fillStyle="rgba(60,30,30,.25)"; c.fillRect(x-30,y-20,60,8); c.restore();
    // paupière + cils
    c.strokeStyle="#241614"; c.lineWidth=4.5; c.lineCap="round"; c.beginPath(); c.moveTo(x-26*big,y+1); c.bezierCurveTo(x-12,y-18*big*(1-cl),x+12,y-18*big*(1-cl),x+26*big,y); c.stroke();
    c.strokeStyle=col(P.ombre,.7); c.lineWidth=2; c.beginPath(); c.moveTo(x-22,y-14*big-6); c.bezierCurveTo(x-8,y-26*big,x+10,y-26*big,x+22,y-14*big-4); c.stroke();
    if(vieux||peur){ c.strokeStyle=col(P.ombre,.5); c.beginPath(); c.moveTo(x-18,y+14*big); c.quadraticCurveTo(x,y+20*big,x+18,y+13*big); c.stroke(); }
  });
  // sourcils
  c.strokeStyle=vieux?"#e8e2d8":col(P.cheveux); c.lineWidth=vieux?11:9; c.lineCap="round";
  [-1,1].forEach(s=>{ let inY=-42, outY=-46;
    if(e==="moque"&&s>0){ inY=-50; outY=-60; } if(peur){ inY=-56; outY=-46; } if(e==="severe"){ inY=-34; outY=-48; }
    c.beginPath(); c.moveTo(s*14,inY); c.quadraticCurveTo(s*40,Math.min(inY,outY)-8,s*64,outY); c.stroke();
    if(vieux){ c.lineWidth=3; for(let k=0;k<7;k++){ c.beginPath(); c.moveTo(s*(16+k*7),inY+(outY-inY)*k/7-2); c.lineTo(s*(22+k*7),inY+(outY-inY)*k/7-10); c.stroke(); } c.lineWidth=11; } });
  // nez
  c.strokeStyle=col(P.ombre,.75); c.lineWidth=3.5; c.beginPath(); c.moveTo(-8,-6); c.bezierCurveTo(-12,14,-16,30,-18,38); c.stroke();
  c.fillStyle=col(P.ombre,.45); ell(-12,42,10,5); c.fill(); ell(14,42,10,5); c.fill();
  c.strokeStyle=col(P.ombre,.85); c.beginPath(); c.moveTo(-22,36); c.quadraticCurveTo(0,52,22,36); c.stroke();
  c.fillStyle="rgba(255,240,225,.35)"; ell(4,24,5,12); c.fill();
  // bouche
  c.lineCap="round";
  if(e==="moque"){ c.strokeStyle="#7a3a34"; c.lineWidth=5; c.beginPath(); c.moveTo(-30,72); c.quadraticCurveTo(0,78,34,62); c.stroke(); c.lineWidth=2.5; c.beginPath(); c.moveTo(34,62); c.lineTo(40,58); c.stroke(); }
  else if(peur){ const ow = e==="terreur"?24:16, oh=e==="terreur"?20:11; c.fillStyle="#2a0e0e"; ell(0,76,ow,oh); c.fill(); c.fillStyle="#efe6dc"; c.fillRect(-ow*.7,76-oh,ow*1.4,oh*.35); c.strokeStyle="#8a4a42"; c.lineWidth=3; ell(0,76,ow,oh); c.stroke(); }
  else if(e==="chuchote"){ c.fillStyle="#3a1512"; ell(0,76,12,5); c.fill(); c.strokeStyle="#8a4a42"; c.lineWidth=3; ell(0,76,13,6); c.stroke(); }
  else if(e==="severe"){ c.strokeStyle="#6a3430"; c.lineWidth=5; c.beginPath(); c.moveTo(-28,78); c.quadraticCurveTo(0,72,28,78); c.stroke(); }
  else { c.strokeStyle="#7a3a34"; c.lineWidth=5; c.beginPath(); c.moveTo(-26,74); c.quadraticCurveTo(0,80,26,74); c.stroke(); }
  if(!vieux){ c.strokeStyle=col(P.ombre,.5); c.lineWidth=2.5; c.beginPath(); c.moveTo(-14,96); c.quadraticCurveTo(0,102,14,96); c.stroke(); }
  // barbe / moustache du grand-père
  if(vieux){
    c.fillStyle="#ebe6dc"; c.beginPath(); c.moveTo(-86,30); c.bezierCurveTo(-88,110,-40,150,0,152); c.bezierCurveTo(40,150,88,110,86,30); c.bezierCurveTo(70,74,40,92,0,92); c.bezierCurveTo(-40,92,-70,74,-86,30); c.fill();
    c.strokeStyle="rgba(150,140,130,.6)"; c.lineWidth=2; for(let i=0;i<40;i++){ const x=-80+i*4; c.beginPath(); c.moveTo(x,60+Math.abs(x)*.2); c.quadraticCurveTo(x*.9,110,x*.6,140-Math.abs(x)*.3); c.stroke(); }
    c.fillStyle="#f3efe7"; c.beginPath(); c.moveTo(-6,56); c.bezierCurveTo(-30,48,-58,60,-62,82); c.bezierCurveTo(-40,70,-20,72,0,70); c.bezierCurveTo(20,72,40,70,62,82); c.bezierCurveTo(58,60,30,48,6,56); c.fill();
    if(e==="chuchote"||e==="severe"){ c.fillStyle="#3a1512"; ell(0,84,e==="chuchote"?12:16,4); c.fill(); }
    c.fillStyle="linear"; c.fillStyle=linear(0,40,0,150,[[0,"rgba(0,0,0,0)"],[1,"rgba(40,50,80,.35)"]]); c.beginPath(); c.moveTo(-86,30); c.bezierCurveTo(-88,110,-40,150,0,152); c.bezierCurveTo(40,150,88,110,86,30); c.fill();
  }
  // cheveux
  if(!vieux){
    c.fillStyle=col(P.cheveux); c.beginPath(); c.moveTo(-104,-10);
    c.bezierCurveTo(-120,-120,-60,-170,10,-162); c.bezierCurveTo(80,-160,124,-110,104,-14);
    c.lineTo(94,-54); c.quadraticCurveTo(80,-64,74,-80); c.quadraticCurveTo(60,-70,44,-82); c.quadraticCurveTo(30,-60,6,-84); c.quadraticCurveTo(-10,-56,-30,-80);
    c.quadraticCurveTo(-46,-60,-62,-76); c.quadraticCurveTo(-78,-58,-92,-60); c.closePath(); c.fill();
    c.strokeStyle=col(P.meche,.7); c.lineWidth=3; c.lineCap="round";
    for(let i=0;i<16;i++){ const x=-90+i*12; c.beginPath(); c.moveTo(x*.6,-150+Math.abs(x)*.25); c.quadraticCurveTo(x*.95,-120,x+(i%2?6:-6),-78-(i%3)*4); c.stroke(); }
    c.fillStyle="rgba(255,160,90,.18)"; c.beginPath(); c.moveTo(60,-150); c.quadraticCurveTo(110,-120,104,-20); c.lineTo(90,-60); c.quadraticCurveTo(90,-120,60,-150); c.fill();
  } else {
    c.fillStyle="#e4dfd6"; [-1,1].forEach(s=>{ c.beginPath(); c.moveTo(s*94,-20); c.bezierCurveTo(s*112,-70,s*96,-104,s*70,-112); c.bezierCurveTo(s*96,-80,s*92,-50,s*100,8); c.fill();
      c.strokeStyle="rgba(160,150,140,.6)"; c.lineWidth=2; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(s*(72+k*4),-108+k*8); c.quadraticCurveTo(s*108,-60+k*4,s*(96+k),-10+k*3); c.stroke(); } });
    c.strokeStyle="rgba(240,236,228,.7)"; c.lineWidth=2; for(let i=0;i<10;i++){ c.beginPath(); c.moveTo(-40+i*8,-126); c.quadraticCurveTo(-30+i*8,-140,-20+i*9,-128); c.stroke(); }
    // lunettes rondes
    c.strokeStyle="#5a4a3a"; c.lineWidth=4; [-1,1].forEach(s=>{ ell(s*38,-10,30,26); c.stroke(); c.fillStyle="rgba(200,220,255,.12)"; c.fill();
      c.strokeStyle="rgba(255,255,255,.5)"; c.lineWidth=2; c.beginPath(); c.arc(s*38,-10,22,-2.6,-1.9); c.stroke(); c.strokeStyle="#5a4a3a"; c.lineWidth=4; });
    c.beginPath(); c.moveTo(-8,-12); c.quadraticCurveTo(0,-18,8,-12); c.moveTo(-68,-14); c.lineTo(-96,-22); c.moveTo(68,-14); c.lineTo(96,-22); c.stroke();
  }
}
// buste : vêtements sous la tête. type "sweat" (Noah) ou "gilet" (grand-père)
function buste(type, chaud=.6, froid=.4){
  if(type==="sweat"){
    c.fillStyle=linear(-300,0,300,0,[[0,"#1e2a32"],[.5,"#36474f"],[1,"#2c3a40"]]);
    c.beginPath(); c.moveTo(-60,150); c.bezierCurveTo(-200,170,-300,220,-330,420); c.lineTo(-340,700); c.lineTo(340,700); c.lineTo(330,420); c.bezierCurveTo(300,220,200,170,60,150); c.fill();
    // capuche autour du cou
    c.fillStyle="#2a3840"; c.beginPath(); c.moveTo(-120,130); c.bezierCurveTo(-150,220,-70,250,0,250); c.bezierCurveTo(70,250,150,220,120,130); c.bezierCurveTo(90,190,-90,190,-120,130); c.fill();
    c.strokeStyle="rgba(0,0,0,.35)"; c.lineWidth=4; c.beginPath(); c.moveTo(-100,170); c.bezierCurveTo(-80,215,80,215,100,170); c.stroke();
    c.strokeStyle="#c9c2b6"; c.lineWidth=6; c.lineCap="round"; c.beginPath(); c.moveTo(-28,240); c.quadraticCurveTo(-34,300,-26,350); c.moveTo(28,240); c.quadraticCurveTo(36,300,30,346); c.stroke();
    c.fillStyle="#9a9284"; c.fillRect(-32,346,10,14); c.fillRect(25,342,10,14);
    c.strokeStyle="rgba(0,0,0,.3)"; c.lineWidth=3; [[-220,320,-180,560],[210,330,180,580],[-90,420,-110,640]].forEach(([a,b,cc,d])=>{ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo((a+cc)/2+20,(b+d)/2,cc,d); c.stroke(); });
  } else {
    c.fillStyle="#d9d2c4"; c.beginPath(); c.moveTo(-70,150); c.lineTo(0,260); c.lineTo(70,150); c.fill();             // chemise
    c.fillStyle=linear(-300,0,300,0,[[0,"#3a2a22"],[.5,"#6a4a36"],[1,"#4a3428"]]);
    c.beginPath(); c.moveTo(-60,150); c.bezierCurveTo(-210,170,-300,230,-330,430); c.lineTo(-340,700); c.lineTo(-20,700); c.lineTo(-30,330); c.lineTo(-60,150); c.fill();
    c.beginPath(); c.moveTo(60,150); c.bezierCurveTo(210,170,300,230,330,430); c.lineTo(340,700); c.lineTo(20,700); c.lineTo(30,330); c.lineTo(60,150); c.fill();
    c.strokeStyle="rgba(0,0,0,.25)"; c.lineWidth=2; for(let y=200;y<700;y+=14){ c.beginPath(); c.moveTo(-330,y+40); c.lineTo(-40,y); c.moveTo(330,y+40); c.lineTo(40,y); c.stroke(); }
    c.fillStyle="#2a1c16"; [380,470,560,650].forEach(y=>{ ell(14,y,9,9); c.fill(); });
  }
  c.fillStyle=linear(-340,0,340,0,[[0,`rgba(40,70,140,${.4*froid})`],[.5,"rgba(0,0,0,0)"],[1,`rgba(255,140,60,${.3*chaud})`]]);
  c.fillRect(-340,140,680,560);
}
function personnage(P, type, x, y, s, o){ c.save(); c.translate(x,y); c.scale(s,s); if(o.rot) c.rotate(o.rot); buste(type,o.chaud,o.froid); tete(P,o); c.restore(); }

// Noah en pied (arrivée) : unités, pieds à y=0, tête vers -900
function noahEnPied(x,y,s,marche,t){
  c.save(); c.translate(x,y); c.scale(s,s);
  const ph=marche*Math.sin(t*6.5), sw=ph*22;
  // jambes (jean)
  c.fillStyle="#2b3a55"; [[-40,sw],[40,-sw]].forEach(([dx,a])=>{ c.save(); c.translate(dx,-460); c.rotate(a*PI/180*.8); c.beginPath(); c.moveTo(-34,0); c.lineTo(34,0); c.lineTo(26,430); c.lineTo(-28,430); c.fill();
    c.fillStyle="#e8e2d8"; c.beginPath(); c.roundRect(-34,420,78,40,16); c.fill(); c.fillStyle="#2b3a55"; c.restore(); });
  // sac à dos
  c.fillStyle="#7a2e22"; c.beginPath(); c.roundRect(-150,-800,90,300,30); c.fill();
  // corps (sweat)
  c.fillStyle=linear(-140,0,140,0,[[0,"#1e2a32"],[.5,"#3a4c55"],[1,"#2a3840"]]); c.beginPath(); c.moveTo(-130,-470); c.lineTo(-140,-760); c.quadraticCurveTo(0,-830,140,-760); c.lineTo(130,-470); c.fill();
  c.strokeStyle="#c03a2a"; c.lineWidth=16; c.beginPath(); c.moveTo(-100,-790); c.lineTo(-90,-560); c.stroke();
  // bras
  c.fillStyle="#2c3a42"; [[-1,-sw],[1,sw]].forEach(([si,a])=>{ c.save(); c.translate(si*130,-760); c.rotate((a*.9)*PI/180); c.beginPath(); c.roundRect(-30,0,60,320,28); c.fill();
    c.fillStyle="#e2aa86"; ell(0,335,26,30); c.fill(); c.fillStyle="#2c3a42"; c.restore(); });
  c.save(); c.translate(0,-930); c.scale(.92,.92); tete(NOAH,{expr:"neutre",regard:[-.6,0],chaud:.7,froid:.3}); c.restore();
  c.restore();
}

// ---------- la créature ----------
// pieds à y=0, haut du crâne à -1000 (≈ 3 m). o : {mode:'ombre'|'detail', phase, tilt, yeux, souffle}
function creatureCorps(o, t){
  const ombre=o.mode!=="detail", ph=o.phase||0, sway=Math.sin(t*1.3)*.02;
  const PEAU = ombre?"#06080e":"#b8b5a6", OS="#d8d4c4";
  c.save(); c.rotate(sway*.3);
  // linceul arrière
  c.fillStyle=ombre?"#030408":"#14110f";
  c.beginPath(); c.moveTo(-150,-820); for(let i=0;i<=14;i++){ const x=-170+i*340/14, y=-300+((i*37)%7)*22+Math.sin(t*1.7+i)*14; c.lineTo(x+Math.sin(t+i)*8,y); } c.lineTo(150,-820); c.fill();
  // jambes : longues, genoux saillants, marche
  [[-1,0],[1,PI]].forEach(([s,d])=>{ const a=Math.sin(ph+d)*.32, k=Math.max(0,Math.cos(ph+d))*.5;
    c.save(); c.translate(s*48,-470); c.rotate(a);
    c.strokeStyle=PEAU; c.lineCap="round"; c.lineWidth=40; c.beginPath(); c.moveTo(0,0); c.lineTo(0,240); c.stroke();
    c.translate(0,240); c.rotate(-a*.4+k); c.lineWidth=28; c.beginPath(); c.moveTo(0,0); c.lineTo(0,220); c.stroke();
    if(!ombre){ c.fillStyle=OS; ell(0,0,20,24); c.fill(); }
    c.translate(0,220); c.rotate(-k*.8); c.fillStyle=PEAU; c.beginPath(); c.moveTo(-12,-6); c.lineTo(60*s+10,8); c.lineTo(66*s,16); c.lineTo(-14,14); c.fill();
    c.restore(); });
  // torse décharné
  const torse=new Path2D(); torse.moveTo(-60,-470); torse.bezierCurveTo(-70,-560,-130,-700,-150,-800); torse.quadraticCurveTo(0,-850,150,-800); torse.bezierCurveTo(130,-700,70,-560,60,-470); torse.closePath();
  c.fillStyle=ombre?PEAU:linear(-150,0,150,0,[[0,"#6e6a5e"],[.5,"#c8c4b4"],[1,"#7a7568"]]); c.fill(torse);
  if(!ombre){ c.save(); c.clip(torse); c.globalCompositeOperation="multiply"; c.drawImage(peau,-160,-860,320,400); c.globalCompositeOperation="source-over";
    c.strokeStyle="rgba(40,36,34,.55)"; c.lineWidth=5; for(let i=0;i<7;i++){ const y=-760+i*34; c.beginPath(); c.moveTo(-6,y); c.bezierCurveTo(-60,y+6,-110,y+20,-130+i*8,y+44); c.moveTo(6,y); c.bezierCurveTo(60,y+6,110,y+20,130-i*8,y+44); c.stroke(); }
    c.strokeStyle="rgba(255,250,230,.25)"; c.lineWidth=3; for(let i=0;i<7;i++){ const y=-770+i*34; c.beginPath(); c.moveTo(-10,y); c.bezierCurveTo(-60,y+4,-100,y+16,-120+i*8,y+38); c.stroke(); }
    c.fillStyle="rgba(30,26,24,.5)"; ell(0,-520,40,60); c.fill(); c.restore(); }
  // bras démesurés (jusqu'aux genoux), doigts-griffes
  [-1,1].forEach(s=>{ const a=.08*s+Math.sin(ph+(s>0?0:PI))*.12*(o.marche?1:0) + (o.bras?.[s>0?1:0]||0);
    c.save(); c.translate(s*150,-790); c.rotate(a);
    c.strokeStyle=PEAU; c.lineCap="round"; c.lineWidth=30; c.beginPath(); c.moveTo(0,0); c.lineTo(s*10,330); c.stroke();
    c.translate(s*10,330); c.rotate(-s*.06); c.lineWidth=22; c.beginPath(); c.moveTo(0,0); c.lineTo(0,300); c.stroke();
    if(!ombre){ c.fillStyle=OS; ell(0,0,16,18); c.fill(); }
    c.translate(0,300); c.fillStyle=PEAU; ell(0,10,26,34); c.fill();
    for(let f=0;f<4;f++){ const fa=(f-1.5)*.16+Math.sin(t*2+f)*.04; c.save(); c.rotate(fa); c.strokeStyle=PEAU; c.lineWidth=8; c.beginPath(); c.moveTo((f-1.5)*10,20); c.quadraticCurveTo((f-1.5)*16,110,(f-1.5)*10+s*8,170); c.stroke();
      c.fillStyle=ombre?"#000":"#2a2420"; c.beginPath(); c.moveTo((f-1.5)*10+s*8-4,166); c.lineTo((f-1.5)*10+s*12,210); c.lineTo((f-1.5)*10+s*8+4,166); c.fill(); c.restore(); }
    c.restore(); });
  // lambeaux de tissu sur les épaules
  c.fillStyle=ombre?"#020306":"#1a1614";
  for(let i=0;i<9;i++){ const x=-160+i*40, L=160+((i*53)%5)*40, w=Math.sin(t*1.9+i*1.3)*16; c.beginPath(); c.moveTo(x-14,-830); c.lineTo(x+22,-830); c.quadraticCurveTo(x+18+w,-830+L*.6,x+6+w*1.6,-830+L); c.lineTo(x-2+w*1.4,-830+L-24); c.lineTo(x-10+w,-830+L+10); c.quadraticCurveTo(x-16+w*.5,-830+L*.5,x-14,-830); c.fill(); }
  // cou + tête
  c.save(); c.translate(0,-830); c.rotate((o.tilt||0)+Math.sin(t*.9)*.02);
  c.strokeStyle=PEAU; c.lineWidth=34; c.beginPath(); c.moveTo(0,0); c.lineTo(6,-50); c.stroke();
  const crane=new Path2D(); crane.moveTo(0,-180); crane.bezierCurveTo(58,-180,66,-120,58,-80); crane.bezierCurveTo(52,-40,26,-20,6,-12); crane.bezierCurveTo(-26,-20,-52,-40,-58,-80); crane.bezierCurveTo(-66,-120,-58,-180,0,-180);
  c.fillStyle=ombre?PEAU:linear(-60,0,60,0,[[0,"#8a867a"],[.5,"#dcd8c8"],[1,"#8e897c"]]); c.fill(crane);
  if(!ombre){ c.save(); c.clip(crane); c.globalCompositeOperation="multiply"; c.drawImage(peau,-70,-190,140,190); c.restore();
    c.fillStyle="#000"; ell(-22,-100,15,20,.2); c.fill(); ell(22,-100,15,20,-.2); c.fill();
    c.strokeStyle="#1a0d0a"; c.lineWidth=3; c.beginPath(); c.moveTo(-36,-46); c.quadraticCurveTo(0,-34,36,-46); c.stroke();
    c.fillStyle="#e8e2d0"; for(let i=-6;i<=6;i++){ c.beginPath(); c.moveTo(i*5.4-2,-44+Math.abs(i)*.6); c.lineTo(i*5.4,-34+Math.abs(i)*.4); c.lineTo(i*5.4+2,-44+Math.abs(i)*.6); c.fill(); } }
  // cheveux filandreux
  c.strokeStyle=ombre?"#010204":"#0a0908"; c.lineWidth=4; c.lineCap="round";
  for(let i=0;i<34;i++){ const x=-56+i*3.4, L=160+((i*29)%7)*30, w=Math.sin(t*1.4+i*.7)*10; c.beginPath(); c.moveTo(x*.7,-176+Math.abs(x)*.3); c.bezierCurveTo(x*1.2,-120,x*1.4+w,-40,x*1.3+w*1.5,-176+L); c.stroke(); }
  // yeux luminescents
  const y=o.yeux??1; if(y>0){ [-22,22].forEach(ex=>{ glow(ex,-100,46,"rgba(255,60,40,.9)",y*.8); c.fillStyle=`rgba(255,240,230,${y})`; ell(ex,-100,4,4); c.fill(); }); }
  c.restore();
  c.restore();
}
// liseré de lumière (contre-jour) appliqué à la silhouette : dessine deux fois, décalée et éclaircie
function creatureContreJour(x,y,s,o,t,couleur="rgba(150,180,230,.55)"){
  c.save(); c.translate(x,y); c.scale(s,s);
  const k=mk(1,1); // pas de canvas intermédiaire : on simule le liseré par un trait lumineux sous la silhouette
  c.save(); c.translate(6,0); c.filter="blur(3px)"; c.globalCompositeOperation="lighter";
  c.globalAlpha=.6; creatureCorps(Object.assign({},o,{mode:"ombre",yeux:0}),t); c.restore();
  creatureCorps(o,t); c.restore();
}

// visage de la créature en très gros plan. Unités : crâne ≈ 600 de haut, centré en 0,0. o : {yeux, bouche, tilt}
function creatureVisage(o, t, lum=1){
  c.save(); c.rotate((o.tilt||0)+Math.sin(t*.7)*.015);
  // masse de cheveux noirs, mouillés, derrière la tête
  const sw=k=>Math.sin(t*1.1+k)*14;
  c.fillStyle="#040404"; c.beginPath(); c.moveTo(0,-350); c.bezierCurveTo(-200,-350,-250,-150,-250,100); c.bezierCurveTo(-260,350,-230+sw(1),560,-200+sw(2),760);
  c.lineTo(200+sw(3),760); c.bezierCurveTo(230+sw(4),560,260,350,250,100); c.bezierCurveTo(250,-150,200,-350,0,-350); c.fill();
  c.lineCap="round"; for(let i=0;i<60;i++){ const x=-240+i*8, a=.10+((i*13)%7)*.03; c.strokeStyle=`rgba(90,100,120,${a})`; c.lineWidth=1.5+((i*7)%3);
    c.beginPath(); c.moveTo(x*.3,-340); c.bezierCurveTo(x*1.05,-150,x*1.1+sw(i),300,x*.95+sw(i)*1.6,700+((i*31)%9)*12); c.stroke(); }
  // crâne allongé
  const v=new Path2D(); v.moveTo(0,-330); v.bezierCurveTo(140,-330,175,-210,168,-90); v.bezierCurveTo(162,10,140,60,128,120);
  v.bezierCurveTo(110,220,60,320,0,340); v.bezierCurveTo(-60,320,-110,220,-128,120); v.bezierCurveTo(-140,60,-162,10,-168,-90); v.bezierCurveTo(-175,-210,-140,-330,0,-330);
  c.fillStyle=linear(-170,0,170,0,[[0,"#5c5a52"],[.35,"#bdb9a8"],[.55,"#d6d2c0"],[1,"#6a675d"]]); c.fill(v);
  c.save(); c.clip(v);
  c.globalCompositeOperation="multiply"; c.drawImage(peau,-200,-340,400,700); c.drawImage(peau,-200,-340,400,700); c.globalCompositeOperation="source-over";
  // joues creusées, tempes
  [-1,1].forEach(s=>{ c.fillStyle=radial(s*110,60,0,110,[[0,"rgba(20,22,26,.75)"],[1,"rgba(20,22,26,0)"]]); c.fillRect(s*110-120,-60,240,240);
    c.fillStyle=radial(s*150,-150,0,90,[[0,"rgba(20,22,26,.55)"],[1,"rgba(20,22,26,0)"]]); c.fillRect(s*150-100,-250,200,200);
    c.fillStyle=radial(s*96,-10,0,40,[[0,"rgba(255,250,235,.35)"],[1,"rgba(255,250,235,0)"]]); c.fillRect(s*96-50,-60,100,100); }); // pommettes saillantes
  // orbites profondes
  [-1,1].forEach(s=>{ c.fillStyle=radial(s*62,-110,0,82,[[0,"#000"],[.55,"#050404"],[1,"rgba(10,8,8,0)"]]); ell(s*62,-110,80,74,s*.25); c.fill(); });
  // front plissé
  c.strokeStyle="rgba(30,28,26,.22)"; c.lineWidth=2.5; [[-70,-238,-10,-250,60,-236],[-50,-218,10,-226,74,-214],[-84,-200,-20,-210,30,-202]].forEach(([a,b,cx2,cy2,d,e])=>{ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo(cx2,cy2,d,e); c.stroke(); });
  c.restore();
  // yeux : pupilles minuscules qui s'allument
  const y=o.yeux??1;
  [-1,1].forEach(s=>{ const ex=s*60, ey=-108;
    glow(ex,ey,52,"rgba(255,30,10,.9)",y*.75);
    const px=ex+(o.regard||0)*7; c.fillStyle=`rgba(255,90,60,${y})`; ell(px,ey,6,8); c.fill();
    c.fillStyle=`rgba(255,245,235,${y})`; ell(px,ey,2.6,3.4); c.fill(); });
  // nez : deux fentes
  c.fillStyle="#120c0a"; [-1,1].forEach(s=>{ c.beginPath(); c.moveTo(s*8,-10); c.quadraticCurveTo(s*22,20,s*14,40); c.quadraticCurveTo(s*6,24,s*8,-10); c.fill(); });
  // bouche : sourire trop large, aiguilles
  const ouv=o.bouche??.2;
  const lb=new Path2D(); lb.moveTo(-132,120); lb.bezierCurveTo(-80,150,80,150,132,120); lb.bezierCurveTo(90,170+ouv*90,-90,170+ouv*90,-132,120);
  c.fillStyle="#0a0303"; c.fill(lb);
  c.save(); c.clip(lb); c.fillStyle=radial(0,160,0,140,[[0,"#3a0606"],[1,"#050101"]]); c.fillRect(-140,100,280,200);
  c.fillStyle="#e2dccb"; for(let i=-14;i<=14;i++){ const x=i*9, yt=128+Math.pow(Math.abs(i)/14,2)*-6, L=16+(i%3===0?10:0);
    c.beginPath(); c.moveTo(x-3.5,yt-4); c.lineTo(x+(i%2?1:-1),yt+L); c.lineTo(x+3.5,yt-4); c.fill();
    const yb=160+ouv*80-Math.pow(Math.abs(i)/14,2)*30; c.beginPath(); c.moveTo(x-3.5,yb+4); c.lineTo(x,yb-L*.9); c.lineTo(x+3.5,yb+4); c.fill(); }
  c.fillStyle="rgba(0,0,0,.35)"; c.fillRect(-140,100,280,40); c.restore();
  c.strokeStyle="#3a2420"; c.lineWidth=4; c.stroke(lb);
  // commissures qui se fendent jusqu'aux joues
  c.strokeStyle="rgba(60,20,18,.8)"; c.lineWidth=3; [-1,1].forEach(s=>{ c.beginPath(); c.moveTo(s*132,120); c.quadraticCurveTo(s*150,100,s*156,70); c.stroke(); });
  // rideaux de cheveux qui encadrent le visage (raie au milieu)
  [-1,1].forEach(si=>{ const w=sw(si*2);
    c.fillStyle="#050505"; c.beginPath(); c.moveTo(0,-336); c.bezierCurveTo(si*120,-345,si*178,-250,si*170,-120);
    c.bezierCurveTo(si*160,40,si*150+w,300,si*175+w*1.5,720); c.lineTo(si*250+w,720); c.bezierCurveTo(si*270,300,si*262,-150,si*200,-290); c.bezierCurveTo(si*150,-360,si*40,-360,0,-336); c.fill();
    for(let k=0;k<22;k++){ const off=k*4; c.strokeStyle=`rgba(120,130,150,${.06+((k*11)%5)*.035})`; c.lineWidth=1.2+(k%3)*.8;
      c.beginPath(); c.moveTo(si*(8+k*2),-334); c.bezierCurveTo(si*(110+off),-330,si*(170+off*.5),-220,si*(165+off*.6),-100); c.bezierCurveTo(si*(156+off*.6),60,si*(150+off)+w,320,si*(180+off)+w*1.5,720); c.stroke(); } });
  [[-30,-330,-92,-10,3],[34,-330,112,160,2.4],[-60,-326,-126,240,2]].forEach(([x0,y0,x1,y1,lw],k)=>{
    const w=sw(k*1.7); c.strokeStyle="rgba(6,6,6,.85)"; c.lineWidth=lw; c.beginPath(); c.moveTo(x0,y0);
    c.bezierCurveTo(x0+(x1-x0)*.6+w+20,y0+90,x0+(x1-x0)*.2-w-24,(y0+y1)*.55,x1+w*1.4,y1); c.stroke(); });
  c.strokeStyle="rgba(255,250,235,.22)"; c.lineWidth=5; [-1,1].forEach(s2=>{ c.beginPath(); c.moveTo(s2*18,-176); c.quadraticCurveTo(s2*70,-196,s2*128,-160); c.stroke(); });
  c.strokeStyle="rgba(20,20,22,.45)"; c.lineWidth=6; [-1,1].forEach(s2=>{ c.beginPath(); c.moveTo(s2*128,140); c.quadraticCurveTo(s2*92,280,s2*20,330); c.stroke(); });
  c.save(); c.clip(v); c.globalCompositeOperation="lighter";
  c.fillStyle=linear(-170,0,-90,0,[[0,"rgba(110,150,220,.45)"],[1,"rgba(110,150,220,0)"]]); c.fillRect(-180,-340,100,700);
  c.fillStyle=linear(0,340,0,150,[[0,"rgba(255,110,50,.22)"],[1,"rgba(255,110,50,0)"]]); c.fillRect(-180,150,360,200); c.restore();
  // éclairage global (lum)
  c.restore();
}

// ---------- décor : la rue de Valombre en perspective ----------
const MAISONS = (()=>{ const r=rng(42), out=[]; [-1,1].forEach(s=>{ let z=3.5; while(z<46){ const L=4+r()*4, h=5+r()*3.5;
  out.push({s,z0:z,z1:z+L,h,tint:r(),fen:[...Array(6)].map(()=>r()<.55),poutres:r()<.6,chem:r()<.5?r():-1}); z+=L+.05; } }); return out; })();
function rue(t, o){
  const f=o.f||560, vx=540+(o.dx||0), vy=o.vy||980, ch=o.camH||1.7, nuit=o.nuit??1;
  const P=(X,Y,Z)=>[vx+X*f/Z, vy-(Y-ch)*f/Z];
  // sol
  c.fillStyle=linear(0,vy,0,H,[[0,col(mix([60,40,40],[14,18,28],nuit))],[1,col(mix([110,80,60],[24,28,38],nuit))]]);
  c.fillRect(0,vy-4,W,H-vy+4);
  // pavés
  for(let z=2.2; z<30; z*=1.07){ const z2=z*1.07, [,y1]=P(0,0,z), [,y2]=P(0,0,z2); const hh=y1-y2; if(hh<1.2) break; const n=Math.ceil(8/ (0.55));
    for(let i=0;i<=n;i++){ const X=-4+i*0.55+((Math.round(z*10)%2)?.27:0); const [x1]=P(X,0,(z+z2)/2); const [x2]=P(X+.5,0,(z+z2)/2);
      const v=(Math.sin(i*12.9+z*78.2)*.5+.5); c.fillStyle=col(mix(mix([120,90,70],[40,46,60],nuit),mix([90,70,56],[22,26,36],nuit),v));
      c.beginPath(); c.roundRect(x1+1,y2+1,Math.max(1,x2-x1-2),Math.max(1,hh-2),Math.min(6,hh*.3)); c.fill(); } }
  // reflet humide de la lampe
  // fond de rue : église
  const [ex1,ey1]=P(-5,0,48), [ex2]=P(5,0,48), [,ey2]=P(0,9,48), [,eyc]=P(0,16,48), [cx]=P(0,0,48);
  c.fillStyle=col(mix([70,50,55],[18,22,34],nuit)); c.fillRect(ex1,ey2,ex2-ex1,ey1-ey2);
  c.beginPath(); c.moveTo(cx-14,ey2); c.lineTo(cx,eyc); c.lineTo(cx+14,ey2); c.fill(); c.fillRect(cx-14,ey2-18,28,18);
  c.fillStyle=nuit>.5?"rgba(255,170,90,.6)":"rgba(255,210,150,.4)"; c.beginPath(); c.arc(cx,ey2+30,8,PI,0); c.fill(); c.fillRect(cx-8,ey2+30,16,16);
  // maisons, de la plus lointaine à la plus proche
  const ordre=[...MAISONS].sort((a,b)=>b.z0-a.z0);
  ordre.forEach((m,mi)=>{ const X=m.s*4, L=[P(X,0,m.z0),P(X,0,m.z1),P(X,m.h,m.z1),P(X,m.h,m.z0)];
    if(L[0][0]<-400&&m.s<0&&L[1][0]<-50) return; if(L[0][0]>W+400&&m.s>0&&L[1][0]>W+50) return;
    const base=mix(mix([196,170,140],[200,190,170],m.tint), [40,48,66], nuit*.82);
    c.fillStyle=col(base); c.beginPath(); L.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.fill();
    // assombrissement avec la profondeur (brume)
    c.fillStyle=col(mix([120,80,70],[16,22,36],nuit), clamp((m.z0-6)/40)*.8); c.fill();
    // toit
    const R=[P(X,m.h,m.z0),P(X,m.h,m.z1),P(X+m.s*2.4,m.h+2.3,m.z1),P(X+m.s*2.4,m.h+2.3,m.z0)];
    c.fillStyle=col(mix([70,40,36],[12,14,22],nuit)); c.beginPath(); R.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.fill();
    c.strokeStyle=col(mix([40,24,22],[6,8,12],nuit)); c.lineWidth=Math.max(1,f/m.z0*.03); c.beginPath(); c.moveTo(...L[3]); c.lineTo(...L[2]); c.stroke();
    if(m.chem>0){ const zc=lerp(m.z0,m.z1,m.chem); const a=P(X+m.s*1.4,m.h+1.3,zc), b=P(X+m.s*1.4,m.h+3.2,zc), w=f/zc*.45; c.fillStyle=col(mix([90,60,50],[16,18,26],nuit)); c.fillRect(a[0]-w/2,b[1],w,a[1]-b[1]); }
    // colombages
    if(m.poutres){ c.strokeStyle=col(mix([70,44,30],[14,14,20],nuit),.9); c.lineWidth=Math.max(1,f/m.z0*.12);
      for(let k=0;k<=4;k++){ const z=lerp(m.z0,m.z1,k/4); c.beginPath(); c.moveTo(...P(X,0,z)); c.lineTo(...P(X,m.h,z)); c.stroke(); }
      [2.6,m.h*.55+1.5].forEach(yy=>{ c.beginPath(); c.moveTo(...P(X,yy,m.z0)); c.lineTo(...P(X,yy,m.z1)); c.stroke(); }); }
    // fenêtres (2 étages × 3) avec volets
    for(let et=0;et<2;et++) for(let k=0;k<3;k++){ const zc=lerp(m.z0,m.z1,(k+.5)/3), yb=et?m.h*.55+.4:1.1, hw=.45, hh=1.25;
      const q=[P(X,yb,zc-hw),P(X,yb,zc+hw),P(X,yb+hh,zc+hw),P(X,yb+hh,zc-hw)];
      const allume=m.fen[et*3+k], idx=mi*6+et*3+k; let ferme = o.volets ? o.volets(idx, m.z0) : 1;
      const lumi = allume ? (o.allume??1) : 0;
      c.fillStyle= lumi>0 ? col(mix([40,30,30],[255,176,90],lumi*(nuit*.7+.3))) : col(mix([50,40,40],[8,10,16],nuit));
      c.beginPath(); q.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.fill();
      if(lumi>0&&nuit>.3){ const [gx,gy]=P(X,yb+hh/2,zc); glow(gx,gy,f/zc*1.4,"rgba(255,150,70,.5)",lumi*nuit*.5); }
      // croisillon
      c.strokeStyle=col(mix([60,40,30],[10,10,14],nuit)); c.lineWidth=Math.max(1,f/zc*.05); c.beginPath(); c.moveTo(...P(X,yb+hh/2,zc-hw)); c.lineTo(...P(X,yb+hh/2,zc+hw)); c.moveTo(...P(X,yb,zc)); c.lineTo(...P(X,yb+hh,zc)); c.stroke();
      // volets : ouverts à plat contre le mur, ils glissent pour couvrir la fenêtre
      const vcol=col(mix(mix([60,90,70],[110,60,50],m.tint),[14,18,26],nuit*.8));
      [[-1,zc-hw],[1,zc+hw]].forEach(([d,zb])=>{ const za = ferme ? lerp(zb+d*hw*1.0, zc, ferme) : zb+d*hw;
        const z1=Math.min(zb,za), z2=Math.max(zb,za); const zz1 = ferme? (d<0? zb : za):zb, zz2= ferme?(d<0? za: zb):zb+d*hw;
        const A=d<0?Math.min(zb-hw*(1-ferme), zb):zb, B=d<0? zb+hw*ferme : zb+hw*(1-ferme)*0;
        let za1, za2; if(d<0){ za1 = lerp(zb-hw, zb, ferme); za2 = za1+hw; } else { za2 = lerp(zb+hw, zb, ferme); za1 = za2-hw; }
        const v=[P(X,yb-.05,za1),P(X,yb-.05,za2),P(X,yb+hh+.05,za2),P(X,yb+hh+.05,za1)];
        c.fillStyle=vcol; c.beginPath(); v.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.fill();
        c.strokeStyle="rgba(0,0,0,.35)"; c.lineWidth=Math.max(1,f/zc*.03); c.stroke(); });
    }
    // porte
    const zp=lerp(m.z0,m.z1,.5); const pd=[P(X,0,zp-.5),P(X,0,zp+.5),P(X,2.1,zp+.5),P(X,2.1,zp-.5)];
    c.fillStyle=col(mix([80,50,34],[16,14,18],nuit)); c.beginPath(); pd.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.fill();
  });
  // lampadaire
  if(o.lampe!==false){ const Z=o.lampeZ||11, X=o.lampeX??3.2; const [bx,by]=P(X,0,Z), [tx,ty]=P(X,4.2,Z), w=f/Z*.12;
    const fl = 1 - (o.vacille? Math.max(0,Math.sin(t*37)*Math.sin(t*11))*.6 : 0);
    c.fillStyle="#0b0c10"; c.fillRect(bx-w/2,ty,w,by-ty); c.fillRect(tx-w*3,ty-w*.5,w*3.5,w*.8);
    c.fillStyle=`rgba(255,200,120,${fl})`; c.beginPath(); c.moveTo(tx-w*3,ty); c.lineTo(tx-w*1.8,ty+w*2.6); c.lineTo(tx-w*4.2,ty+w*2.6); c.closePath(); c.fill();
    glow(tx-w*3,ty+w*1.5,f/Z*3.2,"rgba(255,170,80,.75)",fl*nuit);
    c.save(); c.globalCompositeOperation="lighter"; c.globalAlpha=.18*fl*nuit; c.fillStyle=linear(0,ty,0,by,[[0,"rgba(255,180,90,.9)"],[1,"rgba(255,180,90,0)"]]);
    c.beginPath(); c.moveTo(tx-w*3,ty); c.lineTo(tx-w*3+f/Z*2,by+20); c.lineTo(tx-w*3-f/Z*2,by+20); c.fill();
    c.globalAlpha=.25*fl*nuit; ell(tx-w*3,by,f/Z*2.2,f/Z*.5); c.fillStyle=radial(tx-w*3,by,0,f/Z*2.2,[[0,"rgba(255,170,80,.9)"],[1,"rgba(255,170,80,0)"]]); c.fill(); c.restore();
    o._lampe=[tx-w*3,ty]; }
  return P;
}

// ---------- intérieur ----------
function salon(t, o){
  const fl = o.lampe ?? 1;
  // mur
  c.fillStyle=linear(0,0,0,H,[[0,"#2a1c18"],[.6,"#3c2820"],[1,"#20140f"]]); c.fillRect(0,0,W,H);
  c.save(); c.globalAlpha=.25; for(let x=0;x<W;x+=60){ c.fillStyle=x%120?"#4a3226":"#33221a"; c.fillRect(x,0,60,1250); }
  c.fillStyle="#6a4a34"; for(let y=60;y<1250;y+=120) for(let x=30;x<W;x+=120){ c.beginPath(); c.moveTo(x,y-16); c.lineTo(x+10,y); c.lineTo(x,y+16); c.lineTo(x-10,y); c.fill(); } c.restore();
  // lambris
  c.fillStyle="#2a1810"; c.fillRect(0,1250,W,330); c.strokeStyle="#3d2416"; c.lineWidth=6; for(let x=20;x<W;x+=180){ c.strokeRect(x,1280,150,270); }
  // plancher
  c.fillStyle=linear(0,1580,0,H,[[0,"#24150d"],[1,"#3a2214"]]); c.fillRect(0,1580,W,H-1580);
  c.strokeStyle="rgba(0,0,0,.4)"; c.lineWidth=3; for(let i=-10;i<20;i++){ c.beginPath(); c.moveTo(540+i*40,1580); c.lineTo(540+i*170,H); c.stroke(); }
  // lumière de la lampe (chaude) qui baigne la pièce
  c.save(); c.globalCompositeOperation="lighter"; c.globalAlpha=.55*fl; c.fillStyle=radial(o.lx||860,o.ly||1180,0,900,[[0,"rgba(255,150,60,.55)"],[1,"rgba(255,150,60,0)"]]); c.fillRect(0,0,W,H); c.restore();
}
function porteBois(x,y,w,h,secoue){
  c.save(); c.translate(x+secoue,y);
  c.fillStyle="#1a0f09"; c.fillRect(-30,-30,w+60,h+30);
  for(let i=0;i<5;i++){ c.fillStyle=i%2?"#4a2c1a":"#54331f"; c.fillRect(i*w/5,0,w/5-3,h);
    c.strokeStyle="rgba(0,0,0,.3)"; c.lineWidth=2; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(i*w/5+8+k*8,0); c.bezierCurveTo(i*w/5+14+k*8,h*.3,i*w/5+4+k*8,h*.6,i*w/5+10+k*8,h); c.stroke(); } }
  c.fillStyle="#1c1c20"; [h*.15,h*.8].forEach(yy=>{ c.fillRect(-10,yy,w*.7,28); for(let k=0;k<4;k++){ ell(20+k*w*.16,yy+14,6,6); c.fillStyle="#3a3a40"; c.fill(); c.fillStyle="#1c1c20"; } });
  c.fillStyle="#2a2a30"; c.fillRect(w*.72,h*.45,w*.22,26); c.fillStyle="#88786a"; ell(w*.84,h*.53,14,14); c.fill(); c.fillStyle="#000"; c.fillRect(w*.835,h*.55,6,18);
  c.restore();
}
function fauteuil(x,y,s,vide,t){
  c.save(); c.translate(x,y); c.scale(s,s);
  const vel=(a,b)=>linear(a,0,b,0,[[0,"#3a0e0c"],[.5,"#6e1c16"],[1,"#2a0a08"]]);
  c.fillStyle=vel(-300,300); c.beginPath(); c.moveTo(-250,0); c.lineTo(-260,-560); c.bezierCurveTo(-250,-700,250,-700,260,-560); c.lineTo(250,0); c.fill();
  c.fillStyle="rgba(0,0,0,.35)"; for(let i=0;i<4;i++) for(let k=0;k<3;k++){ ell(-120+k*120,-520+i*110,8,8); c.fill(); }
  c.strokeStyle="rgba(0,0,0,.25)"; c.lineWidth=4; for(let i=0;i<4;i++) for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(-120+k*120,-520+i*110); c.lineTo(-60+k*120,-465+i*110); c.stroke(); }
  // oreilles du fauteuil
  [-1,1].forEach(s=>{ c.fillStyle=vel(-60,60); c.beginPath(); c.moveTo(s*240,-560); c.bezierCurveTo(s*330,-560,s*340,-360,s*300,-260); c.lineTo(s*230,-270); c.fill(); });
  // assise et accoudoirs
  c.fillStyle="#5a1612"; c.beginPath(); c.roundRect(-230,-260,460,130,30); c.fill();
  [-1,1].forEach(s=>{ c.fillStyle=vel(-80,80); c.beginPath(); c.roundRect(s>0?200:-330,-340,130,330,50); c.fill(); c.fillStyle="#7a221a"; ell(s*265,-330,70,40); c.fill(); });
  // pieds
  c.fillStyle="#1a0d07"; [-270,270].forEach(px=>{ c.fillRect(px-14,0,28,60); });
  // plaid
  c.fillStyle="#3a4a3a"; c.beginPath(); c.moveTo(-200,-470); c.quadraticCurveTo(-40,-430,90,-300); c.lineTo(160,-150); c.lineTo(-180,-140); c.fill();
  c.strokeStyle="#c9b48a"; c.lineWidth=5; for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(-200+i*20,-460+i*6); c.quadraticCurveTo(-20+i*16,-420+i*20,100+i*10,-290+i*24); c.stroke(); }
  if(vide){ c.fillStyle="rgba(0,0,0,.25)"; ell(0,-200,140,40); c.fill(); }
  c.restore();
}
function lampe(x,y,s,fl){
  c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle="#2a1a10"; c.fillRect(-90,0,180,30); c.fillRect(-70,30,20,300); c.fillRect(50,30,20,300); // guéridon
  c.fillStyle="#6a5236"; c.fillRect(-12,-260,24,260); ell(0,0,60,16); c.fill();
  c.fillStyle=`rgb(${120+130*fl},${80+100*fl},${40+60*fl})`; c.beginPath(); c.moveTo(-100,-250); c.lineTo(-60,-400); c.lineTo(60,-400); c.lineTo(100,-250); c.fill();
  c.restore();
  glow(x,y-320*s,520*s,"rgba(255,160,70,.7)",fl);
}
function horloge(x,y,s,t,heure=21,minute=0){
  c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle=linear(-160,0,160,0,[[0,"#2a160c"],[.5,"#5a3420"],[1,"#2a160c"]]); c.beginPath(); c.roundRect(-170,-210,340,640,60); c.fill();
  c.fillStyle="#d9c9a0"; ell(0,0,140,140); c.fill(); c.strokeStyle="#6a4a2a"; c.lineWidth=10; c.stroke();
  c.fillStyle="#2a1a10"; c.font="bold 34px Georgia"; c.textAlign="center"; c.textBaseline="middle";
  ["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"].forEach((n,i)=>{ const a=i/12*PI*2-PI/2; c.fillText(n,Math.cos(a)*108,Math.sin(a)*108); });
  const am=(minute/60)*PI*2-PI/2, ah=((heure%12)/12+minute/720)*PI*2-PI/2;
  c.strokeStyle="#120a06"; c.lineCap="round"; c.lineWidth=10; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(ah)*66,Math.sin(ah)*66); c.stroke();
  c.lineWidth=6; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(am)*104,Math.sin(am)*104); c.stroke(); ell(0,0,10,10); c.fillStyle="#120a06"; c.fill();
  // balancier
  c.fillStyle="#120a06"; c.fillRect(-120,170,240,230);
  const a=Math.sin(t*PI)*.32; c.save(); c.translate(0,170); c.rotate(a); c.fillStyle="#b08a3a"; c.fillRect(-4,0,8,180); ell(0,190,34,34); c.fill(); c.fillStyle="rgba(255,240,200,.5)"; ell(-8,182,10,10); c.fill(); c.restore();
  c.restore();
}

// ---------- téléphone ----------
function wrap(txt, maxW){ const mots=txt.split(" "), l=[]; let cur=""; mots.forEach(m=>{ const tt=cur?cur+" "+m:m; if(c.measureText(tt).width>maxW){ l.push(cur); cur=m; } else cur=tt; }); if(cur) l.push(cur); return l; }
function telephone(t, x, y, s, msgs){
  c.save(); c.translate(x,y); c.scale(s,s);
  glow(0,0,900,"rgba(120,170,255,.35)",.8);
  c.fillStyle="#0c0c10"; c.beginPath(); c.roundRect(-300,-600,600,1200,80); c.fill();
  c.fillStyle="#222"; c.beginPath(); c.roundRect(-292,-592,584,1184,74); c.fill();
  c.fillStyle="#f2f2f6"; c.beginPath(); c.roundRect(-276,-576,552,1152,62); c.fill();
  c.fillStyle="#0c0c10"; c.beginPath(); c.roundRect(-70,-560,140,40,20); c.fill();
  c.fillStyle="#111"; c.font="600 30px system-ui, sans-serif"; c.textAlign="left"; c.fillText("21:07",-236,-528);
  c.textAlign="right"; c.fillText("▮▮▮  86%",236,-528);
  c.fillStyle="#e6e6ec"; c.fillRect(-276,-500,552,120);
  c.fillStyle="#c9a0a0"; ell(-196,-440,40,40); c.fill(); c.fillStyle="#fff"; c.font="700 36px system-ui"; c.textAlign="center"; c.fillText("M",-196,-428);
  c.fillStyle="#111"; c.textAlign="left"; c.font="700 38px system-ui"; c.fillText("Maman ❤️",-136,-434);
  c.fillStyle="#2a8a3a"; c.font="500 24px system-ui"; c.fillText("en ligne",-136,-400);
  let yy=-330;
  msgs.forEach(([txt,a])=>{ if(a<=0) return; c.font="500 34px system-ui"; const lignes=wrap(txt,410), hh=lignes.length*44+36;
    const k=expoOut(a); c.save(); c.translate(-236,yy); c.scale(.7+.3*k,.7+.3*k); c.globalAlpha=clamp(a*3);
    c.fillStyle="#ffffff"; c.beginPath(); c.roundRect(0,0,460,hh,30); c.fill(); c.strokeStyle="#ddd"; c.lineWidth=2; c.stroke();
    c.fillStyle="#111"; lignes.forEach((l,i)=>c.fillText(l,24,48+i*44)); c.fillStyle="#999"; c.font="500 22px system-ui"; c.fillText("21:0"+(yy<0?"6":"7"),360,hh-12); c.restore(); yy+=hh*k+28; });
  c.restore();
}
function main(x,y,s){ // main qui tient le téléphone (doigts sur les bords)
  c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle=linear(-300,0,300,0,[[0,"#7a5040"],[.5,"#c99070"],[1,"#8a5a46"]]);
  c.beginPath(); c.moveTo(-340,900); c.bezierCurveTo(-360,500,-320,300,-280,250); c.lineTo(280,300); c.bezierCurveTo(340,420,330,700,300,900); c.fill();
  [[-310,-120],[-318,40],[-312,190]].forEach(([fx,fy])=>{ c.beginPath(); c.roundRect(fx-24,fy,70,120,34); c.fill(); });
  [[300,-60],[306,90],[300,230]].forEach(([fx,fy])=>{ c.beginPath(); c.roundRect(fx-40,fy,64,120,32); c.fill(); });
  c.fillStyle="rgba(0,20,60,.35)"; c.fillRect(-360,240,720,700);
  c.restore();
}

// ---------- découpage en plans ----------
function zoomCam(cx,cy,z,r=0){ c.translate(W/2,H/2); c.rotate(r); c.scale(z,z); c.translate(-cx,-cy); }
