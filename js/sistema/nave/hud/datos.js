let vista=null,giro=0,clave='';
const info=b=>{const q=current.planets[b.pi],p=planetData[b.pi],m=b.pri===3?q.moons[b.pj]:null;
 return{q,m,mesh:m?p.moons[b.pj]:p,nombre:m?mname(b.pi,b.pj):pname(b.pi),tipo:m?'Luna '+m.t.toLowerCase():q.t,km:m?m.R:q.R*6371,rad:b.r/1.17}};
const fila=(a,v)=>'<div><span style="color:#9c9ec4">'+a+':</span> '+v+'</div>';
const datos=i=>{const d=i.m||i.q;return fila('Gravedad',i.m?fmt(i.m.g/9.81,2)+' g':fmt(d.g,2)+' g')+fila('Atmósfera',i.m?i.m.atm:(i.q.P===null?'':fmt(i.q.P,2)+' atm · ')+i.q.gas)+fila('Temperatura',fmt(d.T-273.15)+' °C')+(i.m?'':fila('Lunas',i.q.moons.length))};
const barra=(a,v,max,t)=>'<div style="display:flex;justify-content:space-between"><span>'+a+'</span><span>'+t+'</span></div><div style="height:5px;background:#2a2f55;border-radius:3px"><div style="height:5px;border-radius:3px;background:#8fd0ff;width:'+Math.min(100,v/max*100)+'%"></div></div>';
