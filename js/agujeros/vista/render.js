function iniciarBH(a){
 const k=$('lienzoBH'),g=k.getContext('webgl',{antialias:false,powerPreference:'low-power'});
 if(!g||g.isContextLost()){$('datosBH').textContent='Tu dispositivo no puede dibujar este objeto';return}
 if(!k.U){
  const q=g.createProgram();for(const[tp,src]of[[g.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'],[g.FRAGMENT_SHADER,FS_FEN]]){const o=g.createShader(tp);g.shaderSource(o,src);g.compileShader(o);g.attachShader(q,o)}
  g.linkProgram(q);if(!g.getProgramParameter(q,g.LINK_STATUS)){$('datosBH').textContent='Tu dispositivo no puede dibujar este objeto';return}g.useProgram(q);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
  const l=g.getAttribLocation(q,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
  const N=new Uint8Array(262144),rn=azar(7);for(let i=0;i<65536;i++)N[i*4]=rn()*256;
  for(let y=0;y<256;y++)for(let x=0;x<256;x++)N[(y*256+x)*4+1]=N[(((y-17)&255)*256+((x-37)&255))*4];
  g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGBA,256,256,0,g.RGBA,g.UNSIGNED_BYTE,N);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
  k.U={};for(const n of['res','t','zoom','inc','giro','fen','disco','sem'])k.U[n]=g.getUniformLocation(q,n);
  k.addEventListener('webglcontextlost',e=>{e.preventDefault();k.U=null;salirAgujero()});
 }
 const U=k.U,v={giro:.18,inc:.3,z:.8},dedos=new Map();
 k.onpointerdown=e=>{k.setPointerCapture(e.pointerId);dedos.set(e.pointerId,[e.clientX,e.clientY])};
 k.onpointerup=k.onpointercancel=e=>dedos.delete(e.pointerId);
 const zm=m=>v.z=Math.min(3,Math.max(.5,v.z*m));
 k.onpointermove=e=>{const p=dedos.get(e.pointerId);if(!p)return;const n=[e.clientX,e.clientY],o=[...dedos].find(d=>d[0]!==e.pointerId);
  if(o){const q=o[1];zm(Math.hypot(n[0]-q[0],n[1]-q[1])/(Math.hypot(p[0]-q[0],p[1]-q[1])||1))}else{v.giro+=(n[0]-p[0])*.005;v.inc=Math.max(.08,Math.min(1,v.inc+(n[1]-p[1])*.004))}dedos.set(e.pointerId,n)};
 k.onwheel=e=>{e.preventDefault();zm(e.deltaY>0?.9:1.1)};
 cancelAnimationFrame(vistaBH);let prev=0,pix=420000,lentos=0;const t0=performance.now();
 const paso=ms=>{
  vistaBH=requestAnimationFrame(paso);const dt=ms-prev;if(dt<32)return;prev=ms;
  if(dt>55&&dt<500){if(++lentos>4){pix=Math.max(60000,pix*.7);lentos=0}}else lentos=0;
  const d=Math.min(devicePixelRatio,1.5),cw=k.clientWidth*d,ch=k.clientHeight*d,es=Math.min(1,Math.sqrt(pix/(cw*ch||1))),w=cw*es|0,h=ch*es|0;
  if(k.width!==w||k.height!==h){k.width=w;k.height=h}
  g.viewport(0,0,w,h);g.uniform2f(U.res,w,h);g.uniform1f(U.t,(ms-t0)/1000+20);g.uniform1f(U.zoom,v.z);g.uniform1f(U.inc,v.inc);g.uniform1f(U.giro,v.giro);g.uniform1f(U.fen,a.fen||0);g.uniform1f(U.disco,a.disco||0);g.uniform1f(U.sem,a.sem%97/7);
  g.drawArrays(g.TRIANGLES,0,3);
 };
 vistaBH=requestAnimationFrame(paso);
}
