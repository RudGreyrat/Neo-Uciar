function pintaGlobal(cam,dt){
// vista global: la cámara mira el cuerpo de frente y gira despacio
 const c=cuerpos().find(x=>x.o===vista.o);if(!c){cerrar(false);return}
 if(!vuelo){nave.position.add(c1.copy(c.pos).sub(vista.prev));vista.prev.copy(c.pos)}
 const i=info(c),dist=i.rad*4.2/Math.min(1,Math.max(.6,cam.aspect));giro+=dt*.05;
 c1.copy(nave.position).sub(c.pos).applyAxisAngle(es.set(0,1,0),giro).setLength(dist);
 cam.position.copy(c.pos).add(c1);meta.copy(c.pos);cam.lookAt(meta);cam.updateMatrixWorld();
 const solida=i.m||i.q.P!==null,cuerpo=i.mesh.body;
 for(const k of marcas){let s=null;if(solida&&cuerpo){const w=cuerpo.localToWorld(k.v.clone().multiplyScalar(i.rad));if(w.clone().sub(c.pos).dot(c1)>i.rad*i.rad)s=pant(w)}
  k.e.style.display=s?'block':'none';if(s){k.e.style.left=s[0]+'px';k.e.style.top=s[1]+'px'}}
}
