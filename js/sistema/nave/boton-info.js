function crearInfo(){
const ficha=document.createElement('button'),css=document.createElement('style'),hoja=document.getElementById('panel');
css.textContent='#panel.ver{display:block!important;position:fixed;left:0;right:0;top:auto;bottom:0;width:auto;height:auto;max-height:52vh;overflow:auto;z-index:99;background:#0b0d1cf2;padding:8px 14px 64px;box-sizing:border-box;font-family:system-ui}';document.head.append(css);
ficha.textContent='Acceder';ficha.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:100;padding:10px 18px;border-radius:20px;border:1px solid #567;background:#10132aee;color:#eceaff';document.body.append(ficha);
ficha.onclick=acceder;
// sin pilotar, elegir un destino en la lista abre su pantalla
hoja.addEventListener('click',e=>{const r=e.target.closest('[data-pi]');if(!r||!hoja.classList.contains('ver'))return;e.stopPropagation();
 destino(+r.dataset.pi,r.dataset.mj===undefined?-1:+r.dataset.mj)},true);
return{ficha,hoja}}

let viaje=null,dest=null;
// pilotando: el clic fija el destino (o lo quita si cae en el vacío)
function fijarDestino(d){dest=d;ficha.textContent=d?'Saltar a '+(d.j<0?pname(d.i):mname(d.i,d.j)):'Acceder'}
const cuerpoDe=(i,j)=>cuerpos().find(c=>c.pi===i&&(j<0?c.pri===2:c.pri===3&&c.pj===j));
// punto junto al cuerpo, por el lado que ilumina su estrella
const llegada=b=>b.pos.clone().add(b.pos.clone().negate().normalize().applyAxisAngle(new T.Vector3(0,1,0),1).setLength(b.r*1.08));
function destino(i,j){const b=cuerpoDe(i,j);if(!b)return;hoja.classList.remove('ver');
 const p=planetData[i];p.moons.forEach(m=>m.holder.visible=true);p.orbits.visible=true;
 nave.position.copy(llegada(b));controls.enabled=false;camera.near=.0005;camera.updateProjectionMatrix();entrar(b)}
function acceder(){
 if(!vuelo){if(fcs&&fcs.kind!=='star')destino(fcs.i,fcs.kind==='moon'?fcs.j:-1);
  else ficha.textContent=hoja.classList.toggle('ver')?'Cerrar':'Acceder';return}
 // pilotando: el cuerpo de la zona actual o, en espacio abierto, el planeta más cercano
 const l=cuerpos(),d=c=>c.pos.distanceTo(nave.position),b=(dest&&cuerpoDe(dest.i,dest.j))||l.find(c=>ref&&c.o===ref.o&&c.pri>1)||l.filter(c=>c.pri===2).sort((a,c)=>d(a)-d(c))[0];
 if(!b)return;fijarDestino(null);viaje={o:b.o,p0:nave.position.clone(),t0:performance.now()};
 hoja.classList.remove('ver');soloVuelo(false);hud.style.display='none'}
// un segundo de vuelo automático con los motores a fondo
function viajar(cer,cam){const b=cuerpos().find(c=>c.o===viaje.o);if(!b){viaje=null;soloVuelo(true);return}
 const t=Math.min(1,(performance.now()-viaje.t0)/1000);nave.position.lerpVectors(viaje.p0,llegada(b),t*t*(3-2*t));
 c1.copy(b.pos).sub(nave.position);yaw=Math.atan2(c1.x,c1.z);pitch=Math.atan2(-c1.y,Math.hypot(c1.x,c1.z));
 nave.rotation.set(pitch,yaw,0,'YXZ');fwd.set(0,0,1).applyEuler(new T.Euler(pitch,yaw,0,'YXZ'));
 llamas.forEach(f=>f.scale.setScalar(.3+Math.random()*.08));seguirNave(cam,cer);cam.updateMatrixWorld();
 if(t>=1){viaje=null;entrar(b)}}
