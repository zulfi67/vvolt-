"use strict";
// Objets en gros plan ou en accessoire. objet(nom, x, y, s, t, o)
const OBJ = {};
function objet(n,x,y,s,t,o={}){ const f=OBJ[n]; if(!f) return; c.save(); c.translate(x,y); c.scale(s,s); if(o.rot) c.rotate(o.rot); f(t,o); c.restore(); }
function texteMulti(lignes,x,y,taille,couleur,police="Georgia",style="",inter=1.25,align="center"){ c.fillStyle=couleur; c.font=`${style} ${taille}px ${police}`; c.textAlign=align; lignes.forEach((l,i)=>c.fillText(l,x,y+i*taille*inter)); }
OBJ.lettre = (t,o)=>{ c.fillStyle="rgba(0,0,0,.35)"; c.fillRect(-300,-380,620,780); c.fillStyle=linear(-300,-400,300,400,[[0,"#f4ecd8"],[1,"#e0d4b8"]]); c.fillRect(-310,-400,620,780);
  c.strokeStyle="rgba(120,140,180,.3)"; c.lineWidth=2; for(let y=-300;y<360;y+=60){ c.beginPath(); c.moveTo(-270,y); c.lineTo(270,y); c.stroke(); }
  const L=o.lignes||[], p=o.prog??1, tot=L.join("").length; let n=Math.floor(tot*p);
  c.fillStyle=o.encre||"#1e2a5a"; c.font=`italic ${o.taille||42}px Georgia`; c.textAlign="left"; L.forEach((l,i)=>{ const k=Math.max(0,Math.min(l.length,n)); n-=l.length; c.fillText(l.slice(0,k),-260,-250+i*60); });
  if(o.date){ c.fillStyle="#7a2a2a"; c.font="700 40px Georgia"; c.textAlign="right"; c.fillText(o.date,270,-340); } };
OBJ.enveloppe = (t,o)=>{ c.fillStyle="#e8dcc0"; c.fillRect(-300,-190,600,380); c.strokeStyle="#b8a888"; c.lineWidth=4; c.beginPath(); c.moveTo(-300,-190); c.lineTo(0,40); c.lineTo(300,-190); c.stroke();
  c.fillStyle="#1e2a5a"; c.font="italic 40px Georgia"; c.textAlign="center"; c.fillText(o.txt||"",0,120); if(o.timbre){ c.fillStyle="#c83a2a"; c.fillRect(190,-170,90,110); c.fillStyle="#f2efe8"; c.font="700 26px Georgia"; c.fillText(o.timbre,235,-105); } };
OBJ.telephone = (t,o)=>{ rr(-170,-340,340,680,46,"#111"); c.fillStyle=o.ecranC||"#0a1220"; c.beginPath(); c.roundRect(-152,-316,304,632,32); c.fill();
  if(o.appel){ c.fillStyle="#fff"; c.font="700 40px Georgia"; c.textAlign="center"; c.fillText(o.appel,0,-170); c.font="28px Georgia"; c.fillStyle="#9ab"; c.fillText(o.sous||"Appel entrant…",0,-120);
    c.fillStyle="#2ac04a"; ell(70,220,44,44); c.fill(); c.fillStyle="#e03a2a"; ell(-70,220,44,44); c.fill(); const v=Math.sin(t*30)*3; c.translate(v,0); }
  if(o.heure){ c.fillStyle="#fff"; c.font="200 110px Helvetica"; c.textAlign="center"; c.fillText(o.heure,0,o.appel?40:-120); }
  if(o.msgs){ o.msgs.forEach((m,i)=>{ const moi=m[0]===">", tx=moi?m.slice(1):m; c.font="30px Helvetica"; const w=Math.min(250,c.measureText(tx).width+40); rr(moi?140-w:-140,-260+i*100,w,70,26,moi?"#2a7aff":"#3a3a44"); c.fillStyle="#fff"; c.textAlign="left"; c.fillText(tx.slice(0,18),(moi?140-w:-140)+20,-215+i*100); }); }
  if(o.groupe){ c.fillStyle="#2a2e3a"; c.fillRect(-152,-316,304,80); c.fillStyle="#fff"; c.font="700 30px Helvetica"; c.textAlign="center"; c.fillText(o.groupe,0,-266); } };
