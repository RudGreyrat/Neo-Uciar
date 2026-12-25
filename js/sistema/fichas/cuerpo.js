// contenido común de la ficha de planetas y lunas
function fichaCuerpo(q,m,x){
 return grupo('Físico',[['Radio',con(x.R,'× Tierra')],['Masa',con(x.M,'× Tierra')],['Gravedad',con(x.g,'g')],['Relieve máx.',con(x.relieve,'km')],['Fondo marino',con(x.fondo,'km')],['Campo magnético',con(x.campo,'× Tierra')]])
 +grupo('Clima',[['Temperatura',con(x.T,'°C')],['Mín. / máx.',num(x.tMin)+' / '+num(x.tMax)+' °C'],['Presión',x.P?con(x.P,'atm'):null],['Atmósfera',m?m.atm:q.gas],['Oxígeno',!m&&q.O?con(q.O,'%'):null],['Viento máx.',x.viento?con(x.viento,'km/h'):null],['Tormentas',nivel(x.tormentas)],['Radiación',con(x.rad,'× Tierra')]])
 +grupo('Agua',[['Superficie',x.W?con(x.W,'%'):null],['Salinidad',con(x.sal,'g/L')],['Acidez',x.ph==null?null:'pH '+num(x.ph)],['Océano bajo hielo',con(x.oceanoHielo,'km')]])
 +grupo('Vida',[['Habitabilidad',num(Math.round(x.hab))+' %'],['Microbios',nivel(x.microbios)],['Flora',nivel(x.flora)],['Fauna',nivel(x.fauna)]])
 +grupo('Recursos (0–10)',[['Metales',num(Math.round(x.metales))],['Gases',num(Math.round(x.gases))],['Raros',num(Math.round(x.raros))]])}
