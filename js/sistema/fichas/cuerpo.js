// datos de planetas y lunas por apartados: los usan la ficha completa y la ventana de la nave
function gruposCuerpo(q,m,x){const pf=(m||q).prof;return{
 fisico:grupo('Físico',[['Radio',con(x.R,'× Tierra')],['Masa',con(x.M,'× Tierra')],['Gravedad',con(x.g,'g')],['Densidad',con(m?m.rho:q.rho,'g/cm³')],['Relieve máx.',con(x.relieve,'km')],['Fondo marino',con(x.fondo,'km')],['Campo magnético',con(x.campo,'× Tierra')],['Tectónica',pf.tect==='—'?null:pf.tect]]),
 clima:grupo('Clima',[['Temperatura',con(x.T,'°C')],['Mín. / máx.',num(x.tMin)+' / '+num(x.tMax)+' °C'],['Presión',x.P?con(x.P,'atm'):null],['Atmósfera',m?m.atm:q.gas],['Oxígeno',!m&&q.O?con(q.O,'%'):null],['Viento máx.',x.viento?con(x.viento,'km/h'):null],['Tormentas',nivel(x.tormentas)],['Radiación',con(x.rad,'× Tierra')]])
  +grupo('Agua',[['Superficie',x.W?con(x.W,'%'):null],['Salinidad',con(x.sal,'g/L')],['Acidez',x.ph==null?null:'pH '+num(x.ph)],['Océano bajo hielo',con(x.oceanoHielo,'km')]]),
 vida:grupo('Habitabilidad',[['Clasificación',m?m.hab||'Inhabitable':q.hab],['Índice',num(Math.round(x.hab))+' %'],['Microbios',nivel(x.microbios)],['Flora',nivel(x.flora)],['Fauna',nivel(x.fauna)]]),
 recursos:grupo('Recursos (0–10)',[['Metales',num(Math.round(x.metales))],['Gases',num(Math.round(x.gases))],['Raros',num(Math.round(x.raros))]])}}
function fichaCuerpo(q,m,x){const g=gruposCuerpo(q,m,x);return g.fisico+g.clima+g.vida+g.recursos}
function fichaOrbita(q,m,x){
 return m?grupo('Órbita',[['Al planeta',con(m.dist,'km')],['En radios del planeta',num(m.dist/(q.R*6371))],['Periodo',con(m.per,'días')],['Acoplada',m.day?'No':'Sí'],['Día',m.day?con(m.day,'h'):con(m.per,'días')]])
 :grupo('Órbita',[['Zona',q.zone],['A la estrella',con(q.a,'UA')],['Año',q.year<1000?con(q.year,'días'):con(q.year/365.25,'años')],['Día',x.dia?con(x.dia,'h'):'Acoplado'],['Inclinación',con(x.inclinacion,'°')],['Excentricidad',num(q.ecc)],['Anillos',q.rings?'Sí':null]])}