OBJ.photo = (t,o)=>{ c.fillStyle="#f2efe8"; c.fillRect(-340,-260,680,520); c.fillStyle=o.fond||"#6a7a8a"; c.fillRect(-310,-230,620,400);
  if(o.classe){ const n=o.classe; let k=0; for(let r=0;r<3;r++) for(let i=0;i<9;i++){ if(k++>=n) break; const x=-270+i*67+(r%2)*20, y=-150+r*90; c.fillStyle="#d8b090"; ell(x,y,20,22); c.fill(); c.fillStyle=["#3a2a1a","#c88a3a","#1a1a1a","#8a4a2a"][(i+r)%4]; ell(x,y-14,22,12); c.fill(); c.fillStyle=["#3a5a8a","#8a3a3a","#3a7a4a","#6a5a8a"][(i*3+r)%4]; c.fillRect(x-24,y+20,48,50); }
    if(o.intrus){ const [ix,iy,net]=o.intrus; c.save(); c.filter=net?"none":"blur(4px)"; c.fillStyle="#e8e0d8"; ell(ix,iy,22,24); c.fill(); c.fillStyle="#1a1a1a"; ell(ix,iy-8,26,22); c.fill(); c.fillRect(ix-26,iy-8,10,50); c.fillRect(ix+16,iy-8,10,50); if(net){ c.fillStyle="#000"; ell(ix-8,iy,4,4); c.fill(); ell(ix+8,iy,4,4); c.fill(); } c.fillStyle="#f2efe8"; c.fillRect(ix-24,iy+22,48,50); c.restore(); } }
  if(o.dessin) o.dessin(t);
  c.fillStyle="#1e2a5a"; c.font="italic 34px Georgia"; c.textAlign="center"; c.fillText(o.legende||"",0,225); };
OBJ.colis = (t,o)=>{ const v=o.tic?Math.sin(t*20)*3:0; c.translate(v,0); c.fillStyle="#b8875a"; c.fillRect(-240,-180,480,360); c.fillStyle="#9a6a40"; c.beginPath(); c.moveTo(-240,-180); c.lineTo(-180,-240); c.lineTo(300,-240); c.lineTo(240,-180); c.fill(); c.beginPath(); c.moveTo(240,-180); c.lineTo(300,-240); c.lineTo(300,120); c.lineTo(240,180); c.fill();
  c.fillStyle="#d8c8a0"; c.fillRect(-30,-180,60,360); c.fillStyle="#f2efe8"; c.fillRect(-200,40,170,100); c.fillStyle="#2a2a2a"; c.font="22px Courier New"; c.textAlign="left"; c.fillText(o.etiquette||"URGENT",-190,90);
  if(o.ouvert){ c.fillStyle="#f2efe8"; c.beginPath(); c.moveTo(-240,-180); c.lineTo(-300,-320); c.lineTo(-30,-260); c.fill(); } };
OBJ.montre = (t,o)=>{ c.strokeStyle="#c8a040"; c.lineWidth=10; c.beginPath(); c.moveTo(0,-170); c.lineTo(0,-230); c.stroke(); ell(0,-240,30,24); c.stroke();
  c.fillStyle=radial(-30,-30,10,180,[[0,"#f8e8a0"],[1,"#a8802a"]]); ell(0,0,170,170); c.fill(); c.fillStyle="#f6f0e0"; ell(0,0,140,140); c.fill();
  c.fillStyle="#1a1a1a"; c.font="700 30px Georgia"; c.textAlign="center"; c.textBaseline="middle"; for(let i=1;i<=12;i++){ const a=i/12*PI*2; c.fillText(String(i),Math.sin(a)*110,-Math.cos(a)*110); } c.textBaseline="alphabetic";
  const a=o.arret?1.2:t*1.5; c.strokeStyle="#1a1a1a"; c.lineWidth=6; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(a/12)*70,-Math.cos(a/12)*70); c.stroke(); c.lineWidth=3; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(a)*120,-Math.cos(a)*120); c.stroke(); };
