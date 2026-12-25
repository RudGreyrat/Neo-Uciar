function renderInfo(s){
  document.getElementById('starName').textContent=s.name;
  document.getElementById('starDesig').textContent=s.desig+' · Clase '+s.code+' · '+s.spec;
  document.getElementById('starLabel').textContent=s.name+(s.binary?' A+B':'')+' · '+s.code+' · '+s.spec;
  document.getElementById('dot').style.background=s.colors.corona;
  const R=(k,v)=>`<div class="row"><span>${k}</span><span>${v}</span></div>`;
  const p=s.params;
  starHTML=(s,full)=>
   `<div class="sec">Clasificación</div>`+R('Clase (NMS)',s.code)+R('Tipo espectral',s.spec)+R('Categoría',s.cls)+
   `<div class="sec">Física</div>`+R('Temp. superficial',fmt(s.T)+' K')+R('Temp. núcleo',s.Tc>=1e9?fmt(s.Tc/1e9,1)+' × 10⁹ K':fmt(s.Tc/1e6,1)+' M K')+
   R('Masa',fmt(s.M,2)+' M☉')+R('Radio',fmt(s.R,s.R<.1?5:2)+' R☉ ('+fmt(s.R*695700)+' km)')+R('Metalicidad [Fe/H]',(s.met>0?'+':'')+fmt(s.met,2))+R('Actividad',s.act)+R('Luminosidad',fmt(s.L,s.L<.001?6:s.L<10?3:0)+' L☉')+
   R('Rotación',s.isN?fmt(s.rotDays*86400,3)+' s':fmt(s.rotDays,1)+' días')+
   `<div class="sec">Vida</div>`+R('Edad aprox.',myr(s.age))+R('Vida total est.',(s.isN||s.isD)?'—':myr(s.life))+R('Vida restante',(s.isN||s.isD)?'Indefinida (se enfría)':myr(s.remaining))+R('Destino final',s.destiny)+
   `<div class="sec">Entorno</div>`+R('Distancia',fmt(s.dist)+' años luz')+R('Zona habitable',s.isN?'Ninguna (radiación extrema)':fmt(s.hz*.95,3)+' – '+fmt(s.hz*1.37,3)+' UA')+R('Planetas en órbita',s.planets.length)+
   (full&&s.planets.length?'<div class="sec">Planetas en órbita</div>'+s.planets.map((q,i)=>'<div class="row" style="cursor:pointer" data-pi="'+i+'"><span><span style="color:'+pcol(q)+'">●</span> '+pname(i)+' · '+q.t+' ('+q.prof.sub.name+')'+(q.prof.mut?' ✦':'')+'</span><span>'+fmt(q.a,2)+' UA · '+q.moons.length+' lunas</span></div>').join(''):'')+
   '';
  document.getElementById('data').innerHTML=binHTML(s)+fichaEstrella(s)+(s.planets.length?'<div class="sec">Planetas en órbita</div>'+s.planets.map((q,i)=>'<div class="row" style="cursor:pointer" data-pi="'+i+'"><span><span style="color:'+pcol(q)+'">●</span> '+pname(i)+' · '+q.t+'</span><span>'+num(q.a)+' UA · '+q.moons.length+' lunas</span></div>').join(''):'')+extrasHTML(s);
}
