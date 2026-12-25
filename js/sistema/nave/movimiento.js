function moverNave(dt,dm){
  yaw-=palanca.x*1.8*dt;pitch=Math.max(-1.2,Math.min(1.2,pitch+palanca.y*1.4*dt));
  v+=((palanca.gas?Math.max(.002,Math.min(sysRadius/5,dm*.7)):0)-v)*Math.min(1,dt*3);
  nave.rotation.set(pitch,yaw,palanca.x*.5,'YXZ');fwd.set(0,0,1).applyEuler(new T.Euler(pitch,yaw,0,'YXZ'));nave.position.addScaledVector(fwd,v*dt);
  llamas.forEach(f=>f.scale.setScalar(palanca.gas?.2+Math.random()*.03:.09));
}
