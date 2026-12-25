function updateStars(dt){
  const b=current.binary;
  if(!b){group.position.set(0,0,0);sunLight.position.set(0,0,0);return;}
  binAng+=dt*6.2832/(current.binary.period*365.25*1800)*(parent.kO||1);
  const c=Math.cos(binAng),sn=Math.sin(binAng);
  if(b.cfg==='S'){group.position.set(0,0,0);group2.position.set(c*SL.rB,0,sn*SL.rB);}
  else{group.position.set(-c*SL.dA,0,-sn*SL.dA);group2.position.set(c*SL.dB,0,sn*SL.dB);}
  starsRoot.updateMatrixWorld();
  group.getWorldPosition(sunLight.position);group2.getWorldPosition(sunLight2.position);
}