OBJ.livre = (t,o)=>{ c.fillStyle="#4a2a1a"; c.fillRect(-420,-300,840,620); c.fillStyle=linear(-400,0,400,0,[[0,"#e8dcc0"],[.48,"#d0c4a4"],[.52,"#d0c4a4"],[1,"#e8dcc0"]]); c.fillRect(-400,-290,800,590);
  c.strokeStyle="rgba(0,0,0,.2)"; c.lineWidth=3; c.beginPath(); c.moveTo(0,-290); c.lineTo(0,300); c.stroke();
  c.fillStyle="#3a2a20"; c.font="700 40px Georgia"; c.textAlign="center"; c.fillText(o.titre||"",-200,-220);
  c.fillStyle="rgba(40,30,20,.5)"; for(let i=0;i<9;i++){ if(o.pagesBlanches&&i>3) continue; c.fillRect(-370,-170+i*44,300,6); }
  if(!o.pagesBlanches) for(let i=0;i<10;i++) c.fillRect(40,-220+i*44,320,6);
  if(o.phrase){ c.fillStyle="#1e2a5a"; c.font="italic 34px Georgia"; c.fillText(o.phrase,200,0); } };
OBJ.bague = (t,o)=>{ c.strokeStyle=linear(-80,0,80,0,[[0,"#a8802a"],[.5,"#f8e8a0"],[1,"#a8802a"]]); c.lineWidth=26; ell(0,0,90,60); c.stroke(); c.fillStyle="#e8f4ff"; c.beginPath(); c.moveTo(-30,-60); c.lineTo(0,-110); c.lineTo(30,-60); c.lineTo(0,-40); c.fill(); glow(0,-80,80,"rgba(255,255,255,.9)",.6+.4*Math.sin(t*5)); };
OBJ.boussole = (t,o)=>{ c.fillStyle="#8a6a3a"; ell(0,0,190,190); c.fill(); c.fillStyle="#f2ece0"; ell(0,0,160,160); c.fill(); c.fillStyle="#1a1a1a"; c.font="700 40px Georgia"; c.textAlign="center"; c.textBaseline="middle"; c.fillText("N",0,-120); c.fillText("S",0,120); c.fillText("E",120,0); c.fillText("O",-120,0); c.textBaseline="alphabetic";
  const a=o.fou?t*6:Math.sin(t)*.2; c.save(); c.rotate(a); c.fillStyle="#c83a2a"; c.beginPath(); c.moveTo(-16,0); c.lineTo(0,-120); c.lineTo(16,0); c.fill(); c.fillStyle="#2a3a5a"; c.beginPath(); c.moveTo(-16,0); c.lineTo(0,120); c.lineTo(16,0); c.fill(); c.restore(); };
OBJ.talkie = (t,o)=>{ c.fillStyle="#1a1a1e"; c.fillRect(-14,-420,28,160); rr(-120,-280,240,520,30,"#2a2a30"); rr(-90,-240,180,110,10,"#3a5a3a"); c.fillStyle="#9aff9a"; c.font="700 40px Courier New"; c.textAlign="center"; c.fillText(o.canal||"CH 7",0,-170);
  c.fillStyle="#141418"; for(let i=0;i<7;i++) c.fillRect(-80,-80+i*30,160,12); c.fillStyle=o.actif&&Math.sin(t*12)>0?"#ff3a2a":"#4a1a1a"; ell(80,-250,12,12); c.fill(); };
