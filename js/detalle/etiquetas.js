// eventos posibles según los datos; como máximo los 3 más fuertes
const marca=(lista,nombre,fuerza,evento)=>lista.push({nombre,fuerza,evento,frec:fuerza>80?'frecuente':fuerza>55?'ocasional':'rara'});
const top3=l=>l.sort((a,b)=>b.fuerza-a.fuerza).slice(0,3);
function etiquetasEstrella(s,x){const l=[];
 if(x.actividad>60){marca(l,'Llamaradas frecuentes',x.llamaradas,'radiación alta y auroras');marca(l,'Tormentas solares',x.actividad,'interferencias en la nave')}
 if(s.isN)marca(l,'Púlsar',90,'pulsos de radiación');
 return top3(l)}
function etiquetasCuerpo(q,m,x,sistema){const l=[];
 if(x.tormentas>60)marca(l,'Tormentas frecuentes',x.tormentas,'rayos y ciclones');
 if(x.P>.5&&/S[O₂]|azufre/i.test(m?m.atm:q.gas))marca(l,'Lluvia ácida',75,'daña la nave');
 if(x.volc>60)marca(l,'Volcanismo activo',x.volc,'erupciones y ceniza');
 if(x.placas>10)marca(l,'Sismos',x.placas*7,'terremotos y tsunamis');
 if(!m&&x.W>0&&q.moons.some(u=>u.R>1500))marca(l,'Mareas extremas',70,'inundaciones');
 if((sistema.belts||[]).some(b=>Math.abs(b.a-q.a)<q.a*.5))marca(l,'Lluvia de meteoros',60,'impactos');
 if(!m&&!q.day&&x.solido)marca(l,'Día eterno',65,'viento en la línea de sombra');
 return top3(l)}
