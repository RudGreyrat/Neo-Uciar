// datos derivados de un planeta (q) o de una luna (m), según su estrella y su órbita
function detalleCuerpo(q,m,nombre){const r=azarEstable(nombre),d=m||q,solido=m||q.P!==null;
 const g=m?m.g/9.81:q.g,R=m?m.R/6371:q.R,M=m?m.Mk/5.972e24:q.M,T=d.T-273.15;
 const P=m?(m.atm.startsWith('Densa')?r(.8,1.5):/tenue/i.test(m.atm)?r(.001,.05):0):(q.P||0);
 const W=m?(m.viva?r(30,60):0):q.W,liquida=solido&&W>0&&T>-5&&T<100&&P>.006;
 const volc=solido?(m&&m.t==='Volcánica'?r(65,95):r(0,45)+(g>1.2?20:0)):0;
 const sal=liquida?r(5,60):null,aire=P>.01,viento=aire?r(15,90)*Math.sqrt(Math.max(.2,P))+(d.day?0:80):0;
 const hab=m?(m.viva?r(30,55):0):/^Habitable/.test(q.hab)?r(70,97):/^Posible/.test(q.hab)?r(30,60):r(0,8)*(solido?1:0);
 const vida=hab>25;
 return{g,R,M,T,tMin:T-r(10,45)/Math.max(.5,Math.sqrt(P+.2)),tMax:T+r(10,45)/Math.max(.5,Math.sqrt(P+.2)),P,W,solido,
  relieve:solido?r(4,12)/Math.sqrt(Math.max(.1,g)):null,fondo:liquida?-r(3,12):null,placas:solido&&!m?Math.round(r(1,14)):0,volc,
  sal,ph:liquida?r(6.5,8.6):null,rad:(aire?r(.3,1.5):r(8,40)),campo:solido?r(0,1.6)*(M>.3?1:.2):r(5,20),
  dia:d.day,inclinacion:r(0,m?5:45),viento,tormentas:aire?Math.min(100,viento*r(.3,.9)):0,
  microbios:vida?r(30,90):hab>10?r(1,15):0,flora:vida&&hab>45?r(20,85):0,fauna:vida&&hab>60?r(10,75):0,
  metales:r(1,10),gases:r(1,10)*(solido?.6:1),raros:r(0,10),oceanoHielo:m&&m.t==='Helada'&&r(0,1)<.5?r(20,150):null,hab}}
