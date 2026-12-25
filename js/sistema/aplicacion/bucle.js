function animate(){
  requestAnimationFrame(animate);
  const dt=clock.getDelta();
  if(isAnimating){
    simTime+=dt*plasmaSpeed;
    coreMesh.material.uniforms.time.value=simTime;chromoMesh.material.uniforms.time.value=simTime;
    coreMesh2.material.uniforms.time.value=simTime+5;chromoMesh2.material.uniforms.time.value=simTime+5;
    const r=dt*6.2832/(Math.max(.01,current.rotDays)*1800)*(parent.kG||1);coreMesh.rotation.y+=r;chromoMesh.rotation.y+=r*1.1;stars.rotation.y+=r*.05;coreMesh2.rotation.y+=r;chromoMesh2.rotation.y+=r*1.1;
    updatePlanets(dt);
  }
  if(!isAnimating)updatePlanets(0);
  updateStars(isAnimating?dt:0);updateBelts(isAnimating?dt:0);
  updateShoot(dt);bgStars.material.uniforms.uT.value=performance.now()/1000;
  updateFocus(dt);controls.update();
  bgGroup.position.copy(camera.position);
  renderer.render(scene,camera);
}
