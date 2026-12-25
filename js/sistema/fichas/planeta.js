function openPlanet(i){
  const q=current.planets[i];
  const h='<div class="sec">Órbita</div>'+ROW('Zona',q.zone)+ROW('Distancia a la estrella',fmt(q.a,3)+' UA')+
   ROW('Excentricidad',fmt(q.ecc,2)+' ('+fmt(q.T/Math.sqrt(1+q.ecc))+' a '+fmt(q.T/Math.sqrt(1-q.ecc))+' K)')+ROW('Año',q.year<1000?fmt(q.year,1)+' días':fmt(q.year/365.25,1)+' años')+ROW('Día',q.day?fmt(q.day,1)+' h':'Acoplado por marea')+
   '<div class="sec">Físicos</div>'+ROW('Tamaño (radio)',fmt(q.R,2)+' R⊕ ('+fmt(q.R*6371)+' km)')+ROW('Masa',fmt(q.M,2)+' M⊕')+
   ROW('Gravedad',fmt(q.g,2)+' g ('+fmt(q.g*9.81,1)+' m/s²)')+ROW('Densidad',fmt(q.rho,2)+' g/cm³')+ROW('Anillos',q.rings?'Sí':'No')+
   '<div class="sec">Clima y atmósfera</div>'+ROW('Temperatura',fmt(q.T)+' K ('+fmt(q.T-273.15)+' °C)')+
   ROW('Presión',q.P===null?'Sin superficie sólida':fmt(q.P,2)+' atm')+ROW('Oxígeno',fmt(q.O,1)+' %')+ROW('Atmósfera',q.gas)+ROW('Agua / hielo',fmt(q.W)+' %')+
   '<div class="sec">Habitabilidad</div>'+ROW('Veredicto',q.hab)+
   (q.moons.length?'<div class="sec">Lunas ('+q.moons.length+')</div>'+q.moons.map((m,j)=>'<div class="row" style="cursor:pointer" data-pi="'+i+'" data-mj="'+j+'"><span><span style="color:'+MC[m.t]+'">●</span> '+mname(i,j)+'</span><span>'+m.t+' · '+fmt(m.R)+' km</span></div>').join(''):'');
  const V=planetView(q,q);curReopen=()=>openPlanet(i);
  showModal(pname(i),q.t+' · orbita '+current.name,pcol(q),V.pre+h+V.post);V.start();
}
