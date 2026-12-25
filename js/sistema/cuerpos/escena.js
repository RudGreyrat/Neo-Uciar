function disposeGroup(g){while(g.children.length){const c=g.children.pop();if(c.children&&c.children.length)disposeGroup(c);if(c.geometry)c.geometry.dispose();if(c.material){if(c.material.map)c.material.map.dispose();c.material.dispose();}}}
function frameSystem(){
  const asp=Math.min(1,camera.aspect);
  const d=Math.max(5,sysRadius*1.15/(0.414*asp));
  camera.position.set(0,d*.35,d*.94);controls.target.set(0,0,0);controls.update();
}
function setHZ(){
  const b=document.getElementById('btnHZ');
  b.style.background=hzOn?'rgba(5,150,105,.85)':'';
  b.style.borderColor=hzOn?'#34d399':'';
  b.style.color=hzOn?'#fff':'';
  if(hzMesh)hzMesh.visible=hzOn;
  document.getElementById('hzLegend').style.display=(hzOn&&hzMesh)?'block':'none';
}
