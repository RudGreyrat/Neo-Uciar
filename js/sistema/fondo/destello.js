let _glare=null;
function glareTex(){   // destello con 4 rayos
  if(_glare)return _glare;
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
  const g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(255,255,255,.85)');g.addColorStop(.1,'rgba(255,255,255,.35)');g.addColorStop(.35,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=g;x.fillRect(0,0,256,256);x.globalCompositeOperation='lighter';
  const sp=vert=>{const h=x.createLinearGradient(0,0,vert?0:256,vert?256:0);h.addColorStop(0,'rgba(255,255,255,0)');h.addColorStop(.5,'rgba(255,255,255,.55)');h.addColorStop(1,'rgba(255,255,255,0)');
    x.fillStyle=h;if(vert)x.fillRect(127,0,2,256);else x.fillRect(0,127,256,2);};
  sp(false);sp(true);
  return _glare=new THREE.CanvasTexture(c);
}
