function genBackground(){   // el fondo es del espacio, no de la estrella
  const ks=Object.keys(NEB),n=Math.floor(rnd(3,7));
  return {seed:Math.floor(rnd(1,1e6)),clouds:Array.from({length:n},()=>pick(ks)),gal:Math.floor(rnd(3,7))};
}
