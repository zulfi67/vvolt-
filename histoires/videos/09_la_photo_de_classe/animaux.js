"use strict";
// Animaux, robots, fantômes, silhouettes. Tous ancrés au sol (y=0), taille ~ s.
function chat(x,y,s,o={}){ // chat assis, de face
  const t=o.t||0, C=hexA(o.couleur||"#e08a3a"), F=fonce(C,.7), e=o.expr||"neutre";
  c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle="rgba(0,0,0,.25)"; ell(0,4,170,24); c.fill();
  // queue
  c.strokeStyle=col(C); c.lineWidth=34; c.lineCap="round"; c.beginPath(); c.moveTo(110,-30); c.bezierCurveTo(230,-40,240+Math.sin(t*2.4)*30,-200,180+Math.sin(t*2.4)*40,-300); c.stroke();
  // corps
  c.fillStyle=linear(-150,0,150,0,[[0,col(F)],[.5,col(C)],[1,col(F)]]); c.beginPath(); c.moveTo(-120,0); c.bezierCurveTo(-170,-160,-110,-330,0,-340); c.bezierCurveTo(110,-330,170,-160,120,0); c.closePath(); c.fill();
  c.fillStyle="#f6efe4"; ell(0,-150,62,110); c.fill(); // plastron
  c.fillStyle=col(C); ell(-60,-14,44,24); c.fill(); ell(60,-14,44,24); c.fill(); // pattes
  c.strokeStyle=col(F); c.lineWidth=3; [-1,1].forEach(s2=>{ for(let k=-1;k<=1;k++){ c.beginPath(); c.moveTo(s2*60+k*12,-20); c.lineTo(s2*60+k*12,-6); c.stroke(); } });
  // tête
  c.save(); c.translate(0,-400); c.rotate(Math.sin(t*1.3)*.05+(o.tilt||0));
  c.fillStyle=col(C); [-1,1].forEach(s2=>{ c.beginPath(); c.moveTo(s2*40,-80); c.lineTo(s2*110,-170); c.lineTo(s2*120,-40); c.fill(); c.fillStyle="#f0a0a8"; c.beginPath(); c.moveTo(s2*55,-80); c.lineTo(s2*100,-140); c.lineTo(s2*105,-60); c.fill(); c.fillStyle=col(C); });
  ell(0,0,130,110); c.fill();
  c.strokeStyle=col(F); c.lineWidth=8; for(let i=-1;i<=1;i++){ c.beginPath(); c.moveTo(i*24,-108); c.lineTo(i*20,-70); c.stroke(); }
  c.fillStyle="#f6efe4"; ell(0,40,70,50); c.fill();
  // yeux
  const ferme=e==="dort"||e==="content"; [-1,1].forEach(s2=>{ const ex=s2*50, ey=-14;
    if(ferme){ c.strokeStyle="#2a1a10"; c.lineWidth=6; c.beginPath(); c.arc(ex,ey,20,PI*1.1,PI*1.9); c.stroke(); return; }
    c.fillStyle=o.yeux||"#9ad040"; ell(ex,ey,28,e==="mechant"?16:26); c.fill(); c.fillStyle="#0a0a0a"; ell(ex+(o.regard||0)*8,ey,e==="peur"?12:7,e==="mechant"?14:22); c.fill(); c.fillStyle="#fff"; ell(ex-8,ey-10,6,6); c.fill();
    if(e==="mechant"||e==="severe"){ c.strokeStyle="#2a1a10"; c.lineWidth=7; c.beginPath(); c.moveTo(ex-30*s2,ey-34); c.lineTo(ex+26*s2,ey-22); c.stroke(); } });
  c.fillStyle="#d06070"; c.beginPath(); c.moveTo(-14,22); c.lineTo(14,22); c.lineTo(0,36); c.fill();
  c.strokeStyle="#3a2a20"; c.lineWidth=4; c.beginPath(); c.moveTo(0,36); c.quadraticCurveTo(-16,58,-30,48); c.moveTo(0,36); c.quadraticCurveTo(16,58,30,48); c.stroke();
  c.strokeStyle="rgba(255,255,255,.8)"; c.lineWidth=2.5; [-1,1].forEach(s2=>{ for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(s2*60,34+k*10); c.lineTo(s2*170,20+k*22); c.stroke(); } });
  if(o.lunettes){ c.strokeStyle="#111"; c.lineWidth=6; [-1,1].forEach(s2=>{ c.strokeRect(s2*50-34,-40,68,50); }); c.beginPath(); c.moveTo(-16,-16); c.lineTo(16,-16); c.stroke(); }
  if(o.cravate){ c.restore(); c.fillStyle=o.cravate; c.beginPath(); c.moveTo(-18,-300); c.lineTo(18,-300); c.lineTo(26,-180); c.lineTo(0,-150); c.lineTo(-26,-180); c.fill(); c.restore(); return; }
  c.restore(); c.restore();
}
function chien(x,y,s,o={}){ // chien assis, de 3/4
  const t=o.t||0, C=hexA(o.couleur||"#b07a44"), F=fonce(C,.7), D=eclaire(C,.4);
  c.save(); c.translate(x,y); c.scale(s*(o.miroir?-1:1),s);
  c.fillStyle="rgba(0,0,0,.25)"; ell(0,4,200,26); c.fill();
  c.strokeStyle=col(C); c.lineWidth=26; c.lineCap="round"; const q=o.queue??1; c.beginPath(); c.moveTo(-130,-60); c.quadraticCurveTo(-220,-80,-230+Math.sin(t*14*q)*30*q,-150); c.stroke();
  c.fillStyle=linear(-160,0,160,0,[[0,col(F)],[1,col(C)]]); c.beginPath(); c.moveTo(-150,0); c.bezierCurveTo(-190,-150,-120,-260,0,-280); c.bezierCurveTo(90,-280,130,-180,110,0); c.fill();
  c.fillStyle=col(D); ell(30,-170,60,90); c.fill();
  c.fillStyle=col(C); c.fillRect(20,-120,40,120); c.fillRect(70,-110,40,110); c.fillStyle=col(D); ell(40,0,30,14); c.fill(); ell(92,0,30,14); c.fill();
  c.save(); c.translate(40,-330); c.rotate(Math.sin(t*1.5)*.06+(o.tilt||0));
  c.fillStyle=col(F); c.beginPath(); c.ellipse(-80,-10,34,80,.35,0,PI*2); c.fill(); c.beginPath(); c.ellipse(80,-10,34,80,-.35,0,PI*2); c.fill();
  c.fillStyle=col(C); ell(0,0,95,90); c.fill();
  c.fillStyle=col(D); ell(10,50,64,46); c.fill();
  c.fillStyle="#1a1210"; ell(10,26,22,16); c.fill(); c.fillStyle="rgba(255,255,255,.5)"; ell(4,22,6,4); c.fill();
  [-1,1].forEach(s2=>{ c.fillStyle="#1a1210"; ell(s2*36,-20,13,o.expr==="dort"?2:15); c.fill(); c.fillStyle="#fff"; ell(s2*36-4,-25,4,4); c.fill(); });
  if(o.langue!==false){ c.fillStyle="#e07080"; c.beginPath(); c.ellipse(16,86+Math.sin(t*8)*3,16,24,0,0,PI*2); c.fill(); }
  c.strokeStyle="#3a2214"; c.lineWidth=4; c.beginPath(); c.moveTo(10,42); c.lineTo(10,64); c.moveTo(-20,70); c.quadraticCurveTo(10,82,40,70); c.stroke();
  if(o.collier!==false){ c.restore(); c.fillStyle="#c03030"; c.beginPath(); c.roundRect(-30,-262,140,20,8); c.fill(); c.fillStyle="#e8c060"; ell(40,-234,12,12); c.fill(); }
  else c.restore();
  c.restore();
}
function oiseau(x,y,s,o={}){ // perroquet (couleur vive) ou pigeon (gris)
  const t=o.t||0, pig=o.type==="pigeon", C=hexA(o.couleur||(pig?"#8a8f9a":"#2aa84a"));
  c.save(); c.translate(x,y); c.scale(s*(o.miroir?-1:1),s);
  if(o.vol){ const a=Math.sin(t*22)*.8; c.fillStyle=col(fonce(C,.8)); [-1,1].forEach(s2=>{ c.save(); c.translate(0,-120); c.rotate(s2*(.3+a)); c.beginPath(); c.ellipse(s2*90,0,100,30,0,0,PI*2); c.fill(); c.restore(); }); }
  c.fillStyle=pig?col(C):col(fonce(C,.7)); c.beginPath(); c.moveTo(-20,-60); c.lineTo(-80,pig?40:140); c.lineTo(20,-40); c.fill(); // queue
  c.fillStyle=linear(-60,0,60,0,[[0,col(fonce(C,.75))],[1,col(C)]]); ell(0,-110,62,90); c.fill();
  if(!o.vol){ c.fillStyle=col(fonce(C,.65)); c.beginPath(); c.ellipse(-20,-100,40,70,.2,0,PI*2); c.fill(); }
  if(pig){ c.fillStyle="rgba(120,200,160,.6)"; ell(10,-170,40,26); c.fill(); }
  c.fillStyle=pig?col(eclaire(C,.1)):"#e8c030"; ell(14,-210,48,48); c.fill();
  if(!pig){ c.fillStyle="#f4f0e6"; ell(30,-206,22,26); c.fill(); }
  c.fillStyle="#111"; ell(30,-216,8,9); c.fill(); c.fillStyle="#fff"; ell(28,-219,3,3); c.fill();
  c.fillStyle=pig?"#d8b0a0":"#2a2a2a"; c.beginPath(); c.moveTo(52,-214); c.quadraticCurveTo(pig?80:100,-206,pig?70:72,pig?-200:-174); c.lineTo(50,-196); c.fill();
  c.strokeStyle=pig?"#d06060":"#555"; c.lineWidth=6; c.beginPath(); c.moveTo(-10,-30); c.lineTo(-14,0); c.moveTo(14,-30); c.lineTo(16,0); c.stroke();
  if(o.parle){ c.fillStyle="#111"; ell(64,-196,8,5+Math.abs(Math.sin(t*16))*6); c.fill(); }
  c.restore();
}
function robot(x,y,s,o={}){
  const t=o.t||0, C=o.couleur||"#c8d0dc";
  c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle="rgba(0,0,0,.25)"; ell(0,4,160,24); c.fill();
  c.fillStyle="#6a7280"; c.fillRect(-70,-300,40,300); c.fillRect(30,-300,40,300);
  c.fillStyle=linear(-160,0,160,0,[[0,"#8a92a0"],[.5,C],[1,"#7a8290"]]); c.beginPath(); c.roundRect(-160,-680,320,400,50); c.fill();
  c.fillStyle="#2a3040"; c.beginPath(); c.roundRect(-90,-600,180,120,16); c.fill();
  for(let i=0;i<5;i++){ c.fillStyle=`hsl(${(i*60+t*90)%360},70%,60%)`; ell(-60+i*30,-540,10,10); c.fill(); }
  const br=o.bras||"bas"; [-1,1].forEach(s2=>{ c.save(); c.translate(s2*170,-640); c.rotate(br==="salut"&&s2>0?-2.4+Math.sin(t*6)*.3:s2*.1); c.fillStyle="#9aa2b0"; c.beginPath(); c.roundRect(-24,0,48,300,22); c.fill(); c.fillStyle="#5a6270"; ell(0,310,34,30); c.fill(); c.restore(); });
  c.fillStyle="#9aa2b0"; c.fillRect(-20,-720,40,50);
  c.save(); c.translate(0,-830); c.rotate(Math.sin(t*1.2)*.05);
  c.fillStyle=linear(-130,0,130,0,[[0,"#9aa2b0"],[.5,"#eef2f6"],[1,"#8a92a0"]]); c.beginPath(); c.roundRect(-130,-110,260,210,60); c.fill();
  c.fillStyle="#141824"; c.beginPath(); c.roundRect(-100,-70,200,110,40); c.fill();
  const e=o.expr||"neutre", oc=o.yeux||"#5ae0ff";
  [-1,1].forEach(s2=>{ c.save(); c.shadowColor=oc; c.shadowBlur=24; c.fillStyle=oc;
    if(e==="dort"){ c.fillRect(s2*44-22,-16,44,8); } else if(e==="sourire"||e==="content"){ c.lineWidth=8; c.strokeStyle=oc; c.beginPath(); c.arc(s2*44,-6,18,PI*1.1,PI*1.9); c.stroke(); } else { ell(s2*44,-16,18,o.cligne?2:22); c.fill(); }
    c.restore(); });
  c.strokeStyle="#c8ccd4"; c.lineWidth=6; c.beginPath(); c.moveTo(0,-110); c.lineTo(0,-170); c.stroke(); c.fillStyle=`rgba(255,80,80,${.5+.5*Math.sin(t*5)})`; ell(0,-176,14,14); c.fill();
  c.restore(); c.restore();
}
function fantome(x,y,s,o={}){ // drap flottant
  const t=o.t||0; c.save(); c.translate(x,y+Math.sin(t*2)*20); c.scale(s,s); c.globalAlpha=o.alpha??.85;
  c.fillStyle=radial(0,-400,40,520,[[0,"rgba(240,246,255,1)"],[1,"rgba(200,214,240,.85)"]]);
  c.beginPath(); c.moveTo(-200,0); for(let i=0;i<=8;i++){ c.lineTo(-200+i*50, (i%2?-40:0)+Math.sin(t*4+i)*14); } c.lineTo(200,-500); c.bezierCurveTo(200,-820,-200,-820,-200,-500); c.closePath(); c.fill();
  c.fillStyle="#141420"; ell(-60,-560,30,44); c.fill(); ell(60,-560,30,44); c.fill(); ell(0,-440,30,o.expr==="crie"?50:20); c.fill();
  c.restore();
}
function ombreHumaine(x,y,s,o={}){ // silhouette noire (inconnu, menace)
  const t=o.t||0; c.save(); c.translate(x,y); c.scale(s,s); c.globalAlpha=o.alpha??1;
  c.fillStyle=o.couleur||"#05060a";
  c.beginPath(); c.moveTo(-130,0); c.lineTo(-150,-760); c.quadraticCurveTo(0,-840,150,-760); c.lineTo(130,0); c.fill();
  ell(0,-930,100,120); c.fill();
  if(o.chapeau){ ell(0,-1020,170,28); c.fill(); c.fillRect(-90,-1150,180,130); }
  if(o.yeux){ c.save(); c.globalCompositeOperation="lighter"; [-1,1].forEach(s2=>{ glow(s2*36,-940,40,o.yeux,1); c.fillStyle="#fff"; ell(s2*36,-940,8,6); c.fill(); }); c.restore(); }
  c.restore();
}
function baleine(x,y,s,o={}){
  const t=o.t||0; c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle=linear(0,-200,0,200,[[0,"#3a4a62"],[1,"#1a2232"]]);
  c.beginPath(); c.moveTo(-500,0); c.bezierCurveTo(-480,-200,200,-220,420,-60); c.bezierCurveTo(520,0,480,120,380,120); c.bezierCurveTo(100,160,-300,120,-500,0); c.fill();
  c.beginPath(); c.moveTo(-480,0); c.lineTo(-640,-120+Math.sin(t*2)*20); c.lineTo(-600,0); c.lineTo(-660,100+Math.sin(t*2)*20); c.fill();
  c.fillStyle="#c8ccd4"; c.beginPath(); c.moveTo(-200,90); c.bezierCurveTo(0,150,300,140,420,80); c.bezierCurveTo(300,120,0,130,-200,90); c.fill();
  c.fillStyle="#0a0a10"; ell(300,-20,14,14); c.fill();
  c.restore();
}
function poupee(x,y,s,o={}){ // poupée de porcelaine en pied (robe)
  const P=P_({peau:"porcelaine",cheveux:o.cheveux||"blond",coiffure:"tresses",age:2,yeux:[60,80,120],levres:true,yeuxNoirs:o.yeuxNoirs});
  enPied(P,{haut:o.robe||"#7a2a3a",robe:true,chaussures:"#2a1a1a"},x,y,s,{t:o.t,expr:o.expr||"neutre"});
  c.save(); c.translate(x,y-930*s*.72*.92); c.scale(s,s); c.strokeStyle="rgba(60,40,40,.5)"; c.lineWidth=2; c.beginPath(); c.moveTo(30,-60); c.lineTo(48,-10); c.lineTo(40,30); c.stroke(); c.restore();
}
