const shoot={t:0,next:4,line:null,p:null,v:null};
function mkShoot(){
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));
  const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthTest:true,depthWrite:false}));
  l.renderOrder=-70;l.frustumCulled=false;l.visible=false;shoot.line=l;shoot.p=new THREE.Vector3();shoot.v=new THREE.Vector3();return l;
}
function updateShoot(dt){
  const l=shoot.line;if(!l)return;
  if(!fx.shoot){l.visible=false;return;}
  shoot.next-=dt;
  if(shoot.t<=0&&shoot.next<=0){
    const rd=()=>{const u=rnd(-1,1),t=rnd(0,Math.PI*2),sq=Math.sqrt(1-u*u);return new THREE.Vector3(sq*Math.cos(t),u,sq*Math.sin(t));};
    const p=rd();shoot.p.copy(p).multiplyScalar(450);shoot.v.copy(rd()).cross(p).normalize();shoot.t=.9;shoot.next=rnd(4,10);
  }
  if(shoot.t>0){
    shoot.t-=dt;shoot.p.addScaledVector(shoot.v,dt*220).setLength(450);
    const tail=shoot.p.clone().addScaledVector(shoot.v,-45).setLength(450),a=l.geometry.attributes.position;
    a.setXYZ(0,shoot.p.x,shoot.p.y,shoot.p.z);a.setXYZ(1,tail.x,tail.y,tail.z);a.needsUpdate=true;
    l.material.opacity=Math.max(0,Math.min(1,shoot.t/.35));l.visible=true;
  }else l.visible=false;
}
