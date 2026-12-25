// cielo visto desde un punto de la galaxia: usa sus propias estrellas, polvo y nebulosas
function cieloDesde(sx,sy,salto=1){
 const W=2048,H=1024,a=document.createElement('canvas');a.width=W;a.height=H;const x=a.getContext('2d'),P=[];universo(x,W,H,P);
 const hex=(L,i)=>'#'+[3,4,5].map(k=>(Math.round(L[i+k]*15)*17).toString(16).padStart(2,'0')).join('');
 const ver=(L,i)=>{const dx=L[i]-sx,dy=L[i+1]-sy,z=L[i+2]*1.6+((i/8*7919%101)/101-.5)*.035,d=Math.hypot(dx,dy,z)+.012;return[((Math.atan2(dy,dx)/6.2832+1)%1)*W,H/2-Math.atan2(z,Math.hypot(dx,dy))/3.1416*H,d]};
 const mancha=(col,X,Y,t,al)=>{x.globalAlpha=al;x.drawImage(halo(col),X-t,Y-t,t*2,t*2);if(X<t)x.drawImage(halo(col),X+W-t,Y-t,t*2,t*2);if(X>W-t)x.drawImage(halo(col),X-W-t,Y-t,t*2,t*2)};
 x.globalCompositeOperation='lighter';
 const rc=Math.hypot(sx,sy);
 for(const L of[mapa.luz,mapa.joven])for(let i=0;i<L.length;i+=8*(L[i+6]>0?1:salto)){
  const[X,Y,d]=ver(L,i),s=L[i+6];
  if(s>0){if(s<.2)mancha(hex(L,i),X,Y,Math.min(160,s/d*170),Math.min(.3,L[i+7]*.8));continue}
  punto(P,X/W,Y/H,hex(L,i),d<.08?3.4:d<.25?2.2:1.5,Math.min(1,.12+.06/d));
  if(i%320===0)mancha(hex(L,i),X,Y,Math.min(90,22+6/d),.05);
 }
 const cx=((Math.atan2(-sy,-sx)/6.2832+1)%1)*W,t=Math.min(700,Math.atan(.16/(rc+.02))*420);
 mancha('#ffdcab',cx,H/2,t,Math.min(.55,.18+.08/(rc+.1)));
 x.globalCompositeOperation='source-over';
 for(let i=0;i<mapa.polvo.length;i+=8){const[X,Y,d]=ver(mapa.polvo,i);if(d>.04)mancha('#05030a',X,Y,Math.min(70,9/d),.22)}
 puntosCielo=new Float32Array(P);
 return a;
}
