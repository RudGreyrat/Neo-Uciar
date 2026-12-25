function cargarEstelar(){
 estrellas=[];const cx=Math.floor(origen[0]/BLOQUE),cy=Math.floor(origen[1]/BLOQUE);
 for(let i=cx-5;i<=cx+5;i++)for(let j=cy-5;j<=cy+5;j++){
  const den=densidad.get(Math.floor(i*BLOQUE*25)+','+Math.floor(j*BLOQUE*25))||0;if(!den)continue;
  const s=(semilla^Math.imul(i,73856093)^Math.imul(j,19349663))|0,r=azar(s),n=Math.min(3,Math.floor(Math.sqrt(den)/6+r()));
  for(let q=0;q<n;q++){const wx=(i+r())*BLOQUE,wy=(j+r())*BLOQUE,tp=tipoEstrella(r()),sem=(s+q*999983)>>>0,f=ficha(sem,tp);
   estrellas.push({wx,wy,tp,sem,nombre:f.nombre,col:f.col,h:(azar(sem)()-.5)*.05,d0:Math.hypot(wx-origen[0],wy-origen[1])})}}
 estrellas.sort((a,b)=>a.d0-b.d0);actual=estrellas[0]||null;
 if(actual)origen=[actual.wx,actual.wy];
 foco=[...origen];
 tono=regionDe(...origen).tono;
 // minimapa de la galaxia
 mini=document.createElement('canvas');mini.width=240;mini.height=150;const m=mini.getContext('2d');m.globalCompositeOperation='lighter';
 for(const L of[mapa.luz,mapa.joven])for(let i=0;i<L.length;i+=8*9){if(L[i+6]>0)continue;m.fillStyle='rgba('+(L[i+3]*255|0)+','+(L[i+4]*255|0)+','+(L[i+5]*255|0)+',.35)';m.fillRect(120+L[i]*90,75+L[i+1]*52,1.2,1.2)}
 hecha=semilla;
}
