function galaxyTex(sd){
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,240,210,.95)');g.addColorStop(.12,'rgba(255,220,170,.5)');g.addColorStop(.5,'rgba(120,150,255,.12)');g.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle=g;x.fillRect(0,0,128,128);x.globalCompositeOperation='lighter';
  let a=sd|0;const r=()=>{a=(Math.imul(a,1664525)+1013904223)|0;return((a>>>0)%10000)/10000;},arms=2+Math.floor(r()*2);
  for(let i=0;i<500;i++){
    const t=r()*5.5,arm=Math.floor(r()*arms)*Math.PI*2/arms,ang=t*1.6+arm+(r()-.5)*.35,rad=4+t*10+(r()-.5)*4;
    x.fillStyle='rgba('+(150+Math.floor(r()*100))+','+(170+Math.floor(r()*60))+',255,'+(.25+r()*.4).toFixed(2)+')';
    x.fillRect(64+Math.cos(ang)*rad,64+Math.sin(ang)*rad,1.6,1.6);
  }
  return new THREE.CanvasTexture(c);
}
