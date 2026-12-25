// grietas, lava, cráteres y nieve de las cumbres sobre el color base (e = altura de 0 a 1)
function capaGeologia(ap,c,tipo,e,xx,yy,zz,ruido){
 if(!ap)return[c,tipo];
 if(ap.nieve&&e>.82&&tipo!=='ocean')return[[242,246,252],'ice'];
 if(ap.crateres){const v=ruido(xx*7+4,yy*7,zz*7,2);if(v<.3)c=c.map(n=>n*.68);else if(v<.34)c=c.map(n=>Math.min(255,n*1.28))}
 if(tipo==='ocean')return[c,tipo];
 if(ap.grietas&&Math.abs(ruido(xx*4+7,yy*4,zz*4,3)-.5)<ap.grietas)c=c.map(n=>n*.4);
 if(ap.lava&&Math.abs(ruido(xx*2.6,yy*2.6+5,zz*2.6,4)-.5)<ap.lava)return[[255,115,28],'lava'];
 return[c,tipo]}
