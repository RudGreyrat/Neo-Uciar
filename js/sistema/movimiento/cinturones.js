function rockGeo(seed){
  const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position,n=mkNoise(seed|0),v=new THREE.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=1+.45*(n(v.x*1.6,v.y*1.6,v.z*1.6,3)-.5);p.setXYZ(i,v.x*k,v.y*k,v.z*k);}
  g.computeVertexNormals();return g;
}
function rockTex(x){   // textura según la composición del cinturón
  const W=128,H=64,n=mkNoise((x.seed||1)|0),d=new Uint8ClampedArray(W*H*4),
    pal=x.icy?[[190,215,240],[245,250,255]]:x.comp[0]==='M'?[[120,125,135],[225,230,240]]:x.comp[0]==='C'?[[45,43,42],[110,104,98]]:[[140,110,80],[215,185,145]];
  for(let v=0;v<H;v++){const lat=(.5-(v+.5)/H)*Math.PI,cl=Math.cos(lat),yy=Math.sin(lat);
    for(let u=0;u<W;u++){
      const lon=u/W*2*Math.PI,a=cl*Math.cos(lon),b=cl*Math.sin(lon);
      let c=lp(pal[0],pal[1],n(a*4,yy*4,b*4,4));
      const cr=n(a*9+3,yy*9,b*9,2);if(cr<.3)c=c.map(q=>q*.62);else if(cr<.34)c=c.map(q=>Math.min(255,q*1.25));
      const o=(v*W+u)*4;d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=255;
    }}
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.getContext('2d').putImageData(new ImageData(d,W,H),0,0);
  return new THREE.CanvasTexture(cv);
}
function updateBelts(dt){if(fx.belts&&dt)belts.forEach(b=>b.grp.rotation.y+=dt*b.spd*(parent.kO||1));}
