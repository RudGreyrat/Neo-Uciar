let vista=null,giro=0,clave='';
const info=b=>{
 if(b.pri===1){const s=b.pj?current.binary.B:current;return{s,nombre:s.name,tipo:'Estrella '+s.code,km:s.R*696000,rad:b.r/2.4}}
 const q=current.planets[b.pi],p=planetData[b.pi],m=b.pri===3?q.moons[b.pj]:null,nombre=m?mname(b.pi,b.pj):pname(b.pi);
 return{q,m,x:detalleCuerpo(q,m,nombre),mesh:m?p.moons[b.pj]:p,nombre,tipo:m?'Luna '+m.t.toLowerCase():q.t,km:m?m.R:q.R*6371,rad:b.r/1.17}};
const fila=(a,v)=>'<div><span style="color:#9c9ec4">'+a+':</span> '+v+'</div>';
const datos=i=>{if(i.s){const x=detalleEstrella(i.s),e=etiquetasEstrella(i.s,x)[0];
  return fila('Superficie',num(i.s.T)+' K')+fila('Luminosidad',num(i.s.L)+' × Sol')+fila('Actividad',nivel(x.actividad)||'nula')+(e?fila('Evento',e.nombre):'')}
 const x=i.x,e=etiquetasCuerpo(i.q,i.m,x,current)[0];
 const pf=(i.m||i.q).prof;
 return fila('Tipo',pf.sub.name+(pf.mut?' ✦ '+pf.mut.name:''))+fila('Gravedad',num(x.g)+' g')+fila('Atmósfera',i.m?i.m.atm:(x.P?num(x.P)+' atm · ':'')+i.q.gas)+fila('Temperatura',num(x.T)+' °C')+fila('Habitabilidad',num(Math.round(x.hab))+' %')+(x.W?fila('Agua',num(x.W)+' %'):'')+fila('Vida',['Sin detectar','Microbiana','Simple','Compleja','Exuberante'][pf.tier])+(i.m?'':fila('Lunas',i.q.moons.length))+(e?fila('Evento',e.nombre):'')};
const barra=(a,v,max,t)=>'<div style="display:flex;justify-content:space-between"><span>'+a+'</span><span>'+t+'</span></div><div style="height:5px;background:#2a2f55;border-radius:3px"><div style="height:5px;border-radius:3px;background:#8fd0ff;width:'+Math.min(100,v/max*100)+'%"></div></div>';
