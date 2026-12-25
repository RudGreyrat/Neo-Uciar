function detalleEstrella(s){const r=azarEstable(s.name+s.code);
 const act=s.act.startsWith('Alta')||s.isN?r(65,95):s.act==='Moderada'?r(35,60):s.act==='Nula'?0:r(5,30);
 return{actividad:act,llamaradas:s.isN||s.isD?0:act*r(.7,1.1),rotacion:s.rotDays,zona:[.95*s.hz,1.67*s.hz]}}
