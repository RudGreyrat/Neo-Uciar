// Temperatura por latitud: depende de la T media, la inclinación axial, la atmósfera (transporte de calor) y la distancia a la estrella
function makeTAt(q,pf){
  const w=Math.min(1,(pf?pf.tilt:20)/54),Fm=.785*(1-w)+w,tr=Math.min(.85,.15+.25*(q.P||0));
  const dz=q.a!==undefined?Math.max(-.5,Math.min(2,q.a/(current.hz*1.16)-1)):0;
  return y=>{const F=Math.sqrt(1-y*y)*(1-w)+w;return q.T*((1-tr)*Math.pow(F/Fm,.25)+tr)-14*dz*y*y;};
}
function polarRow(q,pf){
  const tA=makeTAt(q,pf);let cap=-1;
  for(let a=0;a<=90;a++){if(tA(Math.sin(a*Math.PI/180))<270){cap=a;break;}}
  const txt=q.W<3?'Sin casquetes (sin agua)':cap<0?'Sin casquetes':cap===0?'Hielo global':'Desde '+cap+'° de latitud (≈'+fmt((1-Math.sin(cap*Math.PI/180))*100)+' % de la superficie)';
  return ROW('Casquetes polares',txt)+ROW('Temp. ecuador / polos',fmt(tA(0))+' K / '+fmt(tA(1))+' K');
}
