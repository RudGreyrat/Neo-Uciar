function initScene(){
  scene=new THREE.Scene();
  const w=container.clientWidth||innerWidth,h=container.clientHeight||innerHeight;
  camera=new THREE.PerspectiveCamera(45,w/h,.02,1000);camera.position.set(0,0,4);
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
  renderer.setSize(w,h);renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  container.appendChild(renderer.domElement);
  controls=new THREE.OrbitControls(camera,renderer.domElement);
  Object.assign(controls,{enableDamping:true,dampingFactor:.05,rotateSpeed:.7,zoomSpeed:.8,minDistance:.05,maxDistance:420,enablePan:false});

  group=new THREE.Group();scene.add(group);
  coreMesh=new THREE.Mesh(new THREE.SphereGeometry(1,64,64),new THREE.ShaderMaterial({vertexShader:baseVert,fragmentShader:coreFrag,
    uniforms:{time:{value:0},noiseScale:{value:6},colorCore:{value:new THREE.Color()},colorSurface:{value:new THREE.Color()}}}));
  chromoMesh=new THREE.Mesh(new THREE.SphereGeometry(1.02,64,64),new THREE.ShaderMaterial({vertexShader:chromoVert,fragmentShader:chromoFrag,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,
    uniforms:{time:{value:0},dispScale:{value:.1},noiseScale:{value:6},colorCorona:{value:new THREE.Color()}}}));
  coronaMesh=new THREE.Mesh(new THREE.SphereGeometry(1,48,48),new THREE.ShaderMaterial({vertexShader:baseVert,fragmentShader:coronaFrag,transparent:true,blending:THREE.AdditiveBlending,side:THREE.BackSide,depthWrite:false,
    uniforms:{colorCorona:{value:new THREE.Color()},glowIntensity:{value:1.5}}}));
  coronaMesh.scale.setScalar(CFG.corona);
  group.add(coreMesh,chromoMesh,coronaMesh);
  group2=new THREE.Group();
  [coreMesh2,chromoMesh2,coronaMesh2]=[coreMesh,chromoMesh,coronaMesh].map(m=>{const c=m.clone();c.material=m.material.clone();return c;});
  group2.add(coreMesh2,chromoMesh2,coronaMesh2);group2.visible=false;
  starsRoot=new THREE.Group();starsRoot.rotation.x=.2;scene.add(starsRoot);starsRoot.add(group,group2);
  [group,group2].forEach(g=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glareTex(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));sp.scale.set(7,7,1);g.add(sp);g.userData.glare=sp;});
  sysGroup=new THREE.Group();sysGroup.rotation.x=.2;scene.add(sysGroup);
  scene.add(new THREE.AmbientLight(0x5a6070,1));
  sunLight=new THREE.PointLight(0xffffff,1.7,0,0);scene.add(sunLight);
  sunLight2=new THREE.PointLight(0xffffff,1.2,0,0);scene.add(sunLight2);

  // fondo espacial: sigue a la cámara (sin paralaje), no escribe profundidad y se dibuja primero → compatible con todo lo demás
  bgGroup=new THREE.Group();scene.add(bgGroup);
  nebGroup=new THREE.Group();bgGroup.add(nebGroup);
  bgStars=mkBgStars();bgGroup.add(bgStars);
  galGroup=new THREE.Group();bgGroup.add(galGroup);bgGroup.add(mkShoot());
  const n=1200,pos=new Float32Array(n*3);
  for(let i=0;i<n*3;i++)pos[i]=(Math.random()-.5)*220;
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  stars=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:.3,transparent:true,opacity:.5}));
  scene.add(stars);
}
