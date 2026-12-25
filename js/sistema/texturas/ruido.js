const _L=(a,b,t)=>a+(b-a)*t,_fd=t=>t*t*t*(t*(t*6-15)+10);
function _gr(h,x,y,z){h&=15;const u=h<8?x:y,v=h<4?y:(h===12||h===14)?x:z;return((h&1)?-u:u)+((h&2)?-v:v);}
function mkNoise(seed){   // ruido Perlin 3D: continuo, sin cuadrículas, rápido
  const base=new Uint8Array(256),p=new Uint8Array(512);for(let i=0;i<256;i++)base[i]=i;
  let a=(seed|0)||1;const r32=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};
  for(let i=255;i>0;i--){const j=Math.floor(r32()*(i+1)),t=base[i];base[i]=base[j];base[j]=t;}
  for(let i=0;i<512;i++)p[i]=base[i&255];
  const nz=(x,y,z)=>{
    const fx=Math.floor(x),fy=Math.floor(y),fz=Math.floor(z),X=fx&255,Y=fy&255,Z=fz&255;x-=fx;y-=fy;z-=fz;
    const u=_fd(x),v=_fd(y),w=_fd(z),A=p[X]+Y,AA=p[A]+Z,AB=p[A+1]+Z,B=p[X+1]+Y,BA=p[B]+Z,BB=p[B+1]+Z;
    return _L(_L(_L(_gr(p[AA],x,y,z),_gr(p[BA],x-1,y,z),u),_L(_gr(p[AB],x,y-1,z),_gr(p[BB],x-1,y-1,z),u),v),
              _L(_L(_gr(p[AA+1],x,y,z-1),_gr(p[BA+1],x-1,y,z-1),u),_L(_gr(p[AB+1],x,y-1,z-1),_gr(p[BB+1],x-1,y-1,z-1),u),v),w);
  };
  return (x,y,z,o=5)=>{let v=0,am=.5,f=1,t=0;for(let i=0;i<o;i++){v+=am*nz(x*f,y*f,z*f);t+=am;am*=.5;f*=2;}return Math.min(1,Math.max(0,v/t*.55+.5));};
}
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const lp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const RC={'Rocoso árido':['#8b5a3c','#d2a679'],'Rocoso caliente':['#6b4a35','#b8864f'],'Rocoso estéril':['#5d5a57','#a09c97'],'Rocoso frío':['#6c7482','#b7c2d0'],'Rocoso templado':['#6f6a55','#a89f7a'],'Helado':['#8aa0b8','#e8f2ff']};
const GP={'Gigante gaseoso':['#c98b5a','#e8cfa8','#a3643a'],'Gaseoso':['#d9b97a','#b58b4c','#efe0b0'],'Gigante helado':['#4aa8d8','#7fd3f0','#2f6fb0']};
const VC={O:'#7aa2ff',B:'#8fb4ff',A:'#6fcf97',F:'#52b96a',G:'#2f8f3f',K:'#a59a2e',M:'#3a2547',D:'#3a2547',N:'#2a1f35'};
const VN={O:'Azul-blanca (refleja UV)',B:'Azul',A:'Verde azulada',F:'Verde clara',G:'Verde',K:'Amarillo-naranja',M:'Púrpura oscuro / negra',D:'Púrpura oscuro',N:'Negra'};
const BC={ocean:'#1f6fa8',ice:'#e6f0fa',tundra:'#969b78',desert:'#c9a36b',grass:'#7ab648',forest:'#2f7d32',rock:'#7d7a75',lava:'#ff6a1a'};
const BN={ocean:'Océano',ice:'Hielo / nieve',tundra:'Tundra',desert:'Desierto',grass:'Pradera',forest:'Bosque / selva',rock:'Roca / montaña',lava:'Lava'};
