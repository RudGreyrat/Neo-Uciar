function paintStar(M,st){
  const p=st.params,c=M.core.material.uniforms,h=M.chromo.material.uniforms,k=M.corona.material.uniforms;
  c.noiseScale.value=p.noise;c.colorCore.value.set(st.colors.core);c.colorSurface.value.set(st.colors.surface);
  h.dispScale.value=p.disp;h.noiseScale.value=p.noise;h.colorCorona.value.set(st.colors.corona);
  k.colorCorona.value.set(st.colors.corona);k.glowIntensity.value=p.fresnel;M.g.scale.setScalar(p.size);
  const gl=M.g.userData.glare;if(gl)gl.material.color.set(st.colors.corona);
}
function applyStar(s){
  current=s;const b=s.binary,white=new THREE.Color(0xffffff);
  paintStar({g:group,core:coreMesh,chromo:chromoMesh,corona:coronaMesh},s);
  plasmaSpeed=s.params.plasma;rotSpeed=s.params.rot;
  sunLight.color.set(s.colors.corona).lerp(white,.5);sunLight.intensity=b?1.2:1.7;
  group2.visible=!!b;sunLight2.visible=!!b;
  if(b){paintStar({g:group2,core:coreMesh2,chromo:chromoMesh2,corona:coronaMesh2},b.B);sunLight2.color.set(b.B.colors.corona).lerp(white,.5);}
  buildBackground(s.bg||(s.bg=genBackground()));
  buildSystem(s);
  renderInfo(s);setFx();
}
