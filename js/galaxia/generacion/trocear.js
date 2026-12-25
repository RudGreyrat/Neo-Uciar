// cada capa se divide en bloques de 0.2 x 0.2; los destellos grandes van aparte
function trocear(L,datos,r){
 const m=new Map();
 for(let i=0;i<L.length;i+=8){const k=L[i+6]>.05?'grande':Math.floor(L[i]*5)+','+Math.floor(L[i+1]*5);if(!m.has(k))m.set(k,[]);m.get(k).push(i)}
 return[...m].map(([k,ids])=>{
  for(let i=ids.length-1;i>0;i--){const j=r()*(i+1)|0;[ids[i],ids[j]]=[ids[j],ids[i]]}
  const mn=[9,9,9],mx=[-9,-9,-9],ini=datos.length/8;
  for(const i of ids){for(let a=0;a<3;a++){mn[a]=Math.min(mn[a],L[i+a]);mx[a]=Math.max(mx[a],L[i+a])}for(let a=0;a<8;a++)datos.push(L[i+a])}
  const o=mn.map((v,a)=>(v+mx[a])/2);
  return{ini,n:ids.length,o,rad:Math.hypot(mx[0]-o[0],mx[1]-o[1],mx[2]-o[2])+.06,grande:k==='grande'};
 });
}
