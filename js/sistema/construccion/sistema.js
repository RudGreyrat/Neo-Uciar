function buildSystem(s){
  hdGen++;hdQ=[];disposeGroup(sysGroup);planetData=[];belts=[];hzMesh=null;
  const b=s.binary,sA=s.params.size,sB=b?b.B.params.size:0;
  let clear=1.55*sA,dA=0,dB=0;
  if(b&&b.cfg==='P'){const d=1.2*(sA+sB)+.4,mt=s.M+b.B.M;dA=d*b.B.M/mt;dB=d*s.M/mt;clear=Math.max(dA+1.55*sA,dB+1.55*sB);}
  const rMin=clear+.7,span=13.5,hzIn=s.hz*.95,hzOut=s.hz*1.37,bl=s.belts||[];
  const arr=s.planets.map(q=>q.a);
  if(!s.isN)arr.push(hzIn,hzOut);
  bl.forEach(x=>arr.push(x.a-x.w/2,x.a+x.w/2));
  sysRadius=clear*1.3;let rOut=clear;
  if(arr.length){
    const lo=Math.min(...arr)*.9,hi=Math.max(...arr)*1.1;
    const map=a=>rMin+span*Math.log(a/lo)/Math.log(hi/lo);
    rOut=rMin+span+.25;sysRadius=rOut+.2;
    const minA=s.planets.length?Math.min(...s.planets.map(q=>q.a)):1;
    s.planets.forEach(q=>{
      const r=map(q.a),giant=!PT[q.t].rock,rad=giant?.18+.02*q.R:.1+.05*q.R;
      const p=mkBody(q,q,rad,q.rings);
      p.moons=q.moons.map((m,j)=>{
        const mo=mkBody(moonQ(m),m,.04+.03*m.R/2800,false);
        mo.vr=rad*1.9+.15+.18*j;mo.ang=rnd(0,Math.PI*2);mo.w=rnd(1.5,3.5)/(1+j*.5);mo.w=6.2832/(m.per*1800);mo.spin=6.2832/((m.day?m.day/24:m.per)*1800);mo.holder.visible=false;return mo;
      });
      const og=new THREE.Group();
      p.moons.forEach(mo=>{const pts=[];for(let u=0;u<=64;u++){const t=u/64*Math.PI*2;pts.push(new THREE.Vector3(Math.cos(t)*mo.vr,0,Math.sin(t)*mo.vr));}
        og.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.35})));});
      og.visible=false;sysGroup.add(og);p.orbits=og;
      Object.assign(p,{r,ang:rnd(0,Math.PI*2),w:6.2832/(q.year*1800),spin:6.2832/((q.day?q.day/24:q.year)*1800)});
      planetData.push(p);
      const pts=[];for(let u=0;u<=128;u++){const t=u/128*Math.PI*2;pts.push(new THREE.Vector3(Math.cos(t)*r,0,Math.sin(t)*r));}
      sysGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.2})));
    });
    bl.forEach(x=>{   // cinturones: rocas irregulares con textura + algo de polvo
      const r0=map(x.a-x.w/2),r1=map(x.a+x.w/2),grp=new THREE.Group(),N=Math.round(Math.max(40,Math.min(700,5.5*(r0+r1)/2*(r1-r0)))),dum=new THREE.Object3D();
      const mesh=new THREE.InstancedMesh(rockGeo(x.seed||1),new THREE.MeshLambertMaterial({map:rockTex(x)}),N);
      for(let k=0;k<N;k++){
        const r=rnd(r0,r1),t=rnd(0,Math.PI*2),sc=rnd(.05,.14);
        dum.position.set(Math.cos(t)*r,rnd(-.1,.1)*(r1-r0),Math.sin(t)*r);
        dum.rotation.set(rnd(0,6.28),rnd(0,6.28),rnd(0,6.28));
        dum.scale.set(sc*rnd(.7,1.3),sc*rnd(.7,1.3),sc*rnd(.7,1.3));
        dum.updateMatrix();mesh.setMatrixAt(k,dum.matrix);const g=rnd(.7,1.1);mesh.setColorAt(k,new THREE.Color(g,g,g));
      }
      mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;mesh.frustumCulled=false;
      const dn=Math.round(N*.7),pos=new Float32Array(dn*3);
      for(let k=0;k<dn;k++){const r=rnd(r0,r1),t=rnd(0,Math.PI*2);pos.set([Math.cos(t)*r,rnd(-.08,.08)*(r1-r0),Math.sin(t)*r],k*3);}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
      grp.add(mesh,new THREE.Points(g,new THREE.PointsMaterial({color:x.icy?0xbfe3ff:0xc9a27a,size:.05,visible:false})));
      grp.visible=fx.belts;sysGroup.add(grp);belts.push({grp,r:(r0+r1)/2,w:r1-r0,data:x,spd:6.2832/(Math.pow(x.a,1.5)*365.25*1800)});
    });
    if(!s.isN){
      hzMesh=new THREE.Group();
      const band=(a,c,col,o)=>{const g=new THREE.RingGeometry(a,c,128);g.rotateX(-Math.PI/2);
        hzMesh.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:o,side:THREE.DoubleSide,depthWrite:false})));};
      band(clear+.05,map(hzIn),0xff5a2a,.16);
      band(map(hzIn),map(hzOut),0x22c55e,.3);
      band(map(hzOut),rOut,0x38bdf8,.13);
      sysGroup.add(hzMesh);
    }
  }
  SL={rB:0,dA,dB,w:b?(b.cfg==='P'?1.2:.07):0};
  if(b&&b.cfg==='S'){   // la compañera orbita lejos de los planetas
    SL.rB=rOut+2.5+sB;sysRadius=SL.rB+1.6*sB+.5;
    const pts=[];for(let u=0;u<=128;u++){const t=u/128*Math.PI*2;pts.push(new THREE.Vector3(Math.cos(t)*SL.rB,0,Math.sin(t)*SL.rB));}
    sysGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xffd27a,transparent:true,opacity:.25})));
  }
  document.getElementById('btnHZ').style.opacity=s.isN?'.45':'1';
  document.getElementById('hzLabel').textContent=s.isN?'Sin zonas':'Zonas';
  binAng=rnd(0,Math.PI*2);updateStars(0);
  setHZ();fcs=null;fly=null;applyVisibility();updateUI();updatePlanets(0);frameSystem();
}