OBJ.ardoise = (t,o)=>{ c.fillStyle="#7a5a3a"; c.fillRect(-300,-200,600,400); c.fillStyle="#2a3a34"; c.fillRect(-270,-170,540,340); texteMulti(o.lignes||[],0,-40,o.taille||40,"rgba(250,250,240,.92)","Georgia","italic",1.3); };
OBJ.bocal = (t,o)=>{ c.fillStyle="rgba(200,230,255,.25)"; c.beginPath(); c.roundRect(-110,-160,220,300,30); c.fill(); c.strokeStyle="rgba(255,255,255,.5)"; c.lineWidth=5; c.stroke(); rr(-90,-190,180,40,8,"#8a6a3a");
  glow(0,0,140,"rgba(255,220,140,.95)",.7+.3*Math.sin(t*4)); c.fillStyle="#fff8e0"; ell(0,0,20+4*Math.sin(t*6),20+4*Math.sin(t*6)); c.fill(); };
OBJ.console = (t,o)=>{ rr(-380,-240,760,480,60,"#3a3a46"); rr(-240,-190,480,380,14,"#0a0e14");
  c.save(); c.beginPath(); c.rect(-230,-180,460,360); c.clip(); if(o.ecran) o.ecran(t); else { c.fillStyle="#1a3a2a"; c.fillRect(-230,-180,460,360); }
  if(o.txt){ c.fillStyle=o.txtC||"#ff3a2a"; c.font=`900 ${o.taille||56}px Courier New`; c.textAlign="center"; c.fillText(o.txt,0,10); if(o.txt2){ c.font="700 30px Courier New"; c.fillText(o.txt2,0,70); } }
  c.fillStyle="rgba(255,255,255,.05)"; for(let y=-180;y<180;y+=6) c.fillRect(-230,y,460,2); c.restore();
  c.fillStyle="#1a1a1e"; c.fillRect(-340,-30,60,20); c.fillRect(-320,-50,20,60); c.fillStyle="#c83a2a"; ell(310,-20,22,22); c.fill(); c.fillStyle="#2a6ac8"; ell(290,30,22,22); c.fill(); };
OBJ.contrat = (t,o)=>{ c.fillStyle="#f6f6f2"; c.fillRect(-320,-420,640,840); c.fillStyle="#2a7a3a"; c.fillRect(-320,-420,640,80); c.fillStyle="#fff"; c.font="700 34px Helvetica"; c.textAlign="center"; c.fillText(o.titre||"CONTRAT",0,-368);
  c.strokeStyle="#c8ccd0"; c.lineWidth=2; for(let y=-320;y<300;y+=56){ c.beginPath(); c.moveTo(-320,y); c.lineTo(320,y); c.stroke(); } c.beginPath(); c.moveTo(-120,-340); c.lineTo(-120,300); c.stroke();
  c.fillStyle="#2a2a2a"; c.font="26px Helvetica"; c.textAlign="left"; (o.lignes||[]).forEach((l,i)=>c.fillText(l,-300,-280+i*56));
  if(o.tampon){ c.save(); c.translate(160,330); c.rotate(-.2); c.fillStyle="rgba(40,30,30,.85)"; ell(0,0,50,40); c.fill(); [-30,-10,10,30].forEach(x=>{ ell(x,-50,12,14); c.fill(); }); c.restore(); } };
