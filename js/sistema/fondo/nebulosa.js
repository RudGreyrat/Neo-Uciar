// ================= Sistemas: binarias, nebulosas, cinturones y nube de Oort =================
function genNebSprite(id,seed,done){   // nebulosa pequeña (≈ tamaño de una galaxia), pintada por trozos
  const d=NEB[id],S=128,data=new Uint8ClampedArray(S*S*4),f1=mkNoise(seed*7919+11),f2=mkNoise(seed*104729+5),k=d.sc*1.6,off=seed%97;
  const ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
  let v=0;
  const step=()=>{
    const end=Math.min(S,v+16);
    for(;v<end;v++){const y=(v+.5)/S*2-1;
      for(let u=0;u<S;u++){
        const x=(u+.5)/S*2-1,env=1-ss(.45,1,Math.hypot(x,y));
        let a=f1(x*k+off,y*k,off*.3,4);if(d.rid)a=1-Math.abs(2*a-1);
        const b=f2(x*k*1.7,y*k*1.7+off,3,2),m=ss(.4,.8,a)*env*1.1,o=(v*S+u)*4;
        for(let c=0;c<3;c++)data[o+c]=Math.min(255,255*m*(d.c1[c]+(d.c2[c]-d.c1[c])*b)*1.25);
        data[o+3]=255;
      }}
    if(v<S){setTimeout(step,0);return;}
    const c=document.createElement('canvas');c.width=c.height=S;c.getContext('2d').putImageData(new ImageData(data,S,S),0,0);
    done(new THREE.CanvasTexture(c));
  };
  step();
}
