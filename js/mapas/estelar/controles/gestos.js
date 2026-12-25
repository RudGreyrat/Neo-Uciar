const mapaDedos=new Map();let mapaToque=null;
lienzoCv.onpointerdown=e=>{lienzoCv.setPointerCapture(e.pointerId);mapaDedos.set(e.pointerId,[e.clientX,e.clientY]);mapaToque=mapaDedos.size===1?[e.clientX,e.clientY]:null};
const zoomear=k=>dist=Math.max(5,Math.min(40,dist*k));
lienzoCv.onpointermove=e=>{const a=mapaDedos.get(e.pointerId);if(!a)return;const n=[e.clientX,e.clientY],o=[...dedos].find(v=>v[0]!==e.pointerId);
 if(o){const q=o[1];zoomear((Math.hypot(a[0]-q[0],a[1]-q[1])||1)/(Math.hypot(n[0]-q[0],n[1]-q[1])||1))}else{yaw+=(n[0]-a[0])*.006;pitch=Math.max(-.2,Math.min(1.4,pitch+(n[1]-a[1])*.005))}
 mapaDedos.set(e.pointerId,n)};
lienzoCv.onpointercancel=e=>mapaDedos.delete(e.pointerId);
lienzoCv.onpointerup=e=>{mapaDedos.delete(e.pointerId);if(!mapaToque||Math.hypot(e.clientX-mapaToque[0],e.clientY-mapaToque[1])>8)return;mapaToque=null;
 let m=null,md=28;for(const s of estrellas){const d=Math.hypot(s.X-e.clientX,s.Y-e.clientY);if(s.ok&&d<md){md=d;m=s}}elegirEstelar(m)};
lienzoCv.addEventListener('wheel',e=>{e.preventDefault();zoomear(e.deltaY>0?1.1:.9)},{passive:false});
