function mkBody(qq,src,rad,rings){
  ensureSrc(qq,src);
  const map=bodyTex(qq,src),mat=new THREE.MeshLambertMaterial({map});
  if(qq.t==='Lava'){mat.emissive=new THREE.Color(0xff5522);mat.emissiveMap=map;}
  queueHD(qq,src,mat);
  const body=new THREE.Mesh(new THREE.SphereGeometry(rad,qq.a!==undefined?48:24,qq.a!==undefined?32:16),mat),holder=new THREE.Group();
  holder.add(body);
  const ring=src.prof.ring;
  if(ring){
    const rg=new THREE.RingGeometry(rad*ring.inner,rad*ring.outer,64,1),pa=rg.attributes.position,uv=rg.attributes.uv,v=new THREE.Vector3();
    for(let k=0;k<pa.count;k++){v.fromBufferAttribute(pa,k);uv.setXY(k,(v.length()-rad*ring.inner)/(rad*(ring.outer-ring.inner)),.5);}
    const rc=document.createElement('canvas');rc.width=256;rc.height=2;
    rc.getContext('2d').putImageData(new ImageData(ringStrip(ring),256,2),0,0);
    const rm=new THREE.Mesh(rg,new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(rc),transparent:true,side:THREE.DoubleSide,depthWrite:false}));
    rm.rotation.x=Math.PI/2+ring.tilt*Math.PI/180*.6;holder.add(rm);
  }
  sysGroup.add(holder);
  let atm=null;const pt=PT[qq.t];
  if(qq.P>.1||!pt.rock){   // atmósfera: resplandor en el borde, color según el tipo
    const ac=!pt.rock?hx(GP[qq.t][1]):qq.t==='Lava'?[255,120,50]:qq.T>320?[230,190,140]:qq.T<250?[200,225,255]:[120,180,255];
    atm=new THREE.Mesh(new THREE.SphereGeometry(rad*1.08,24,16),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
      uniforms:{col:{value:new THREE.Color(ac[0]/255,ac[1]/255,ac[2]/255)}},vertexShader:baseVert,
      fragmentShader:'varying vec3 vN;varying vec3 vP;varying vec3 vV;uniform vec3 col;void main(){float f=pow(1.0-max(dot(normalize(vN),normalize(vV)),0.0),3.0);gl_FragColor=vec4(col*f,f);}'}));
    atm.visible=fx.atm;holder.add(atm);
  }
  return {holder,body,rad,src,wp:new THREE.Vector3(),atm};
}
function retex(src){
  const upd=(o,qq)=>{if(o.src!==src)return;ensureSrc(qq,src);const m=o.body.material;
    if(m.map)m.map.dispose();m.map=bodyTex(qq,src);if(m.emissiveMap)m.emissiveMap=m.map;m.needsUpdate=true;src._hd=null;queueHD(qq,src,m);};
  planetData.forEach(p=>{upd(p,p.src);p.moons.forEach(m=>upd(m,moonQ(m.src)));});
}
