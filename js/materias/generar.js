// Reparto de recursos: estable por cuerpo, usa su propio azar y no altera los mundos
// id:[nombre, familia, uso]
const MAT={
 Fe:['Hierro','Metales','estructuras'],Ti:['Titanio','Metales','cascos'],Cu:['Cobre','Metales','energía'],Al:['Aluminio','Metales','estructuras ligeras'],W:['Tungsteno','Metales','piezas de alta temperatura'],AuPt:['Oro/Platino','Metales','contactos y catálisis'],
 Si:['Silicio','Silicatos','cerámica y sensores'],C:['Carbono/Grafito','Silicatos','aislantes y filtros'],BasR:['Basalto resonante','Silicatos','cimientos'],
 H2:['Hidrógeno','Volátiles','propulsión'],He:['Helio','Volátiles','refrigeración'],He3:['Helio-3','Volátiles','fusión'],N2:['Nitrógeno','Volátiles','atmósferas'],O2:['Oxígeno','Volátiles','soporte vital'],CH4:['Metano','Volátiles','propulsión'],ArNe:['Argón/Neón','Volátiles','instrumentos'],Hielo:['Agua y amoníaco','Volátiles','soporte vital y siembra'],Crio:['Criogás','Volátiles','refrigeración avanzada'],HNeg:['Hielo negro','Volátiles','reserva densa'],
 IsoO:['Isótopo-Ω','Raros','saltos'],CFase:['Cristal de fase','Raros','óptica y reacciones'],AlV:['Aleación-V','Raros','restos para estaciones'],Bio:['Bio-catalizador','Raros','terraformación'],Anom:['Materia anómala','Raros','investigación']};
// por clase: [abundantes, trazas, hallazgos]. O2 en roca = oxígeno ligado a minerales
const REPARTO={
 lava:['Fe Si W Ti BasR','Cu AuPt C O2 Al','CFase IsoO AlV'],
 arido:['Fe Si Al Ti O2','Cu C W AuPt BasR','CFase AlV IsoO'],
 templado:['Fe Si Al O2 N2 C','Cu Ti Hielo CH4 ArNe','Bio AlV CFase'],
 frio:['Fe Si Al O2 Hielo','Ti Cu CH4 N2','HNeg AlV IsoO'],
 helado:['Hielo O2 CH4 N2 Si','ArNe Al Fe He3','HNeg Crio Bio'],
 gas:['H2 He CH4','He3 ArNe N2','Crio IsoO Anom'],
 gigHielo:['H2 Hielo CH4 He','He3 N2 ArNe','Crio HNeg Anom'],
 lunaRoca:['Fe Si Al O2','Ti Cu He3 W','IsoO AlV CFase'],
 lunaVolc:['Si Fe BasR O2 Al','W Cu C AuPt','CFase IsoO'],
 rocaS:['Si Fe Al O2','Cu Ti AuPt','CFase AlV'],
 rocaC:['C Hielo Si O2','CH4 Fe N2','Bio HNeg'],
 rocaM:['Fe AuPt Cu Ti','W Al Si','IsoO AlV']};
const DE_MUTACION={gem:'CFase',rad:'IsoO',met:'AuPt',bio:'Bio',fun:'Bio',imp:'AlV',ter:'AlV',mag:'Anom',grav:'Anom'};
const ESCASEZ=['Ti','Cu','Si','N2','He3','CH4'];
function sortear(r,txt,n){const l=txt.split(' '),out=[];while(out.length<n&&l.length)out.push(l.splice(Math.floor(r(0,l.length)),1)[0]);return out}
function escasezSistema(){return sortear(azarEstable('E|'+current.name+'|'+current.planets.map(p=>p.a.toFixed(3)).join()),ESCASEZ.join(' '),1)[0]}
function repartir(clase,clave,caliente,mut){
 const r=azarEstable('R|'+current.name+'|'+clave),[a,t,h]=REPARTO[clase],esc=escasezSistema(),out=[],
  sirve=id=>!(caliente&&(id==='Hielo'||id==='CH4'));
 const add=(id,nivel)=>{if(!sirve(id)||out.some(o=>o.id===id))return;
  if(id===esc&&nivel==='Abundante')nivel='Traza';
  const p=nivel==='Traza'?r(15,55):r(45,95);
  out.push({id,nivel,pureza:Math.round(p),acceso:nivel==='Abundante'?'Visible':nivel==='Traza'?'Requiere escaneo':'Condicionado'})};
 sortear(r,a,r(0,1)<.5?2:3).forEach(id=>add(id,'Abundante'));
 sortear(r,t,r(0,1)<.5?1:2).forEach(id=>add(id,'Traza'));
 const extra=DE_MUTACION[mut];
 // sin mutación, no todos los cuerpos esconden algo
 if(extra){const i=out.findIndex(o=>o.id===extra);if(i>=0)out.splice(i,1);add(extra,'Hallazgo')}
 else if(r(0,1)<.35)add(sortear(r,h,1)[0],'Hallazgo');
 return out}
function recursosCuerpo(q,m){const s=m||q,t=s.t;
 const clase=m?(t==='Helada'?'helado':t==='Volcánica'?'lunaVolc':'lunaRoca')
  :t==='Lava'?'lava':t==='Rocoso árido'||t==='Rocoso caliente'?'arido':t==='Rocoso frío'||t==='Rocoso estéril'?'frio':t==='Helado'?'helado':t==='Gigante helado'?'gigHielo':!PT[t].rock?'gas':'templado';
 return repartir(clase,m?'L'+m.dist+'|'+m.R:'P'+q.a+'|'+q.R,q.zone==='caliente',s.prof&&s.prof.mut&&s.prof.mut.id)}
function recursosCinturon(b){return repartir(b.icy?'helado':b.comp[0]==='M'?'rocaM':b.comp[0]==='C'?'rocaC':'rocaS','C'+b.seed,b.zone==='caliente')}
function htmlRecursos(lista,riesgo){
 return ['Metales','Volátiles','Silicatos','Raros'].map(f=>{const l=lista.filter(o=>MAT[o.id][1]===f);
  return '<div class="sec">'+f+'</div>'+(l.length?l.map(o=>'<div style="margin:6px 0"><div style="display:flex;justify-content:space-between;gap:8px"><b>'+MAT[o.id][0]+'</b><span style="color:'+(o.nivel==='Abundante'?'#7fd6a8':o.nivel==='Traza'?'#ffd58a':'#c9a8ff')+'">'+o.nivel+'</span></div><div style="font-size:11px;color:#a9bdd3">Pureza '+o.pureza+' %. '+o.acceso+'. Uso: '+MAT[o.id][2]+'</div></div>').join(''):'<div style="font-size:11px;color:#a9bdd3">Nada detectado</div>')}).join('')
  +'<div style="margin-top:8px">Riesgo: '+(riesgo?riesgo[0].toLowerCase():'sin peligros graves')+'</div>'}
