"use strict";
// Moteur générique : lit window.H (plans absolus calculés par fabrique.py) et dessine l'image à l'instant t.
const CAST = {}; Object.entries(HIST.cast||{}).forEach(([k,v])=>{ CAST[k]={ P:P_(v), v:v.haut||{type:"tshirt",c1:"#3a5a7a"}, pied:v.pied||{haut:"#3a5a7a",bas:"#2a2a3a"} }; });
function anim(e,u){ const k=doux(u); return { x:e.x+(e.dx||0)*k, y:e.y+(e.dy||0)*k, s:e.s*(1+(e.ds||0)*k) }; }
function alphaEl(e,u){ let a=e.alpha??1; if(e.ap){ a*=clamp((u-e.ap[0])/Math.max(.01,e.ap[1]-e.ap[0])); } if(e.disp){ a*=1-clamp((u-e.disp[0])/Math.max(.01,e.disp[1]-e.disp[0])); } return a; }
function dessineEl(e,t,u){
  const a=alphaEl(e,u); if(a<=0) return;
  let {x,y,s}=anim(e,u);
  if(e.entre){ const k=1-expoOut(clamp(u*2.2)); x+=(e.entre==="g"?-900:900)*k; }
  if(e.tremble){ x+=Math.sin(t*53)*e.tremble; y+=Math.cos(t*47)*e.tremble; }
  if(e.saute){ y-=Math.abs(Math.sin(t*e.saute*3))*40; }
  const expr = (e.expr2 && u>=(e.cut??.5)) ? e.expr2 : e.expr;
  const parle = e.parle ? Math.max(0,Math.sin(t*15)*.6+Math.sin(t*9.7)*.5) : 0;
  c.save(); c.globalAlpha*=a;
  switch(e.k){
    case "por": { const C=CAST[e.p]; portrait(C.P, C.v, x, y, s, {expr, dos:e.dos, parle, regard:e.regard, mains:e.mains, chaud:e.chaud, froid:e.froid, t, cligne: (((t+x*.013)%3.9)<.11?1:0), larmes:e.larmes, rot:e.rot}); break; }
    case "pied": { const C=CAST[e.p]; enPied(C.P, C.pied, x, y, s, {expr, marche:e.marche, bras:e.bras, t, dos:e.dos, miroir:e.miroir, parle, regard:e.regard, larmes:e.larmes}); break; }
    case "chat": chat(x,y,s,Object.assign({},e,{t,expr})); break;
    case "chien": chien(x,y,s,Object.assign({},e,{t,expr})); break;
    case "oiseau": oiseau(x,y,s,Object.assign({},e,{t,parle:e.parle})); break;
    case "robot": robot(x,y,s,Object.assign({},e,{t,expr})); break;
    case "fantome": fantome(x,y,s,Object.assign({},e,{t,expr})); break;
    case "ombre": ombreHumaine(x,y,s,Object.assign({},e,{t})); break;
    case "baleine": baleine(x,y,s,{t}); break;
    case "poupee": poupee(x,y,s,Object.assign({},e,{t,expr})); break;
    case "creature": c.translate(x,y); c.scale(s,s); creatureCorps({mode:e.mode||"ombre",phase:e.marche?t*2.3:0,marche:e.marche?1:0,tilt:e.tilt||0,yeux:e.yeux??1},t); break;
    case "creatureVisage": c.translate(x,y); c.scale(s,s); creatureVisage({yeux:e.yeux??1,bouche:e.bouche??.2,regard:0,tilt:e.tilt||0},t); break;
    case "obj": objet(e.n,x,y,s,t,Object.assign({},e,{prog: e.ecrit? clamp(u*1.4):e.prog})); break;
    case "txt": c.fillStyle=e.col||"#fff"; c.font=`${e.style||"700"} ${(e.taille||60)*s}px ${e.police||"Georgia"}`; c.textAlign=e.align||"center"; if(e.ombre!==false){ c.shadowColor="rgba(0,0,0,.8)"; c.shadowBlur=20; } c.fillText(e.txt,x,y); break;
    case "led": ecranLED(e.txt,x,y,e.w||300,e.h||100,e.col||"#ff3b2f"); break;
    case "panneau": panneau(e.txt,x,y,e.w||400,e.h||100,e.fond,e.col,e.taille); break;
    case "glow": glow(x,y,e.r*s,e.col||"rgba(255,220,150,.9)",e.a??1); break;
    case "yeux": { const ec=(e.ecart||40)*s; c.globalCompositeOperation="lighter"; [-1,1].forEach(si=>{ glow(x+si*ec,y,40*s,e.col||"rgba(255,40,30,.95)",1); }); c.globalCompositeOperation="source-over"; c.fillStyle="#fff"; [-1,1].forEach(si=>{ ell(x+si*ec,y,6*s,4*s); c.fill(); }); break; }
    case "rect": c.fillStyle=e.col||"#000"; c.fillRect(x,y,e.w,e.h); break;
    case "lune": c.fillStyle="#e8e4d0"; ell(x,y,60*s,60*s); c.fill(); glow(x,y,200*s,"rgba(200,210,255,.6)",.6); break;
    case "pluieEl": pluie(t,e.a||.6); break;
  }
  c.restore();
}
function effets(fx,t,u,p){
  fx.forEach(f=>{
    if(f==="pluie") pluie(t,.7);
    else if(f==="neige") neige(t,180,40,4,.9);
    else if(f==="brume") couchesBrume(t,900,700,.35,8);
    else if(f==="flash"){ const a=1-clamp(u*(p.b-p.a)/.35); if(a>0){ c.fillStyle=`rgba(255,255,255,${a})`; c.fillRect(0,0,W,H); } }
    else if(f==="rouge"){ c.save(); c.globalCompositeOperation="multiply"; c.fillStyle=`rgba(255,${120+40*Math.sin(t*4)},${110},1)`; c.fillRect(0,0,W,H); c.restore(); c.fillStyle=radial(540,960,300,1200,[[0,"rgba(0,0,0,0)"],[1,"rgba(120,0,0,.55)"]]); c.fillRect(0,0,W,H); }
    else if(f==="fondFin"){ c.fillStyle=`rgba(0,0,0,${.55*clamp(u*3)})`; c.fillRect(0,0,W,H); }
    else if(f==="sombre"){ c.fillStyle="rgba(0,0,10,.45)"; c.fillRect(0,0,W,H); }
    else if(f==="tresSombre"){ c.fillStyle="rgba(0,0,10,.7)"; c.fillRect(0,0,W,H); }
    else if(f==="eclair"){ if(Math.sin(t*2.3)>.96||((u*10)%3<.06)){ c.fillStyle="rgba(230,240,255,.6)"; c.fillRect(0,0,W,H); } }
    else if(f==="confettis") confettis(t);
    else if(f==="givre") givre(.4,5);
    else if(f==="glitch"){ if(Math.sin(t*13)>.6){ const y=(t*977)%H; c.drawImage(cv,0,y,W,60,Math.sin(t*91)*40,y,W,60); c.fillStyle="rgba(255,0,60,.12)"; c.fillRect(0,y,W,60); } }
    else if(f==="chaud") lumiereDouce(540,700,1100,"rgba(255,190,110,1)",.18);
    else if(f==="froid"){ c.save(); c.globalCompositeOperation="multiply"; c.fillStyle="rgb(180,200,255)"; c.fillRect(0,0,W,H); c.restore(); }
    else if(f==="poussiere"){ const r=rng(3); for(let i=0;i<80;i++){ c.fillStyle=`rgba(255,240,200,${.3*r()})`; ell((r()*W+t*10)%W,(r()*H+Math.sin(t+i)*30)%H,2,2); c.fill(); } }
    else if(f==="bulles"){ const r=rng(5); for(let i=0;i<40;i++){ c.strokeStyle="rgba(200,230,255,.5)"; c.lineWidth=2; ell(r()*W+Math.sin(t*2+i)*10,H-((r()*H+t*120)%H),6+r()*10,6+r()*10); c.stroke(); } }
    else if(f==="vignette"){ c.fillStyle=radial(540,960,400,1200,[[0,"rgba(0,0,0,0)"],[1,"rgba(0,0,0,.6)"]]); c.fillRect(0,0,W,H); }
    else if(f==="sepia"){ c.save(); c.globalCompositeOperation="multiply"; c.fillStyle="rgb(240,210,170)"; c.fillRect(0,0,W,H); c.restore(); }
    else if(f==="alarme"){ c.fillStyle=`rgba(255,30,20,${.15+.15*Math.sin(t*8)})`; c.fillRect(0,0,W,H); }
    else if(f==="zzz"){ c.fillStyle="#fff"; c.font="700 70px Georgia"; for(let i=0;i<3;i++){ const k=((t*.6+i/3)%1); c.globalAlpha=1-k; c.fillText("Z",700+k*120,700-k*300); } c.globalAlpha=1; }
    else if(f==="coeurs"){ for(let i=0;i<8;i++){ const k=((t*.3+i/8)%1); c.save(); c.globalAlpha=1-k; objet("coeur",200+i*100,1400-k*900,.35,t,{}); c.restore(); } }
  });
}
window.renderAt = function(t){
  t=Math.max(0,Math.min(t,window.EP_DUREE+.4));
  const P=HIST.plans, p=P.find(q=>t>=q.a&&t<q.b)||P[P.length-1], u=clamp((t-p.a)/(p.b-p.a));
  c.save(); c.setTransform(1,0,0,1,0,0); c.filter="none"; c.globalAlpha=1; c.globalCompositeOperation="source-over";
  const cam=p.cam||[1,1.06,540,960]; const z=lerp(cam[0],cam[1],doux(u));
  c.save();
  if(p.secoue){ c.translate(Math.sin(t*61)*p.secoue,Math.cos(t*53)*p.secoue); }
  zoomCam(cam[2]??540, cam[3]??960, z, cam[4]||0);
  const f=D[p.decor]||D.fond; f(t,Object.assign({t},p.d||{}));
  (p.el||[]).forEach(e=>{ if(e.dev) return; dessineEl(e,t,u); });
  c.restore();
  (p.el||[]).forEach(e=>{ if(e.dev) dessineEl(e,t,u); }); // éléments fixes à l'écran (hors caméra)
  effets(p.fx||[],t,u,p);
  c.restore();
  c.save(); c.setTransform(1,0,0,1,0,0);
  let fond=0; P.forEach(q=>{ const d=t-q.a; if(d>=0&&d<.12) fond=Math.max(fond,1-d/.12); });
  if(fond>0){ c.fillStyle=`rgba(0,0,0,${fond*.55})`; c.fillRect(0,0,W,H); }
  if(t<.5){ c.fillStyle=`rgba(0,0,0,${1-t/.5})`; c.fillRect(0,0,W,H); }
  const fin=window.EP_DUREE; if(t>fin-.6){ c.fillStyle=`rgba(0,0,0,${clamp((t-(fin-.6))/.6)})`; c.fillRect(0,0,W,H); }
  grainEtVignette(t,.8);
  c.restore();
};
window.renderAt(0);
setTimeout(()=>window.__pret && window.__pret(), 300);
