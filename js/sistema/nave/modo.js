function modo(on){if(!on){viaje=null;fijarDestino(null);cerrar(false);soloVuelo(true);hud.style.display='none'}vuelo=parent.piloto=on;palanca.ver(on);nave.visible=on;controls.enabled=!on;btn.textContent=on?'Salir de la nave':'Pilotar';
 if(on){camera.near=.0005;scene.updateMatrixWorld(true);
  // aparece junto a un planeta, para que se note la escala
  const pl=[...planetData].sort((a,b)=>b.rad-a.rad)[0];ref=pl?{o:pl.holder,p:pl.wp.clone()}:null;v=0;
  if(pl){const r=pl.rad*1.17;nave.position.copy(pl.wp).add(c1.set(r*.75,r*.25,r*1.25));c1.copy(pl.wp).sub(nave.position);yaw=Math.atan2(c1.x,c1.z)+.25;pitch=Math.atan2(-c1.y,Math.hypot(c1.x,c1.z))}
  else{nave.position.set(0,.3,3);yaw=Math.PI;pitch=0}}
 else{camera.near=.02;applyVisibility();frameSystem()}
 camera.updateProjectionMatrix();window.focus()}