OBJ.couteau = (t,o)=>{ c.fillStyle="#3a2a1a"; c.fillRect(-160,-20,120,40); c.fillStyle=linear(0,-30,0,30,[[0,"#f2f4f8"],[1,"#8a8e96"]]); c.beginPath(); c.moveTo(-40,-24); c.lineTo(220,-8); c.lineTo(240,10); c.lineTo(-40,24); c.fill(); };
OBJ.gourde = (t,o)=>{ c.fillStyle="#5a6a4a"; c.beginPath(); c.roundRect(-90,-200,180,330,60); c.fill(); rr(-30,-250,60,60,8,"#2a2a2a"); c.fillStyle="rgba(255,255,255,.15)"; c.fillRect(-60,-160,20,240); };
OBJ.lampeTorche = (t,o)=>{ rr(-40,-30,180,60,14,"#2a2a30"); c.fillStyle="#3a3a44"; c.beginPath(); c.moveTo(140,-45); c.lineTo(200,-60); c.lineTo(200,60); c.lineTo(140,45); c.fill(); c.save(); c.globalCompositeOperation="lighter"; c.fillStyle=linear(200,0,1200,0,[[0,"rgba(255,240,200,.7)"],[1,"rgba(255,240,200,0)"]]); c.beginPath(); c.moveTo(200,-50); c.lineTo(1200,-300); c.lineTo(1200,300); c.lineTo(200,50); c.fill(); c.restore(); };
OBJ.ballon = (t,o)=>{ c.fillStyle="#f6f6f2"; ell(0,0,90,90); c.fill(); c.fillStyle="#1a1a1a"; c.beginPath(); for(let k=0;k<5;k++){ const a=k/5*PI*2-PI/2; c.lineTo(Math.cos(a)*34,Math.sin(a)*34); } c.fill(); for(let k=0;k<5;k++){ const a=k/5*PI*2-PI/2; ell(Math.cos(a)*76,Math.sin(a)*76,20,20); c.fill(); } };
OBJ.cloche = (t,o)=>{ c.save(); c.rotate(Math.sin(t*6)*(o.sonne?.4:0)); c.fillStyle=radial(-30,-60,10,160,[[0,"#f8e8a0"],[1,"#a8802a"]]); c.beginPath(); c.moveTo(-40,-160); c.quadraticCurveTo(-60,-60,-130,60); c.lineTo(130,60); c.quadraticCurveTo(60,-60,40,-160); c.closePath(); c.fill(); c.fillStyle="#6a4a1a"; ell(0,80,24,24); c.fill(); c.restore(); };
OBJ.coeur = (t,o)=>{ const k=1+.08*Math.sin(t*8); c.scale(k,k); c.fillStyle=o.couleur||"#e03a4a"; c.beginPath(); c.moveTo(0,60); c.bezierCurveTo(-140,-30,-80,-140,0,-70); c.bezierCurveTo(80,-140,140,-30,0,60); c.fill(); };
OBJ.plante = (t,o)=>{ rr(-80,0,160,140,16,"#9a5a3a"); c.strokeStyle="#3aa04a"; c.lineWidth=10; c.lineCap="round"; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(k*30,-80,k*50+Math.sin(t*2+k)*6,-150); c.stroke(); c.fillStyle="#4ac05a"; ell(k*50,-150,22,14,k*.4); c.fill(); } };
OBJ.trappe = (t,o)=>{ c.fillStyle="#3a3e44"; c.fillRect(-200,-200,400,400); c.strokeStyle="#1a1c20"; c.lineWidth=10; c.strokeRect(-200,-200,400,400); for(let i=-1;i<=1;i++){ c.fillStyle="#1a1c20"; ell(i*120,-170,8,8); c.fill(); ell(i*120,170,8,8); c.fill(); } };
OBJ.badge = (t,o)=>{ rr(-160,-220,320,440,20,"#f2efe8"); c.fillStyle=o.couleur||"#2a5aa0"; c.fillRect(-160,-220,320,80); c.fillStyle="#fff"; c.font="700 30px Helvetica"; c.textAlign="center"; c.fillText(o.titre||"BADGE",0,-170); c.fillStyle="#2a2a2a"; c.font="700 34px Helvetica"; c.fillText(o.nom||"",0,160); if(o.dessin) o.dessin(t); };
OBJ.bulle = (t,o)=>{ const txt=o.txt||"…"; c.font=`700 ${o.taille||48}px Georgia`; const w=c.measureText(txt).width+80; rr(-w/2,-70,w,120,40,o.fondC||"#fffef8"); c.beginPath(); c.moveTo(-20,48); c.lineTo(o.queue??-60,110); c.lineTo(30,48); c.fill(); c.fillStyle=o.texteC||"#1a1a1a"; c.textAlign="center"; c.textBaseline="middle"; c.fillText(txt,0,-8); c.textBaseline="alphabetic"; };
OBJ.excel = OBJ.contrat;
