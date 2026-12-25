function generar(){
 const r=azar(semilla),g=()=>Math.sqrt(-2*Math.log(r()+1e-9))*Math.cos(6.283*r());
 const rs=azar(semilla^0x5f3759df);tipo=TIPOS[rs()*5|0];
 const n=80000,b=2+(rs()*5|0),k=(2+rs()*6)*.55,d=.15+rs()*.4,[cn,cv,cj,ch]=PALETAS[pal].map(rgb);
 const luz=[],polvo=[],joven=[];
 // tamaño positivo: unidades de galaxia; negativo: píxeles
 const pon=(L,p,col,s,a)=>L.push(p[0],p[1],p[2],col[0],col[1],col[2],s,a);
 const grumos=Array.from({length:9},()=>[g()*.35,g()*.3,.05+r()*.16]);
 const disco=tipo!=='Elíptica'&&tipo!=='Irregular';
 function brazo(desfase,ancho){
  if(tipo==='Irregular'){const q=grumos[r()*9|0];return[q[0]+g()*q[2],q[1]+g()*q[2],g()*.05]}
  let R,a;
  if(tipo==='Anillo'){R=.72+g()*ancho*.18;a=r()*6.283}
  else{
   R=.1+Math.pow(r(),1.1)*.95;const i=r()*(tipo==='Barrada'?2:b)|0;
   a=i*6.283/(tipo==='Barrada'?2:b)+k*Math.log(R/(tipo==='Barrada'?.35:.1))+desfase+g()*ancho*(.7-R*.3);
   if(tipo==='Barrada')R=.35+(R-.1)*.75;
  }
  return[Math.cos(a)*R+g()*.012,Math.sin(a)*R+g()*.012,g()*.012];
 }
 const viejo=()=>{
  if(tipo==='Elíptica'){const R=Math.pow(r(),2)*.9+.02;return[g()*R*.65,g()*R*.45,g()*R*.4]}
  if(tipo==='Irregular')return brazo(0,d).map((v,i)=>v+g()*(i<2?.08:.03));
  if(r()<.22)return[g()*.075,g()*.065,g()*.045];
  if(tipo==='Barrada'&&r()<.25)return[g()*.18,g()*.045,g()*.025];
  if(tipo==='Anillo'&&r()<.6)return brazo(0,d*1.5);
  const R=Math.min(1.2,-Math.log(r()*r()+1e-9)*.19),a=r()*6.283;return[Math.cos(a)*R,Math.sin(a)*R,g()*.018];
 };
 for(let i=0;i<n;i++){
  const p=viejo(),centro=Math.hypot(p[0],p[1])<.16;
  pon(luz,p,centro?cn:cv,-(.7+r()*1.3),.2+r()*.35);
  if(i%70===0)pon(luz,p,centro?cn:cv,.12+r()*.1,centro?.07:.045);
 }
 if(tipo!=='Elíptica'){
  for(let i=0;i<n*.6;i++){const p=brazo(0,d);pon(joven,p,r()<.75?cj:cv,-(.7+r()*r()*2.2),.25+r()*.45);if(i%45===0)pon(luz,p,cj,.07+r()*.09,.07)}
  for(let i=0;i<(disco?2600:700);i++){const p=brazo(-.22,d*.65);p[2]*=.3;pon(polvo,p,[.25,.12,.07],.018+r()*r()*.085,.18+r()*.2)}
  for(let i=0;i<110;i++){const p=brazo(-.06,d*.6);for(let j=0;j<6;j++){const q=[p[0]+g()*.012,p[1]+g()*.012,p[2]];pon(joven,q,ch,.012+r()*.022,.35);pon(joven,q,[.9,.95,1],-(1+r()*2),.8)}}
 }
 pon(joven,[0,0,0],cn,tipo==='Irregular'?.1:.34,tipo==='Irregular'?.2:.55);pon(joven,[0,0,0],[1,.97,.92],.1,tipo==='Irregular'?.1:.9);
 // estrellas cercanas de nuestra propia galaxia
 const fondo=[];for(let i=0;i<900;i++)fondo.push([(r()-.5),(r()-.5),r(),r()]);
 medirDensidad([luz,joven]);mapa={luz,polvo,joven};crearAgujeros();crearFenomenos();if(gl){const datos=[];capas=[luz,polvo,joven].map(L=>trocear(L,datos,r));gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(datos),gl.STATIC_DRAW);pintarFondo(fondo)}
 const l='ABCDEFGHKLMNPRSTVX';
 $('semilla').value=semilla;
 $('nombre').textContent=gl?tipo+' '+l[r()*18|0]+l[r()*18|0]+'-'+(1000+r()*8999|0)+', semilla '+semilla:'Este navegador no permite gráficos 3D (WebGL)';
}
