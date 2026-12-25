const soloVuelo=on=>{btn.style.display=ficha.style.display=on?'':'none';palanca.ver(on&&vuelo)};
function cerrar(salir){if(!vista)return;const b=cuerpos().find(c=>c.o===vista.o);
 if(salir&&b&&vuelo){c1.copy(nave.position).sub(b.pos).setLength(b.r*1.7);nave.position.copy(b.pos).add(c1);c1.negate();yaw=Math.atan2(c1.x,c1.z);pitch=Math.atan2(-c1.y,Math.hypot(c1.x,c1.z))}
 if((!salir||!vuelo)&&tenue){tenue=0;atenuar(0)}
 const z=document.getElementById('btnHZ');if(z)z.style.visibility='';
 vista=null;ref=null;v=0;glob.style.display='none';nave.visible=vuelo;soloVuelo(true);
 if(!vuelo){controls.enabled=true;camera.near=.02;camera.updateProjectionMatrix();if(salir)setFocus(fcs)}}
volver.onclick=()=>cerrar(true);
