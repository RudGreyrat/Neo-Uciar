// en la vista global el sol se atenúa y el planeta recibe más luz de relleno
const DIM={value:1};let dimListo=false;
function atenuar(k){   // k: 0 normal, 1 atenuado del todo
 if(!dimListo){dimListo=true;
  for(const s of [coreMesh,chromoMesh,coronaMesh,coreMesh2,chromoMesh2,coronaMesh2]){const m=s.material,f=m.fragmentShader,n=f.lastIndexOf('}');
   m.uniforms.uDim=DIM;m.fragmentShader='uniform float uDim;\n'+f.slice(0,n)+(m.transparent?'gl_FragColor*=uDim;':'gl_FragColor.rgb*=uDim;')+'}';m.needsUpdate=true}}
 DIM.value=1-.62*k;
 for(const g of [group,group2]){const d=g.userData.glare;if(d)d.material.opacity=1-.85*k}
 const a=scene.children.find(o=>o.isAmbientLight);if(a)a.intensity=1+.35*k;sunLight.intensity=(current.binary?1.2:1.7)*(1-.35*k)}
let tenue=0;
function pintaHud(b,cam,dt){
 const fin=vista?1:0;
 if(tenue!==fin){tenue+=Math.sign(fin-tenue)*Math.min(Math.abs(fin-tenue),dt*2);atenuar(tenue)}   // transición de medio segundo
 const z=document.getElementById('btnHZ');if(z)z.style.visibility=vista?'hidden':'';
 vista?pintaGlobal(cam,dt):pintaOrbita(b)}
