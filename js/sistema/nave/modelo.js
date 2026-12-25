function crearModelo(){
const T=THREE,d=parent.NAVE,dec=(s,C)=>new C(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
const P=dec(d.P,Float32Array),N=dec(d.N,Int8Array),U=dec(d.U,Uint16Array),I=dec(d.I,Uint16Array),col=new Float32Array(P.length),uv=Float32Array.from(U,v=>v/65535),pos=new Float32Array(P.length);
for(let i=0;i<P.length;i+=3){pos.set([P[i],P[i+1]-.17,P[i+2]-.147],i);const s=.7+.5*Math.max(0,(-.4*N[i]+.85*N[i+1]+.35*N[i+2])/127);col.set([s,s,s],i)}
const g=new T.BufferGeometry();[['position',pos,3],['color',col,3],['uv',uv,2]].forEach(([n,a,k])=>g.setAttribute(n,new T.BufferAttribute(a,k)));g.setIndex(new T.BufferAttribute(I,1));
const tx=new T.TextureLoader().load(d.T);tx.flipY=false;
const nave=new T.Group();nave.add(new T.Mesh(g,new T.MeshBasicMaterial({map:tx,vertexColors:true})));
const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.3,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64);
const luz=new T.CanvasTexture(cv),llamas=[];
for(const [a,b] of [[.107,.195],[.181,.158],[.108,.103]])for(const s of [-1,1]){const f=new T.Sprite(new T.SpriteMaterial({map:luz,color:a<.14?0xff7a2a:0xb25cff,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));f.position.set(s*a,b-.17,-.58);nave.add(f);llamas.push(f)}
return{T,nave,llamas}}
