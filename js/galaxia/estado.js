const $=id=>document.getElementById(id),c=$('c'),gl=c.getContext('webgl',{antialias:false,preserveDrawingBuffer:false});
const TIPOS=['Espiral','Barrada','Elíptica','Anillo','Irregular'];
// núcleo, disco viejo, estrellas jóvenes, nebulosas
const PALETAS={'Natural':['#ffdcab','#d9c3b0','#a9c6ff','#ff6f91'],'Nebulosa':['#ffe9d0','#b9a0e0','#7fe0e8','#e66bff'],'Brasa':['#ffe6b0','#d99a70','#ffd2a0','#ff5a4a'],'Hielo':['#f4f8ff','#a9bde0','#7fc8ff','#9a8cff']};
let tipo='Espiral',pal='Natural',semilla=1,rot=0,incl=.95,zoom=1,pausa=matchMedia('(prefers-reduced-motion:reduce)').matches,capas=[];
const PESOS=[0.3,2,5,8,12,17,45,4,0.3,5.9,0.5];
const tipoEstrella=x=>{x*=100;for(let i=0;i<10;i++)if((x-=PESOS[i])<0)return i;return 10};
function azar(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296}}
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
