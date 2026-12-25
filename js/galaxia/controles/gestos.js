const dedos=new Map();
function acercar(k,x=c.clientWidth/2,y=c.clientHeight/2){
 movido=performance.now();const antesZ=zoom,p=aMundo(x,y);zoom=Math.min(ZMAX,Math.max(.4,zoom*k));
 const q=aMundo(x,y);cen=[cen[0]+p[0]-q[0],cen[1]+p[1]-q[1]];
 if(zoom<1.2)cen=[0,0];
}
const local=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);const p=local(e);dedos.set(e.pointerId,p);toque=dedos.size===1?p:null};
c.onpointerup=e=>{dedos.delete(e.pointerId);const p=local(e);if(toque&&Math.hypot(p[0]-toque[0],p[1]-toque[1])<8){const s=masCercana(p[0],p[1],30);if(s)abrirSistema(s)}toque=null};
c.onpointercancel=e=>dedos.delete(e.pointerId);
c.onpointermove=e=>{
 const a=dedos.get(e.pointerId);if(!a)return;
 const o=[...dedos].find(d=>d[0]!==e.pointerId),n=local(e);movido=performance.now();
 if(o){const q=o[1];acercar(Math.hypot(n[0]-q[0],n[1]-q[1])/(Math.hypot(a[0]-q[0],a[1]-q[1])||1),(n[0]+q[0])/2,(n[1]+q[1])/2)}
 else if(zoom>2.5){const p=aMundo(a[0],a[1]),q=aMundo(n[0],n[1]);cen=[cen[0]+p[0]-q[0],cen[1]+p[1]-q[1]]}
 else{rot+=(n[0]-a[0])*.008;incl=Math.min(1.5,Math.max(0,incl+(a[1]-n[1])*.006))}
 dedos.set(e.pointerId,n);
};
c.addEventListener('wheel',e=>{e.preventDefault();const p=local(e);acercar(e.deltaY<0?1.18:.85,p[0],p[1])},{passive:false});
