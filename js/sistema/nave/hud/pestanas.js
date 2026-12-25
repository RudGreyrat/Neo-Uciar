const TABS=['Resumen','Órbita y físico','Recursos','Lunas','Clima y terreno','Vida'];
const ICONOS=['M4 5h16v14H4zM8 15v-3M12 15V9M16 15v-5','M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M3 16c-2-4 12-12 17-9s-9 13-15 11','M12 3l8 5v8l-8 5-8-5V8zM4 8l8 5 8-5M12 13v8','M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10','M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11-1 5 5 0 0 0 1 9','M5 19C5 9 11 5 20 4c0 10-5 15-15 15zM5 19l8-8'];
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
// lectura de juego: pocas líneas que ayudan a decidir; el detalle queda plegado
let notaSector='',lunaSel=0;
const SEM={v:'#7fd6a8',a:'#ffd58a',r:'#ff8a70'};
const dato=(k,v,c)=>'<div style="display:flex;justify-content:space-between;gap:10px;margin:5px 0"><span style="color:#a9bdd3">'+k+'</span><b style="text-align:right;color:'+(SEM[c]||'#e6f1fb')+'">'+v+'</b></div>';
const nota=t=>'<div style="margin:8px 0;padding:6px 9px;border-left:2px solid #6fc3e8;background:#12243a;font-style:italic">'+t+'</div>';
const sec=t=>'<div class="sec">'+t+'</div>';
const desglose=h=>'<details style="margin-top:8px"><summary style="cursor:pointer;color:#6fc3e8;padding:5px 0">Ver desglose</summary>'+h+'</details>';
const limita=x=>!x.solido?'Sin superficie sólida':x.T>60?'Exceso térmico':x.T<-30?'Frío extremo':x.P<.1?'Falta atmósfera':!x.W?'Falta agua estable':x.volc>60?'Exceso de ceniza volcánica':'Sin limitante grave';
const barraT=(n,v)=>{v=Math.round(Math.max(0,Math.min(100,v)));return dato(n,v+' %',v>66?'v':v>33?'a':'r')+'<div style="height:5px;border-radius:3px;background:#1c2c44"><div style="width:'+v+'%;height:100%;border-radius:3px;background:'+SEM[v>66?'v':v>33?'a':'r']+'"></div></div>'};
function extraccion(x){return !x.solido?['Atmosférica','a']:x.volc>60?['Riesgo térmico','r']:x.metales+x.raros>11?['Superficial','v']:['Profunda','a']}
function mineral(n,v,uso,c){return recurso(n,v,c)+'<div style="font-size:11px;color:#a9bdd3;margin-top:-4px">Pureza '+(v>6.5?'alta':v>3.5?'media':'baja')+' · Uso: '+uso+'</div>'}
function diagrama(q){const e=Math.min(.9,q.ecc||0),b=34*Math.sqrt(1-e*e);
 return '<svg viewBox="0 0 240 84" style="display:block;width:100%;height:58px"><ellipse cx="120" cy="42" rx="100" ry="'+b+'" fill="none" stroke="#5fd4f0"/><circle cx="'+(120-100*e)+'" cy="42" r="6" fill="#ffd58a"/><circle cx="20" cy="42" r="3" fill="#e6f1fb"/><circle cx="220" cy="42" r="3" fill="#e6f1fb"/></svg>'+dato('Periapsis (más cerca)',num(q.a*(1-e))+' UA')+dato('Apoapsis (más lejos)',num(q.a*(1+e))+' UA')}
// compara la temperatura real con la que daría solo la luz de la estrella
function porque(q){const eq=278*Math.pow(current.L||1,.25)/Math.sqrt(q.a);
 return q.T-eq>40?'Más cálido de lo que explica su distancia: retiene calor (atmósfera o calor interno).':eq-q.T>40?'Más frío de lo esperado: refleja buena parte de la luz.':'La temperatura encaja con la luz de su estrella a '+num(q.a)+' UA.'}
function vOrbita(i){const {q,m,x}=i;if(m)return fichaOrbita(q,m,x);
 const s=(q.ecc||0)*3+x.inclinacion/45,residuos=q.rings||(current.belts||[]).some(b=>Math.abs(b.a-q.a)<q.a*.5);
 return diagrama(q)+dato('Coste de llegada',s<.6?'Fácil':s<1.2?'Tenso':'Caro',s<.6?'v':s<1.2?'a':'r')+dato('Día y noche',!x.dia?'Cara fija al sol':x.dia<30?'Rotación rápida':'Exposición larga')+dato('Estabilidad',residuos?'Con residuos o anillos':'Órbita limpia',residuos?'a':'v')
  +nota((q.year>3650?'Año largo: estaciones muy lentas. ':q.year<100?'Año corto: estaciones rápidas. ':'')+porque(q))+desglose(fichaOrbita(q,m,x))}
function vRecursos(i){const {x}=i,pf=(i.m||i.q).prof,e=extraccion(x),esp=pf.mut&&pf.mut.res!=='—';
 return dato('Extracción',e[0],e[1])+mineral('Metales',x.metales,'casco','#e08a4a')+mineral('Gases',x.gases,'combustible','#55c8f0')+mineral('Elementos raros',x.raros,'comercio','#b6a2f0')
  +(esp?nota('<b>'+pf.mut.res+'</b> ('+pf.mut.name+'): valor comercial extra.'):'')+(x.volc>60?nota('El calor volcánico exigirá blindaje térmico para extraer.'):'')}
