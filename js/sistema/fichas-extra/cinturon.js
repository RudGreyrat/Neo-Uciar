function openBelt(b){
  const M=current.M+(current.binary&&current.binary.cfg==='P'?current.binary.B.M:0),y=Math.pow(b.a,1.5)/Math.sqrt(M);
  showModal(b.kind,'Cinturón de '+current.name,b.icy?'#bae6fd':'#c49a6c',
    '<div class="sec">Órbita</div>'+ROW('Zona',b.zone)+ROW('Distancia',fmt(b.a,2)+' UA')+ROW('Ancho',fmt(b.w,2)+' UA')+ROW('Periodo',y<1?fmt(y*365.25)+' días':fmt(y,1)+' años')+
    '<div class="sec">Composición</div>'+ROW('Tipo',b.comp)+ROW('Masa total',fmt(b.mass,4)+' M⊕')+ROW('Objetos > 1 km','≈ '+fmt(b.n))+
    ROW('Cuerpo mayor',fmt(b.big)+' km de radio (planeta enano)')+htmlRecursos(recursosCinturon(b)));
}
