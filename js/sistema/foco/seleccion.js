const _v=new THREE.Vector3(),_rc=new THREE.Raycaster();
function pickAt(cx,cy){
  const rect=renderer.domElement.getBoundingClientRect();
  const x=cx-rect.left,y=cy-rect.top;
  let best=null,bd=28;
  const test=(wp,i,j,pen)=>{_v.copy(wp).project(camera);if(_v.z>1)return;
    const d=Math.hypot((_v.x+1)/2*rect.width-x,(1-_v.y)/2*rect.height-y)+pen;if(d<bd){bd=d;best={i,j};}};
  planetData.forEach((p,i)=>{test(p.wp,i,-1,0);p.moons.forEach((m,j)=>{if(m.holder.visible)test(m.wp,i,j,4);});});
  if(vuelo){if(!vista&&!viaje)fijarDestino(best);return;}
  if(best){setFocus(best.j>=0?{kind:'moon',i:best.i,j:best.j}:{kind:'planet',i:best.i});return;}
  _rc.setFromCamera({x:x/rect.width*2-1,y:-(y/rect.height)*2+1},camera);
  const hit=_rc.intersectObjects([coreMesh,chromoMesh].concat(current.binary?[coreMesh2,chromoMesh2]:[]));
  if(hit.length){const o=hit[0].object;setFocus({kind:'star',k:(o===coreMesh2||o===chromoMesh2)?1:0});return;}
  if(belts.length&&fx.belts){   // toque sobre un cinturón: corta el plano orbital
    sysGroup.updateMatrixWorld();const ray=_rc.ray.clone().applyMatrix4(new THREE.Matrix4().copy(sysGroup.matrixWorld).invert());
    if(Math.abs(ray.direction.y)>1e-4){
      const t=-ray.origin.y/ray.direction.y;
      if(t>0){const r=Math.hypot(ray.origin.x+t*ray.direction.x,ray.origin.z+t*ray.direction.z);
        let bb=null,bd=1e9;belts.forEach(x=>{const d=Math.abs(r-x.r)-x.w/2;if(d<.3&&d<bd){bd=d;bb=x;}});
        if(bb)openBelt(bb.data);}
    }
  }
}
