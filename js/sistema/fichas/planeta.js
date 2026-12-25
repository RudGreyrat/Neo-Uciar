function openPlanet(i){
 const q=current.planets[i],x=detalleCuerpo(q,null,pname(i));
 const h=chipClase('Planeta · '+q.t)+chipsEventos(etiquetasCuerpo(q,null,x,current))
  +grupo('Órbita',[['Zona',q.zone],['A la estrella',con(q.a,'UA')],['Año',q.year<1000?con(q.year,'días'):con(q.year/365.25,'años')],['Día',x.dia?con(x.dia,'h'):'Acoplado'],['Inclinación',con(x.inclinacion,'°')],['Excentricidad',num(q.ecc)],['Anillos',q.rings?'Sí':null]])
  +fichaCuerpo(q,null,x)
  +(q.moons.length?'<div class="sec">Lunas ('+q.moons.length+')</div>'+q.moons.map((m,j)=>'<div class="row" style="cursor:pointer" data-pi="'+i+'" data-mj="'+j+'"><span><span style="color:'+MC[m.t]+'">●</span> '+mname(i,j)+'</span><span>'+m.t+' · '+num(m.R)+' km</span></div>').join(''):'');
 const V=planetView(q,q);curReopen=()=>openPlanet(i);
 showModal(pname(i),'Orbita '+current.name,pcol(q),V.pre+h+V.post);V.start();
}
