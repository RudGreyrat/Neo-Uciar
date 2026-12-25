// decide en qué zona está la nave, la acompaña y fija el ritmo del tiempo
function actualizarZona(){
  // zona actual: la nave acompaña a ese cuerpo y el tiempo pasa despacio
  const l=cuerpos();let dm=1e9,cer=null;
  // primero se arrastra la nave con su cuerpo y después se miden las distancias
  if(ref){const b=l.find(x=>x.o===ref.o);if(b){nave.position.add(c1.copy(b.pos).sub(ref.p));ref.p.copy(b.pos)}}
  for(const b of l){b.d=b.pos.distanceTo(nave.position);dm=Math.min(dm,b.d-b.r);
   // se sale de la zona un poco más lejos de donde se entra, para que no parpadee
   if(b.d<b.z*(ref&&ref.o===b.o?1.15:1)&&(!cer||b.pri>cer.pri||(b.pri===cer.pri&&b.d<cer.d)))cer=b}
  ref=cer?{o:cer.o,p:cer.pos.clone()}:null;
  for(const b of l)if(nave.position.distanceTo(b.pos)<b.r)nave.position.sub(b.pos).setLength(b.r).add(b.pos);
  parent.kO=cer?ORBITA:RAPIDO;parent.kM=cer?ORBITA_LUNA:RAPIDO;parent.kG=parent.kP=RAPIDO;
  // las lunas se ven al estar en la zona de su planeta
  planetData.forEach((p,i)=>{const on=!!cer&&cer.pi===i;p.moons.forEach(m=>m.holder.visible=on);p.orbits.visible=on});
return{cer,dm}}
