function openMoon(i,j){
  const q=current.planets[i],m=q.moons[j];
  const h='<div class="sec">Datos</div>'+ROW('Tipo',m.t)+'<div class="row" style="cursor:pointer" data-pi="'+i+'"><span>Planeta</span><span>'+pname(i)+' ›</span></div>'+
   ROW('Radio',fmt(m.R)+' km')+ROW('Masa',fmt(m.Mk/7.342e22,2)+' M☾')+ROW('Gravedad',fmt(m.g,2)+' m/s²')+ROW('Densidad',fmt(m.rho,2)+' g/cm³')+
   ROW('Distancia al planeta',fmt(m.dist)+' km')+ROW('Periodo orbital',fmt(m.per,1)+' días')+ROW('Día',m.day?fmt(m.day,1)+' h':'Acoplada por marea ('+fmt(m.per,1)+' días)')+ROW('Temperatura',fmt(m.T)+' K ('+fmt(m.T-273.15)+' °C)')+
   ROW('Atmósfera',m.atm)+ROW('Habitabilidad',m.hab||'Inhabitable');
  const V=planetView(moonQ(m),m);curReopen=()=>openMoon(i,j);
  showModal(mname(i,j),'Luna de '+pname(i),MC[m.t],V.pre+h+V.post);V.start();
}
