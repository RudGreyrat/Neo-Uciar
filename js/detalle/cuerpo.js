// datos derivados de un planeta (q) o de una luna (m), según su estrella y su órbita
function detalleCuerpo(q,m,nombre){const r=azarEstable(m?'L'+m.dist+'|'+m.R:'P'+q.a+'|'+q.R),d=m||q,solido=m||q.P!==null;
 const g=m?m.g/9.81:q.g,R=m?m.R/6371:q.R,M=m?m.Mk/5.972e24:q.M,T=d.T-273.15;
 // lo que el generador ya decidió (perfil, terreno, vida) manda sobre cualquier valor derivado
 const b=m?moonQ(m):q,pf=d.prof||(d.prof=buildProf(b)),t=pf.tier;
 const P=b.P||0,W=b.W||0,liquida=solido&&W>0&&T>-5&&T<100&&P>.006;
 const volc=!solido?0:pf.tect==='Volcánica extrema'?r(80,95):pf.tect==='Volcanismo local'?r(61,75):r(0,20);
 const sal=liquida?pf.sal*10:null,aire=P>.01,viento=aire?r(15,90)*Math.sqrt(Math.max(.2,P))+(d.day?0:80):0;
 const hab=m?(m.viva?r(30,55):0):/^Habitable/.test(q.hab)?r(70,97):/^Posible/.test(q.hab)?r(30,60):r(0,8)*(solido?1:0);
 const relieve=solido?8/Math.max(.05,g)*pf.rel*(pf.sub.id==='mont'?1.8:pf.sub.id==='mesa'?1.2:1):null;
 const campo=/^Anómalo/.test(pf.mag)?r(5,12):pf.mag==='Intenso'?r(5,20):/^Sí/.test(pf.mag)?r(.6,1.6):r(0,.3);
 return{g,R,M,T,tMin:T-r(10,45)/Math.max(.5,Math.sqrt(P+.2)),tMax:T+r(10,45)/Math.max(.5,Math.sqrt(P+.2)),P,W,solido,
  relieve,fondo:liquida?-pf.rel*3.2:null,placas:pf.tect==='Placas activas'&&!m?Math.round(r(5,14)):0,volc,
  sal,ph:liquida?r(6.5,8.6):null,rad:(aire?r(.3,1.5):r(8,40)),campo,
  dia:d.day,inclinacion:pf.tilt,viento,tormentas:aire?Math.min(100,viento*r(.3,.9)):0,
  microbios:t?r(20,40)+t*14:0,flora:t>1?t*20+r(0,15):0,fauna:t>1?t*18+r(0,12):0,
  metales:r(1,10),gases:r(1,10)*(solido?.6:1),raros:r(0,10),oceanoHielo:m&&m.t==='Helada'&&r(0,1)<.5?r(20,150):null,hab}}
