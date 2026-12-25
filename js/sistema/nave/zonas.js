function crearZonas(T){
// zonas invisibles (solo matemáticas): dentro de una, 24 h de órbita = 15 min (lunas 3 min). Los giros usan siempre la duración del generador a 1 año = 1 h 30 min; fuera, 1 año = 1 h 30 min
const RAPIDO=365.25*1800/5400,ORBITA=1800/900,ORBITA_LUNA=1800/180;
// r: límite para no atravesar el cuerpo; z: radio de la zona; pri: luna > planeta > estrella
const cuerpos=()=>{const l=[],add=(o,pos,r,z,pri,pi,pj)=>l.push({o,pos,r,z,pri,pi,pj});
 [group,group2].forEach((g,k)=>{if(k&&!current.binary)return;const t=g.scale.x;add(g,g.getWorldPosition(new T.Vector3()),t*2.4,t*6,1,-1,k)});
 planetData.forEach((p,i)=>{const n=p.moons.length;add(p.holder,p.wp,p.rad*1.17,Math.max(p.rad*4,n?p.rad*1.9+.15+.18*(n-1)+.2:0),2,i);
  p.moons.forEach((m,j)=>add(m.holder,m.wp,m.rad*1.17,m.rad*4,3,i,j))});
 return l};
return{cuerpos,RAPIDO,ORBITA,ORBITA_LUNA}}
