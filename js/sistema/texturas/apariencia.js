// traduce los datos del cuerpo a lo que se pinta: las fichas y la textura usan las mismas cifras
function apariencia(q){
 const m=q.luna,x=m?detalleCuerpo(null,m):q.a!==undefined?detalleCuerpo(q,null):null;if(!x)return null;
 const acido=x.P>.5&&/S[O₂]|azufre/i.test(m?m.atm:q.gas),lim=(v,a,b)=>Math.max(a,Math.min(b,v));
 return{acido,
  montana:lim(.78-(x.relieve||6)*.025,.4,.75),                  // más relieve: más roca en altura
  grietas:m&&m.t==='Helada'?.012:lim((x.placas-5)*.0013,0,.011),  // placas activas
  lava:lim((x.volc-55)*.0003,0,.012),                            // volcanismo
  crateres:x.P<.01&&x.volc<50,                                   // sin aire que los borre
  nieve:x.T<35&&x.P>.1,
  nubes:x.P>.05?lim(x.W/100*.5+x.P*.12,.05,.75):0,
  colorNube:acido?[222,214,130]:[255,255,255]}}
