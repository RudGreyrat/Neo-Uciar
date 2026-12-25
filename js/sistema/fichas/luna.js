function openMoon(i,j){
 const q=current.planets[i],m=q.moons[j],x=detalleCuerpo(q,m,mname(i,j));
 const h=chipClase('Luna · '+m.t)+chipsEventos(etiquetasCuerpo(q,m,x,current))
  +'<div class="row" style="cursor:pointer" data-pi="'+i+'"><span>Planeta</span><span>'+pname(i)+' ›</span></div>'
  +fichaOrbita(q,m,x)
  +fichaCuerpo(q,m,x);
 const V=planetView(moonQ(m),m);curReopen=()=>openMoon(i,j);
 showModal(mname(i,j),'Luna de '+pname(i),MC[m.t],V.pre+h+V.post);V.start();
}
