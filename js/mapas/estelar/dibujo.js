function proyectar(wx,wy,h,W,H){
 // separa las estrellas en pantalla sin cambiar cuántas hay ni las distancias en años luz
 const E=3.4/BLOQUE;let X=(wx-foco[0])*E,Y=h*E,Z=(wy-foco[1])*E;
 const c=Math.cos(yaw),s=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 [X,Z]=[X*c-Z*s,X*s+Z*c];[Y,Z]=[Y*cp+Z*sp,Z*cp-Y*sp];
 const p=dist+Z;if(p<1)return null;const k=Math.min(W,H*1.3)*.9/p;return{X:W/2+X*k,Y:H/2-Y*k,p}
}
function pintarEstelar(){
 if(!activo)return;requestAnimationFrame(pintarEstelar);
 const tapado=!$('sistema').hidden||!$('agujero').hidden||!$('carga').hidden;capa.style.visibility=tapado?'hidden':'visible';if(tapado)return;
 const d=Math.min(devicePixelRatio,2),W=capa.clientWidth,H=capa.clientHeight;
 if(lienzoCv.width!==(W*d|0)||lienzoCv.height!==(H*d|0)){lienzoCv.width=W*d;lienzoCv.height=H*d;lienzoCv.style.width=W+'px';lienzoCv.style.height=H+'px'}
 lienzo.setTransform(d,0,0,d,0,0);lienzo.globalAlpha=1;lienzo.fillStyle='#02030a';lienzo.fillRect(0,0,W,H);
 // nebulosa de la región: cada zona de la galaxia tiene su color
 for(const[px,py,r,al,g]of[[.55,.3,.6,.3,0],[.3,.65,.55,.2,25],[.8,.7,.45,.16,-35],[.5,.5,.9,.12,0]]){
  const X=((px-yaw*.12)%1.4+1.4)%1.4*W-.2*W,Y=(py+(pitch-.55)*.2)*H,R=r*Math.max(W,H),gr=lienzo.createRadialGradient(X,Y,0,X,Y,R);
  gr.addColorStop(0,'hsla('+(tono+g)+',85%,42%,'+al+')');gr.addColorStop(1,'hsla('+(tono+g)+',85%,30%,0)');lienzo.fillStyle=gr;lienzo.fillRect(0,0,W,H)}
 const r=azar(11);lienzo.fillStyle='#fff';for(let i=0;i<260;i++){lienzo.globalAlpha=.1+r()*.4;lienzo.fillRect(((r()*W-yaw*60)%W+W)%W,r()*H,1.2,1.2)}
 // la cámara se desliza hasta la estrella elegida
 const meta=sel||actual;if(meta){foco[0]+=(meta.wx-foco[0])*.12;foco[1]+=(meta.wy-foco[1])*.12}
 // anillos de distancia alrededor de tu posición (1 bloque = 500 años luz)
 lienzo.globalAlpha=1;lienzo.lineWidth=1;lienzo.font='10px Figtree,system-ui,sans-serif';lienzo.textAlign='center';
 if(actual)for(const n of[2,4,6]){lienzo.strokeStyle='#9fb0d833';lienzo.beginPath();let antes=false,rot=null;
  for(let k=0;k<=72;k++){const a=k*Math.PI/36,q=proyectar(actual.wx+Math.cos(a)*n*BLOQUE,actual.wy+Math.sin(a)*n*BLOQUE,0,W,H);
   if(q){antes?lienzo.lineTo(q.X,q.Y):lienzo.moveTo(q.X,q.Y);if(!rot||q.Y>rot.Y)rot=q}antes=!!q}
  lienzo.stroke();if(rot){lienzo.fillStyle='#9fb0d8aa';lienzo.fillText((n*500).toLocaleString('es')+' al',rot.X,rot.Y+11)}}
 const vis=[];for(const s of estrellas){const p=proyectar(s.wx,s.wy,s.h,W,H);if(p)vis.push(Object.assign(s,p));else{s.p=0;s.ok=false}}
 vis.sort((a,b)=>a.p-b.p);
 const pasa=s=>nf===0||FILTROS[nf][1](datosEstelar(s));
 const linea=(a,b,col)=>{lienzo.strokeStyle=col;lienzo.lineWidth=1;lienzo.beginPath();lienzo.moveTo(a.X,a.Y);lienzo.lineTo(b.X,b.Y);lienzo.stroke()};
 lienzo.globalAlpha=1;
 const yo=actual&&proyectar(actual.wx,actual.wy,actual.h,W,H),nucleo=proyectar(0,0,0,W,H);
 if(yo){for(const s of estrellas.slice(1,12))if(s.p)linea(yo,s,'#ffffff22');
  if(nucleo){const dx=nucleo.X-yo.X,dy=nucleo.Y-yo.Y,l=Math.hypot(dx,dy)||1;linea(yo,{X:yo.X+dx/l*W,Y:yo.Y+dy/l*W},'#ffd59a88')}
  if(sel&&sel!==actual)linea(yo,sel,'#fff')}
 lienzo.font='12px Figtree,system-ui,sans-serif';lienzo.textAlign='center';
 vis.forEach(s=>s.ok=pasa(s));
 for(const s of vis){ // de la más cercana a la más lejana: los nombres no se enciman
  const t=Math.max(4,Math.min(26,120/s.p)),marca=s.ok&&(s===sel||s===actual);
  lienzo.globalAlpha=s.ok?1:.18;lienzo.drawImage(halo(s.col),s.X-t,s.Y-t,t*2,t*2);
  if(!marca)continue;
  // línea hasta el plano: muestra si la estrella está por encima o por debajo
  const pie=proyectar(s.wx,s.wy,0,W,H);if(pie){linea(s,pie,'#ffffff44');lienzo.fillStyle='#ffffff66';lienzo.fillRect(pie.X-1.5,pie.Y-1.5,3,3)}
  if(s===sel){lienzo.strokeStyle='#ffd59a66';lienzo.lineWidth=1;lienzo.beginPath();lienzo.arc(s.X,s.Y,19+Math.sin(performance.now()/250)*3,0,7);lienzo.stroke()}
  lienzo.strokeStyle=s===sel?'#ffd59a':visitadas.has(s.sem)?'#7fe0e8':'#ffffffaa';lienzo.lineWidth=s===sel?2.5:1;lienzo.beginPath();lienzo.arc(s.X,s.Y,s===sel?14:9,0,7);lienzo.stroke();
  if(s===actual){lienzo.strokeStyle='#ff5a6a';lienzo.lineWidth=2;lienzo.strokeRect(s.X-6,s.Y-30,12,12);lienzo.beginPath();lienzo.moveTo(s.X,s.Y-18);lienzo.lineTo(s.X,s.Y-10);lienzo.stroke()}
  // el nombre solo aparece en la estrella que abriste
  if(s===sel){lienzo.fillStyle='#fff';lienzo.fillText(s.nombre,s.X,s.Y-(s===actual?37:24))}}
 lienzo.globalAlpha=1;const mw=Math.min(180,W*.42),mh=mw*.625;lienzo.drawImage(mini,6,6,mw,mh);
 const mx=6+mw*(120+origen[0]*90)/240,my=6+mh*(75+origen[1]*52)/150;lienzo.strokeStyle='#ffd59a';lienzo.lineWidth=2;lienzo.beginPath();lienzo.arc(mx,my,4,0,7);lienzo.stroke();
 lienzo.textAlign='left';lienzo.fillStyle='#eceaff';lienzo.fillText('Núcleo galáctico: '+Math.round(Math.hypot(...origen)*LY).toLocaleString('es')+' años luz',10,mh+20);
}
