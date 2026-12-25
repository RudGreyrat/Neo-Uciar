function openMoon(i,j){
 const q=current.planets[i],m=q.moons[j],x=detalleCuerpo(q,m,mname(i,j));
 const h=chipClase('Luna · '+m.t)+chipsEventos(etiquetasCuerpo(q,m,x,current))
  +'<div class="row" style="cursor:pointer" data-pi="'+i+'"><span>Planeta</span><span>'+pname(i)+' ›</span></div>'
  +grupo('Órbita',[['Al planeta',con(m.dist,'km')],['En radios del planeta',num(m.dist/(q.R*6371))],['Periodo',con(m.per,'días')],['Acoplada',m.day?'No':'Sí'],['Día',m.day?con(m.day,'h'):con(m.per,'días')]])
  +fichaCuerpo(q,m,x);
 const V=planetView(moonQ(m),m);curReopen=()=>openMoon(i,j);
 showModal(mname(i,j),'Luna de '+pname(i),MC[m.t],V.pre+h+V.post);V.start();
}
