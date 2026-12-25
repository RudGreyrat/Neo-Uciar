function iniciarBucle(){const dibuja=renderer.render.bind(renderer);
renderer.render=(sc,cam)=>{const t=performance.now(),dt=Math.min(.05,(t-antes)/1000);antes=t;
 if(!vuelo){parent.kO=parent.kG=parent.kM=parent.kP=RAPIDO;if(vista)pintaHud(null,cam,dt)}
 else{const{cer,dm}=actualizarZona();if(viaje)viajar(cer,cam);else{moverNave(dt,dm);seguirNave(cam,cer);cam.updateMatrixWorld();pintaHud(cer,cam,dt)}
  if(typeof bgGroup!=='undefined')bgGroup.position.copy(cam.position)}
 dibuja(sc,cam)}}
