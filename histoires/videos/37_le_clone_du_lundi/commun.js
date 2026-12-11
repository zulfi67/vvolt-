// Commun aux deux versions : sous-titres, titres, timeline GSAP et lecteur.
// Chaque page définit window.renderAt(t) qui dessine l'image à l'instant t.
window.DUREE = window.EP_DUREE || 84;
window.__timelines = window.__timelines || {};
(function(){
  const root = document.getElementById("root");
  const S = window.EP_S || [
    [0.8, 4.6, "Dans un village isolé appelé <b>Valombre</b>…"],
    [5.0, 8.4, "Chaque année, pendant <b>sept jours</b>…"],
    [8.6, 11.8, "personne ne sort après le <b>coucher du soleil</b>."],
    [12.2, 15.4, "Car chaque nuit, une <b>créature</b> traverse le village."],
    [15.8, 19.2, "Personne ne sait d'où elle vient."],
    [19.6, 23.2, "Mais elle connaît le <b>prénom</b> de chaque habitant."],
    [23.8, 27.0, "<b>Noah</b>, 19 ans, arrive chez son grand-père."],
    [27.2, 30.0, "Il trouve cette histoire <b>ridicule</b>."],
    [35.6, 39.6, "<i>« Noah… c'est moi. Ouvre-moi. »</i>", "voix"],
    [40.0, 42.8, "C'est la voix de sa <b>mère</b>."],
    [43.0, 46.0, "Mais sa mère habite à <b>400 kilomètres</b>."],
    [46.4, 49.6, "<i>« Ne réponds pas. »</i>", "papi"],
    [50.2, 53.8, "Noah regarde discrètement par la fenêtre…"],
    [54.2, 58.0, "Une silhouette <b>immense</b>. Immobile. Elle fixe la maison."],
    [58.4, 60.4, "Son téléphone vibre."],
    [66.6, 69.4, "Noah se retourne vers son grand-père…"],
    [69.6, 72.2, "Le fauteuil est <b>vide</b>."],
    [73.4, 77.6, "<i>« Tu aurais dû rester dans ton lit. »</i>", "voix"],
  ];
  const T = window.EP_T || [ // gros titres [texte, début, fin, classe]
    ["VALOMBRE", .2, 3.6, "titre"],
    ["21:00", 30.4, 32.2, "titre heure"],
    ["TOC.", 32.5, 35.3, "toc t1"], ["TOC.", 33.3, 35.3, "toc t2"], ["TOC.", 34.1, 35.3, "toc t3"],
    ["FIN DE L'ÉPISODE 1", 78.6, 84.2, "fin"],
    ["La règle interdite", 79.6, 84.2, "fin2"],
  ];
  const css = document.createElement("style"); css.textContent = `
  .st{position:absolute;left:60px;right:60px;bottom:430px;text-align:center;font-family:"Georgia","Times New Roman",serif;font-weight:700;font-size:64px;line-height:1.18;color:#f3ede2;opacity:0;z-index:5;
      text-shadow:0 3px 0 #000,0 0 24px rgba(0,0,0,.95),0 0 60px rgba(0,0,0,.8)}
  .st b{color:#ff4a3d;font-weight:900}
  .st i{font-style:italic}
  .st.voix{color:#ffd9d2;letter-spacing:1px} .st.voix i{color:#ffcfc7}
  .st.papi{color:#ffe2b0}
  .st .mot{display:inline-block;opacity:0}
  .gt{position:absolute;left:0;right:0;text-align:center;opacity:0;z-index:6;font-family:"Georgia",serif;color:#efe6d6}
  .titre{top:330px;font-size:150px;letter-spacing:22px;font-weight:900;text-shadow:0 0 40px rgba(0,0,0,.9),0 0 90px rgba(120,0,0,.6)}
  .heure{top:300px;font-size:200px;letter-spacing:8px;font-family:"Courier New",monospace;color:#ff3b2f;text-shadow:0 0 40px rgba(255,40,30,.8)}
  .toc{font-size:150px;font-weight:900;color:#fff;text-shadow:0 0 30px #000,0 0 70px rgba(200,0,0,.7)}
  .t1{top:300px}.t2{top:500px}.t3{top:700px}
  .fin{top:780px;font-size:84px;font-weight:900;letter-spacing:6px;color:#ff3b2f;text-shadow:0 0 40px rgba(255,0,0,.6)}
  .fin2{top:900px;font-size:62px;font-style:italic;color:#d8cfc0}`;
  document.head.appendChild(css);
  const tl = gsap.timeline({ paused: true });
  function enMots(el){ const out=[]; [...el.childNodes].forEach(n=>{
      if(n.nodeType===3){ n.textContent.split(/(\s+)/).forEach(m=>{ if(!m) return;
        if(/^\s+$/.test(m)) out.push(document.createTextNode(m)); else { const s=document.createElement("span"); s.className="mot"; s.textContent=m; out.push(s);} }); }
      else { // élément (b / i) : on découpe son contenu aussi
        const tag=n.tagName.toLowerCase(); n.textContent.split(/(\s+)/).forEach(m=>{ if(!m) return;
          if(/^\s+$/.test(m)) out.push(document.createTextNode(m)); else { const s=document.createElement("span"); s.className="mot"; const e=document.createElement(tag); e.textContent=m; s.appendChild(e); out.push(s);} }); } });
    el.replaceChildren(...out); return el.querySelectorAll(".mot"); }
  S.forEach(([a,b,html,cl])=>{
    const el=document.createElement("div"); el.className="st"+(cl?" "+cl:""); el.innerHTML=html; root.appendChild(el);
    const mots=enMots(el), lent = cl==="voix";
    tl.fromTo(el,{opacity:0},{opacity:1,duration:.01},a);
    tl.fromTo(mots,{opacity:0,y:22,scale:.9,filter:"blur(8px)"},{opacity:1,y:0,scale:1,filter:"blur(0px)",duration:lent?.6:.32,ease:"expo.out",stagger:lent?.22:.085},a);
    tl.to(el,{opacity:0,y:-10,filter:"blur(6px)",duration:.18,ease:"power2.in"},b-.18);
  });
  T.forEach(([txt,a,b,cl])=>{
    const el=document.createElement("div"); el.className="gt "+cl; el.textContent=txt; root.appendChild(el);
    if(cl.startsWith("toc")) tl.fromTo(el,{opacity:0,scale:1.8,filter:"blur(10px)"},{opacity:1,scale:1,filter:"blur(0px)",duration:.14,ease:"expo.out"},a);
    else tl.fromTo(el,{opacity:0,scale:1.6,filter:"blur(16px)"},{opacity:1,scale:1,filter:"blur(0px)",duration:cl.startsWith("fin")?1.0:.55,ease:"expo.out"},a);
    tl.to(el,{opacity:0,filter:"blur(10px)",duration:.25,ease:"power2.in"},b-.25);
  });
  tl.to({}, {duration: window.DUREE}, 0);
  window.__timelines["main"] = tl;
  const draw = () => window.renderAt && window.renderAt(tl.time());
  tl.eventCallback("onUpdate", draw);
  window.addEventListener("hf-seek", e => { pilote=true; tl.pause(); root.style.transform=""; window.renderAt && window.renderAt(e.detail.time); });
  let pilote=false;
  function fit(){ if(pilote) return; const w=+root.dataset.width,h=+root.dataset.height,k=Math.min(innerWidth/w,innerHeight/h);
    root.style.transformOrigin="0 0"; root.style.transform=`translate(${(innerWidth-w*k)/2}px,${(innerHeight-h*k)/2}px) scale(${k})`; document.body.style.overflow="hidden"; }
  tl.eventCallback("onComplete",()=>{ if(!pilote) tl.restart(); });
  window.__pret = () => { if(pilote || window.__hfThreeTime || navigator.webdriver) return; fit(); addEventListener("resize",fit); tl.play(); };
})();
// Utilitaires de temps partagés
window.U = {
  clamp:(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),
  lerp:(a,b,u)=>a+(b-a)*u,
  doux:t=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,t))),
  expoOut:t=>t>=1?1:1-Math.pow(2,-10*Math.max(0,t)),
  prog:(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a))),
};
