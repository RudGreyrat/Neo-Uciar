function binHTML(s){
  const b=s.binary;if(!b)return '';const B=b.B;
  return '<div class="sec">Sistema binario</div>'+ROW('Configuración',b.cfg==='P'?'Circumbinaria: los planetas orbitan a ambas':'Planetas alrededor de la principal')+
    ROW('Separación entre estrellas',fmt(b.sep,b.sep<10?2:0)+' UA')+ROW('Periodo orbital',b.period<1?fmt(b.period*365.25,1)+' días':fmt(b.period,1)+' años')+
    ROW('Excentricidad',fmt(b.ecc,2))+ROW('Órbitas estables',b.cfg==='S'?'a < '+fmt(b.sep/3,1)+' UA':'a > '+fmt(b.sep*3,2)+' UA')+
    ROW('Luminosidad conjunta',fmt(s.L+B.L,2)+' L☉')+
    '<div class="row" style="cursor:pointer" data-star="1"><span>Compañera</span><span>'+B.name+' · '+B.spec+' ›</span></div>';
}