function vLunas(i){const {q}=i;if(!q.moons.length)return nota('Sin satélites detectados.');
 const j=Math.min(lunaSel,q.moons.length-1),l=q.moons[j],g=l.g/9.81,uso=g>.25?'Trampa gravitatoria':l.atm.startsWith('Densa')||l.viva?'Relevo':'Cantera';
 return '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px">'+q.moons.map((u,k)=>'<button data-l="'+k+'" style="padding:4px 9px;border-radius:6px;color:#e6f1fb;border:1px solid '+(k===j?'#5fd4f0':'#3d5a78')+';background:'+(k===j?'#123f55':'transparent')+'">'+mname(vista.pi,k)+'</button>').join('')+'</div>'
  +dato('Tipo',l.t)+dato('Gravedad',(g<.1?'Muy baja':g<.25?'Baja':'Media')+' ('+num(g)+' g)')+dato('Utilidad',uso)+dato('Aterrizaje',g<.25?'Poco combustible':'Más combustible de subida',g<.25?'v':'a')
  +desglose(grupo('Datos',[['Radio',con(l.R,'km')],['Distancia',con(l.dist,'km')],['Periodo',con(l.per,'días')],['Temperatura',con(l.T-273.15,'°C')],['Atmósfera',l.atm]]))}
function vFisico(i,g){const {x}=i;return dato('Construcción',!x.solido?'Solo plataformas flotantes':x.g>1.6?'Masa de bases limitada':x.g<.3?'Requiere anclajes':'Sin límite especial',x.g>1.6||x.g<.3?'a':'v')+dato('Escudo magnético',x.campo>.5?'Útil':'Débil',x.campo>.5?'v':'a')+desglose(g.fisico)}
function vClima(i,g){const {q,m,x}=i,acido=x.P>.5&&/S[O₂]|azufre/i.test(m?m.atm:q.gas),cor=acido?'Alta':x.volc>60||x.tormentas>60?'Media':'Baja',vis=x.tormentas>60?'Tormenta activa':x.volc>60?'Ceniza':'Despejada',fr=x.P>2?'Alta':x.P>.2?'Media':'Baja';
 const c=v=>v==='Alta'?'r':v==='Media'?'a':'v';
 return dato('Corrosión',cor,c(cor))+dato('Visibilidad orbital',vis,vis==='Despejada'?'v':'a')+dato('Fricción de entrada',fr,c(fr))+desglose(g.clima)}
function vVida(i,g){const {x}=i,pf=(i.m||i.q).prof;
 return dato('Señal',pf.tier?['Biofirma microbiana','Vida simple','Vida compleja','Vida exuberante'][pf.tier-1]:x.W?'Química base':'Sin biofirma')+dato('Factor limitante',limita(x))
  +(x.solido?sec('Para terraformar')+barraT('Temperatura',100-Math.abs(x.T-15)*1.5)+barraT('Atmósfera',x.P>1?100/x.P:x.P*100)+barraT('Agua',x.W*2)+barraT('Estabilidad volcánica',100-x.volc):'')+desglose(g.vida)}
const recurso=(n,v,c)=>'<div style="margin:8px 0"><div style="display:flex;justify-content:space-between"><span>'+n+'</span><b>'+Math.round(v)+'/10</b></div><div style="height:7px;margin-top:3px;border-radius:4px;background:#1c2c44"><div style="width:'+Math.min(100,v*10)+'%;height:100%;border-radius:4px;background:'+c+'"></div></div></div>';
function pestana(i,n){const q=i.q,m=i.m,x=i.x,src=m||q,pf=src.prof,g=gruposCuerpo(q,m,x),b=m?moonQ(m):q;
 // terreno y vida salen de la misma textura que se ve en el globo
 const bio=()=>{const t=src._hd||(src._hd=genTexture(b,src.seed,pf.tier,m?128:256,m?64:128,pf));
  return bioHTML(b,t.st,pf,!PT[b.t].rock).split('<div class="sec">Vida</div>')};
 const e=extraccion(x);notaSector=(pf.mut&&pf.mut.res!=='—'?' · +'+pf.mut.res:'')+' · Extracción: '+e[0].toLowerCase();
 gCont.onclick=ev=>{const d=ev.target.dataset.l;if(d!==undefined){lunaSel=+d;pestana(i,n)}};
 gTit.textContent=TABS[n];gPan.style.display='flex';
 gCont.innerHTML={
  'Resumen':()=>chipClase((m?'Luna · ':'Planeta · ')+(m?m.t:q.t))+chipsEventos(etiquetasCuerpo(q,m,x,current))+dato('Factor limitante',limita(x))+dato('Habitabilidad',Math.round(x.hab)+' %')+desglose(subHTML(pf)),
  'Órbita y físico':()=>sec('Órbita')+vOrbita(i)+sec('Físico')+vFisico(i,g)+ringHTML(b,pf),
  'Recursos':()=>vRecursos(i),
  'Lunas':()=>vLunas(i),
  'Clima y terreno':()=>vClima(i,g)+desglose(bio()[0]).replace('Ver desglose','Ver terreno'),
  'Vida':()=>vVida(i,g),
 }[TABS[n]]();
 gCont.scrollTop=0;
 [...gTabs.children].forEach((t,k)=>{t.style.borderColor=k===n?'#5fd4f0':'#3d5a78';t.style.background=k===n?'#123f55':'#0c1626e8';t.style.boxShadow=k===n?'0 0 8px #5fd4f066':'none'})}
TABS.forEach((t,n)=>{const b=el('flex:none;display:flex;align-items:center;gap:8px;min-height:26px;padding:0 10px;border-radius:7px;border:1px solid #3d5a78;color:#e6f1fb;font:12px system-ui;text-align:left',gTabs,'button');
 b.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="'+ICONOS[n]+'"/></svg>'+t;b.onclick=()=>pestana(info(vista),n)});
