// --- zoom profundo: estrellas por bloques, siempre iguales para la misma galaxia ---
const ZMAX=250,BLOQUE=.01,COL=['#7aa2ff','#a8c4ff','#f4f6ff','#fff4d8','#ffe58a','#ffb45e','#ff6f4a','#ff4a3a','#9fc6ff','#e8f0ff','#c58cff'];
let cen=[0,0],densidad=new Map(),cercanas=[],toque=null;
function medirDensidad(listas){densidad=new Map();for(const L of listas)for(let i=0;i<L.length;i+=8){if(L[i+6]>0)continue;const k=Math.floor(L[i]*25)+','+Math.floor(L[i+1]*25);densidad.set(k,(densidad.get(k)||0)+1)}}
const escala=()=>Math.min(c.clientWidth,c.clientHeight*1.4)*.45*zoom;
const inclina=()=>zoom>4?Math.min(incl,1.15):incl;
function aMundo(sx,sy){const e=escala(),u=(sx-c.clientWidth/2)/e,v=(sy-c.clientHeight/2)/(e*Math.cos(inclina())),co=Math.cos(rot),si=Math.sin(rot);return[cen[0]+u*co+v*si,cen[1]-u*si+v*co]}
