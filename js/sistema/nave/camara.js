function seguirNave(cam,cer){
  const k=1/Math.sqrt(Math.min(1,cam.aspect));
  const z=E/.22*3.5,cz=cer&&cer.pri>1?1:0; // junto a un planeta o luna: cámara más alta y abierta
  cam.position.copy(nave.position).addScaledVector(fwd,-(.62+.1*cz)*k*z);cam.position.y+=(.17+.09*cz)*k*z;meta.copy(nave.position).addScaledVector(fwd,.3*z);meta.y+=.07*cz*k*z;controls.target.copy(nave.position);cam.lookAt(meta);
}
