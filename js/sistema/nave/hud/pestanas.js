const TABS=['Resumen','Órbita','Recursos','Lunas','Físico','Clima','Vida','Terreno'];
const ICONOS=['M4 5h16v14H4zM8 15v-3M12 15V9M16 15v-5','M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M3 16c-2-4 12-12 17-9s-9 13-15 11','M12 3l8 5v8l-8 5-8-5V8zM4 8l8 5 8-5M12 13v8','M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10','M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M4 12h16M12 4c5 4 5 12 0 16','M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11-1 5 5 0 0 0 1 9','M5 19C5 9 11 5 20 4c0 10-5 15-15 15zM5 19l8-8','M3 18l6-10 4 6 3-4 5 8z'];
// cabecera: miniatura, nombre, tipo y el aviso más grave
function cabecera(i){const {q,m,x}=i,c=(m?MC[m.t]:PC[q.t])||'#9ca3af',av=peligros(i)[0];
 gNom.innerHTML='<div style="flex:none;width:38px;height:38px;border-radius:50%;background:radial-gradient(circle at 32% 30%,#fff8,'+c+' 35%,#05070d)"></div><div><b style="font-size:17px">'+i.nombre+'</b> <span style="color:#a9bdd3">'+i.tipo+'</span>'+(av?'<div style="color:#ff6b5e;font-weight:700">⚠ '+av[0]+': '+av[1]+'</div>':'<div style="color:#7fd6a8">Sin peligros graves</div>')+'</div>'}
// riesgos calculados con los datos del cuerpo, el peor primero
function peligros(i){const x=i.x,l=[];
 if(x.rad>8)l.push(['Radiación extrema',num(x.rad)+' × Tierra']);
 if(x.T>120||x.T<-150)l.push([x.T>0?'Calor extremo':'Frío extremo',num(x.T)+' °C']);
 if(x.tormentas>60)l.push(['Tormentas',nivel(x.tormentas)]);
 if(x.volc>60)l.push(['Volcanismo',nivel(x.volc)]);
 if(x.g>2)l.push(['Gravedad alta',num(x.g)+' g']);
 return l}
const fichaRiesgos=i=>'<div class="sec">Riesgos y estado</div>'+(peligros(i).map(p=>'<div style="margin:4px 0">'+p[0]+': <b style="color:#ff8a70">'+p[1]+'</b></div>').join('')||'Sin peligros graves');
const recurso=(n,v,c)=>'<div style="margin:8px 0"><div style="display:flex;justify-content:space-between"><span>'+n+'</span><b>'+Math.round(v)+'/10</b></div><div style="height:7px;margin-top:3px;border-radius:4px;background:#1c2c44"><div style="width:'+Math.min(100,v*10)+'%;height:100%;border-radius:4px;background:'+c+'"></div></div></div>';
function pestana(i,n){const q=i.q,m=i.m,x=i.x,src=m||q,pf=src.prof,g=gruposCuerpo(q,m,x),b=m?moonQ(m):q;
 // terreno y vida salen de la misma textura que se ve en el globo
 const bio=()=>{const t=src._hd||(src._hd=genTexture(b,src.seed,pf.tier,m?128:256,m?64:128,pf));
  return bioHTML(b,t.st,pf,!PT[b.t].rock).split('<div class="sec">Vida</div>')};
 gTit.textContent=TABS[n];gPan.style.display='flex';
 gCont.innerHTML={
  'Resumen':()=>chipClase((m?'Luna · ':'Planeta · ')+(m?m.t:q.t))+chipsEventos(etiquetasCuerpo(q,m,x,current))+subHTML(pf)+g.vida+fichaRiesgos(i),
  'Órbita':()=>fichaOrbita(q,m,x),
  'Recursos':()=>'<div class="sec">Recursos disponibles</div>'+recurso('Metales',x.metales,'#e08a4a')+recurso('Gases',x.gases,'#55c8f0')+recurso('Elementos raros',x.raros,'#b6a2f0')+(pf.mut&&pf.mut.res!=='—'?ROW('Especial',pf.mut.res):'')+fichaRiesgos(i),
  'Lunas':()=>q.moons.length?q.moons.map((l,j)=>grupo(mname(vista.pi,j),[['Tipo',l.t],['Radio',con(l.R,'km')],['Distancia',con(l.dist,'km')],['Periodo',con(l.per,'días')],['Temperatura',con(l.T-273.15,'°C')],['Atmósfera',l.atm]])).join(''):'Sin lunas',
  'Físico':()=>g.fisico+ringHTML(b,pf),
  'Clima':()=>g.clima,
  'Vida':()=>g.vida+(bio()[1]?'<div class="sec">Vida</div>'+bio()[1]:''),
  'Terreno':()=>bio()[0]}[TABS[n]]();
 gCont.scrollTop=0;
 [...gTabs.children].forEach((t,k)=>{t.style.borderColor=k===n?'#5fd4f0':'#3d5a78';t.style.background=k===n?'#123f55':'#0c1626e8';t.style.boxShadow=k===n?'0 0 8px #5fd4f066':'none'})}
TABS.forEach((t,n)=>{const b=el('flex:none;display:flex;align-items:center;gap:8px;min-height:26px;padding:0 10px;border-radius:7px;border:1px solid #3d5a78;color:#e6f1fb;font:12px system-ui;text-align:left',gTabs,'button');
 b.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="'+ICONOS[n]+'"/></svg>'+t;b.onclick=()=>pestana(info(vista),n)});
