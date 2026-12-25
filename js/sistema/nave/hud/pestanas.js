const TABS=['Resumen','Físico','Clima','Vida','Recursos','Terreno','Lunas','Órbita'];
function pestana(i,n){const q=i.q,m=i.m,x=i.x,src=m||q,pf=src.prof,g=gruposCuerpo(q,m,x),b=m?moonQ(m):q;
 // terreno y vida salen de la misma textura que se ve en el globo
 const bio=()=>{const t=src._hd||(src._hd=genTexture(b,src.seed,pf.tier,m?128:256,m?64:128,pf));
  return bioHTML(b,t.st,pf,!PT[b.t].rock).split('<div class="sec">Vida</div>')};
 gTit.textContent=TABS[n].toUpperCase();
 gCont.innerHTML=[
  ()=>chipClase((m?'Luna · ':'Planeta · ')+q_t(q,m))+chipsEventos(etiquetasCuerpo(q,m,x,current))+subHTML(pf)+g.vida,
  ()=>g.fisico+ringHTML(b,pf),
  ()=>g.clima,
  ()=>g.vida+(bio()[1]?'<div class="sec">Vida</div>'+bio()[1]:''),
  ()=>g.recursos+barra('Metales',x.metales,10,num(Math.round(x.metales)))+barra('Gases',x.gases,10,num(Math.round(x.gases)))+barra('Raros',x.raros,10,num(Math.round(x.raros)))+(pf.mut&&pf.mut.res!=='—'?ROW('Especial',pf.mut.res):''),
  ()=>bio()[0],
  ()=>q.moons.length?q.moons.map((l,j)=>grupo(mname(vista.pi,j),[['Tipo',l.t],['Radio',con(l.R,'km')],['Distancia',con(l.dist,'km')],['Periodo',con(l.per,'días')],['Temperatura',con(l.T-273.15,'°C')],['Atmósfera',l.atm]])).join(''):'Sin lunas',
  ()=>fichaOrbita(q,m,x)][n]();
 gCont.scrollTop=0;
 [...gTabs.children].forEach((t,k)=>t.style.borderColor=k===n?'#ffd59a':'#4a5488')}
const q_t=(q,m)=>m?m.t:q.t;
TABS.forEach((t,n)=>{const b=el('text-align:left;padding:7px 8px;border-radius:9px;border:1px solid #4a5488;background:#161a3a;color:#eceaff;font:12px system-ui',gTabs,'button');b.textContent=t;b.onclick=()=>pestana(info(vista),n)});
