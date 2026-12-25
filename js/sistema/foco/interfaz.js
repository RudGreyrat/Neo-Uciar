function updateUI(){
  document.getElementById('focusBar').style.display=fcs?'flex':'none';
  if(fcs)document.getElementById('focusName').textContent=fcs.kind==='star'?(fcs.k?current.binary.B.name:current.name):fcs.kind==='planet'?pname(fcs.i):mname(fcs.i,fcs.j);
}
function setFocus(f){
  fcs=f;applyVisibility();updateUI();
  const k=1.15/(0.414*Math.min(1,camera.aspect));let dist;
  if(!f)dist=Math.max(5,sysRadius*k);
  else if(f.kind==='star')dist=Math.max(3,1.55*(f.k?current.binary.B:current).params.size*1.1*k);
  else if(f.kind==='planet'){
    const p=planetData[f.i],r=p.src.prof.ring;let need=r?p.rad*r.outer:p.rad*1.6;
    if(p.moons.length)need=Math.max(need,p.rad*1.9+.15+.18*p.moons.length);dist=need*k;
  }else dist=planetData[f.i].moons[f.j].rad*6;
  fly={t:0,p0:camera.position.clone(),t0:controls.target.clone(),off:new THREE.Vector3(0,dist*.35,dist*.94)};
}
function updateFocus(dt){
  const wp=focusWP();
  if(fly){
    fly.t=Math.min(1,fly.t+dt/.9);const e=fly.t*fly.t*(3-2*fly.t);
    camera.position.lerpVectors(fly.p0,wp.clone().add(fly.off),e);controls.target.lerpVectors(fly.t0,wp,e);
    if(fly.t>=1)fly=null;
  }else if(fcs){
    const d=wp.clone().sub(controls.target);camera.position.add(d);controls.target.copy(wp);
  }
}
