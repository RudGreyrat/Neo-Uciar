function openPlanet(i){
 const q=current.planets[i],x=detalleCuerpo(q,null,pname(i));
 const h=chipClase('Planeta · '+q.t)+chipsEventos(etiquetasCuerpo(q,null,x,current))
  +fichaOrbita(q,null,x)
  +fichaCuerpo(q,null,x)
  +(q.moons.length?'<div class="sec">Lunas ('+q.moons.length+')</div>'+q.moons.map((m,j)=>'<div class="row" style="cursor:pointer" data-pi="'+i+'" data-mj="'+j+'"><span><span style="color:'+MC[m.t]+'">●</span> '+mname(i,j)+'</span><span>'+m.t+' · '+num(m.R)+' km</span></div>').join(''):'');
 const V=planetView(q,q);curReopen=()=>openPlanet(i);
 showModal(pname(i),'Orbita '+current.name,pcol(q),V.pre+h+V.post);V.start();
}
