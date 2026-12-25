const ZERO=new THREE.Vector3(),_fp=new THREE.Vector3();
function focusWP(){
  if(!fcs)return ZERO;
  if(fcs.kind==='star'){(fcs.k?group2:group).getWorldPosition(_fp);return _fp;}
  const p=planetData[fcs.i];return fcs.kind==='planet'?p.wp:p.moons[fcs.j].wp;
}
function applyVisibility(){
  planetData.forEach((p,i)=>{
    const show=!!fcs&&fcs.kind!=='star'&&fcs.i===i;
    p.moons.forEach(m=>m.holder.visible=show);p.orbits.visible=show;
  });
}
