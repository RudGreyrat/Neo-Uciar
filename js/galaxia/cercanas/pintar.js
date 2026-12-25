function pintarCercanas(){
 const k=$('cerca'),d=Math.min(devicePixelRatio,2),w=c.clientWidth,h=c.clientHeight,x=k.getContext('2d');
 if(k.width!==(w*d|0)||k.height!==(h*d|0)){k.width=w*d;k.height=h*d}
 x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);cercanas=[];let nuevas=24;if(fichas.size>6000)fichas.clear();
 const aviso=zoom<10?'Acércate para ver las estrellas una por una':'Toca una estrella o un fenómeno';if($('pista').textContent!==aviso)$('pista').textContent=aviso;
 pintarAgujeros(x,w,h);
 if(zoom<10)return;
 const es=[aMundo(0,0),aMundo(w,0),aMundo(0,h),aMundo(w,h)],xs=es.map(p=>p[0]),ys=es.map(p=>p[1]),e=escala(),co=Math.cos(rot),si=Math.sin(rot),ci=Math.cos(inclina()),vis=Math.min(1,(zoom-10)/8);
 for(let i=Math.floor(Math.min(...xs)/BLOQUE);i<=Math.max(...xs)/BLOQUE;i++)for(let j=Math.floor(Math.min(...ys)/BLOQUE);j<=Math.max(...ys)/BLOQUE;j++){
  const den=densidad.get(Math.floor(i*BLOQUE*25)+','+Math.floor(j*BLOQUE*25))||0;if(!den)continue;
  const s=(semilla^Math.imul(i,73856093)^Math.imul(j,19349663))|0,r=azar(s),n=Math.min(3,Math.floor(Math.sqrt(den)/6+r()));
  for(let q=0;q<n;q++){
   const px=(i+r())*BLOQUE-cen[0],py=(j+r())*BLOQUE-cen[1],tp=tipoEstrella(r()),sem=(s+q*999983)>>>0;
   const X=w/2+(px*co-py*si)*e,Y=h/2+(px*si+py*co)*ci*e;if(X<-20||Y<-20||X>w+20||Y>h+20)continue;
   let f=fichas.get(sem+':'+tp);if(!f){if(nuevas>0){nuevas--;f=ficha(sem,tp)}else f={col:COL[tp],tam:.8}}
   const base=Math.min(26,3+Math.sqrt(zoom));
   const astro=(ax,ay,col,tam)=>{const t=base*(.45+tam*.7);x.globalAlpha=vis;x.drawImage(halo(col),ax-t,ay-t,t*2,t*2);x.fillStyle=col;x.beginPath();x.arc(ax,ay,t*.22,0,7);x.fill()};
   if(f.colB){const g=base*.45,an=sem%628/100,ox=Math.cos(an)*g,oy=Math.sin(an)*g;astro(X-ox,Y-oy,f.col,f.tam*.8);astro(X+ox,Y+oy,f.colB,f.tamB*.8)}
   else astro(X,Y,f.col,f.tam);
   cercanas.push({X,Y,tp,sem,wx:px+cen[0],wy:py+cen[1]});
  }
 }
}
