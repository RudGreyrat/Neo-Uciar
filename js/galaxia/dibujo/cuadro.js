function dibujar(t=0){
 requestAnimationFrame(dibujar);if(!gl||!$('sistema').hidden||!$('agujero').hidden)return;
 const dt=t-antes;antes=t;
 if(dt>28&&dt<500)calidad=Math.max(.12,calidad*.93);else if(dt<19)calidad=Math.min(1,calidad*1.02);
 if(!pausa&&zoom<3)rot+=.0008;
 const dpr=Math.min(devicePixelRatio,2),W=c.clientWidth*dpr|0,H=c.clientHeight*dpr|0;
 if(c.width!==W||c.height!==H){c.width=W;c.height=H}
 gl.viewport(0,0,W,H);gl.clearColor(.008,.01,.022,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);
 gl.uniform2f(U.res,W,H);gl.uniform1f(U.px,dpr*Math.sqrt(Math.min(zoom,5)));gl.uniform1f(U.rot,rot);gl.uniform1f(U.incl,inclina());gl.uniform2f(U.cen,cen[0],cen[1]);
 const esc=Math.min(W,H*1.4)*.45*zoom,co=Math.cos(rot),si=Math.sin(rot),ci=Math.cos(inclina()),se=Math.sin(inclina());
 const visible=q=>{if(q.grande)return true;const x=q.o[0]-cen[0],y=q.o[1]-cen[1],z=q.o[2],u=(x*co-y*si)*esc,v=((x*si+y*co)*ci-z*se)*esc,m=q.rad*esc;return Math.abs(u)<W/2+m&&Math.abs(v)<H/2+m};
 const vistos=capas.map(l=>l.filter(visible));
 const total=vistos.flat().reduce((s,q)=>s+q.n,0);
 // nivel de detalle: menos puntos si el equipo va lento o mientras se mueve la vista
 const f=Math.min(1,160000/total)*calidad*(performance.now()-movido<200?.5:1);
 gl.uniform1f(U.esc,esc);gl.uniform1f(U.boost,Math.min(2.2,1/Math.sqrt(f)));
 vistos.forEach((lista,i)=>{
  gl.uniform1f(U.polvo,i===1?1:0);gl.blendFunc(gl.ONE,i===1?gl.ONE_MINUS_SRC_ALPHA:gl.ONE);
  for(const q of lista)gl.drawArrays(gl.POINTS,q.ini,q.grande||i===1?q.n:Math.ceil(q.n*f));
 });
 pintarCercanas();
 const s=$('estrellas');if(s.width!==W||s.height!==H||s.dato!==estrellasFondo){s.width=W;s.height=H;s.dato=estrellasFondo;const x=s.getContext('2d');
  universo(x,W,H)}
}
