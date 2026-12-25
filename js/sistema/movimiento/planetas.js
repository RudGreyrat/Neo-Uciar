function updatePlanets(dt){
  if(!planetData.length)return;
  sysGroup.updateMatrixWorld();
  const hpx=2*Math.tan(camera.fov*Math.PI/360)/renderer.domElement.clientHeight;
  const place=(o,x,z,minPx)=>{
    o.holder.position.set(x,0,z);
    o.wp.set(x,0,z).applyMatrix4(sysGroup.matrixWorld);
    o.holder.scale.setScalar(Math.max(1,minPx*camera.position.distanceTo(o.wp)*hpx/o.rad));
    if(dt)o.body.rotation.y+=dt*(o.spin||0)*(parent.kP||1);
  };
  planetData.forEach(p=>{
    p.ang+=dt*p.w*(parent.kO||1);
    const px=Math.cos(p.ang)*p.r,pz=Math.sin(p.ang)*p.r;
    place(p,px,pz,5);
    const ks=p.holder.scale.x;
    p.orbits.position.set(px,0,pz);p.orbits.scale.setScalar(ks);
    p.moons.forEach(m=>{m.ang+=dt*m.w*(parent.kM||1);place(m,px+Math.cos(m.ang)*m.vr*ks,pz+Math.sin(m.ang)*m.vr*ks,2.5);});
  });
}
