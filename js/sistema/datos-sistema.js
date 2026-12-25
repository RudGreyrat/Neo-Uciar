const mezcla=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
// datos de un sistema sin dibujarlo (mapa de galaxia y mapa estelar)
window.datosSistema=(sem,tp)=>{const r=Math.random;Math.random=mezcla(sem|0);window.TIPO=tp;try{return genSystem()}finally{Math.random=r}};
