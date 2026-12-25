function startPreview(tex,q,ring){
  const cv=document.getElementById('mCanvas');if(!cv)return;
  const ctx=cv.getContext('2d'),SW=300,SH=220,cx=SW/2,cy=SH/2,gas=!PT[q.t].rock,Rr=ring?Math.min(92,Math.floor(140/ring.outer)):92;
  const tc=document.createElement('canvas');tc.width=tex.W;tc.height=tex.H;
  tc.getContext('2d').putImageData(new ImageData(tex.data,tex.W,tex.H),0,0);
  const oc=document.createElement('canvas');oc.width=SW;oc.height=SH;const octx=oc.getContext('2d');
  const atm=(q.P>.1&&!gas)?(q.t==='Lava'?[255,120,50]:q.T>320?[230,190,140]:q.T<250?[200,225,255]:[120,180,255]):null,px=[];
  for(let y=0;y<SH;y++)for(let x=0;x<SW;x++){
    const nx=(x-cx)/Rr,ny=-(y-cy)/Rr,r2=nx*nx+ny*ny;if(r2>1)continue;const nz=Math.sqrt(1-r2);
    px.push([(y*SW+x)*4,(.5-Math.asin(ny)/Math.PI)*tex.H-.5,Math.atan2(nz,nx),Math.max(gas?.4:.22,-.5*nx+.4*ny+.75*nz),atm?Math.pow(1-nz,3)*.8:0]);
  }
  const strip=ring?ringStrip(ring):null;
  const drawRing=(a0,a1)=>{
    const w=Rr*(ring.outer-ring.inner)/60*1.7+.5;
    for(let k=0;k<60;k++){
      const t=k/59,r=Rr*(ring.inner+(ring.outer-ring.inner)*t),o=Math.floor(t*255)*4,al=strip[o+3]/255;if(al<.02)continue;
      ctx.strokeStyle='rgba('+strip[o]+','+strip[o+1]+','+strip[o+2]+','+al.toFixed(2)+')';ctx.lineWidth=w;
      ctx.beginPath();ctx.ellipse(cx,cy,r,r*.3,-ring.tilt*Math.PI/180*.6,a0,a1);ctx.stroke();
    }
  };
  const img=octx.createImageData(SW,SH),d=img.data,td=tex.data;let th=0;
  const loop=()=>{
    ctx.clearRect(0,0,SW,SH);
    if(prevMode==='map')ctx.drawImage(tc,0,(SH-150)/2,SW,150);
    else{
      d.fill(0);th+=.012;
      for(const p of px){
        const TW=tex.W,TH=tex.H,uf=((((p[2]+th)/(2*Math.PI))%1+1)%1)*TW,x0=Math.floor(uf),fx=uf-x0,x1=(x0+1)%TW,vf=p[1];   // muestreo bilineal
        const y0=Math.max(0,Math.min(TH-1,Math.floor(vf))),y1=Math.min(TH-1,y0+1),fy=Math.max(0,vf-y0),sh=p[3],o=p[0];
        const i00=(y0*TW+x0)*4,i10=(y0*TW+x1)*4,i01=(y1*TW+x0)*4,i11=(y1*TW+x1)*4,w00=(1-fx)*(1-fy),w10=fx*(1-fy),w01=(1-fx)*fy,w11=fx*fy;
        for(let c=0;c<3;c++)d[o+c]=(td[i00+c]*w00+td[i10+c]*w10+td[i01+c]*w01+td[i11+c]*w11)*sh+(atm?atm[c]*p[4]:0);
        d[o+3]=255;
      }
      octx.putImageData(img,0,0);
      if(ring)drawRing(Math.PI,2*Math.PI);
      ctx.drawImage(oc,0,0);
      if(ring)drawRing(0,Math.PI);
    }
    prevRAF=requestAnimationFrame(loop);
  };
  loop();
}
