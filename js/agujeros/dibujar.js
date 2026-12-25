function pintarAgujeros(x,w,h){
 const e=escala(),co=Math.cos(rot),si=Math.sin(rot),ci=Math.cos(inclina());
 for(const a of hoyos){
  if(!a.central&&zoom<(a.fen?4:10))continue;
  const px=a.wx-cen[0],py=a.wy-cen[1],X=w/2+(px*co-py*si)*e,Y=h/2+(px*si+py*co)*ci*e;if(X<-40||Y<-40||X>w+40||Y>h+40)continue;
  const R=Math.min(a.central?34:18,(a.central?3:2)+Math.sqrt(zoom)*2);
  x.globalAlpha=1;
  if(a.fen){const col=FEN[a.fen].c,t=performance.now()/1000;x.strokeStyle=col;x.lineWidth=2;x.drawImage(halo(col),X-R*2.5,Y-R*2.5,R*5,R*5);
   if(a.fen<3){const an=a.fen===2?t*4:-1.35,l=R*(a.fen===1?6:3);x.beginPath();x.moveTo(X-Math.cos(an)*l,Y-Math.sin(an)*l);x.lineTo(X+Math.cos(an)*l,Y+Math.sin(an)*l);x.stroke()}
   else{x.beginPath();x.ellipse(X,Y,R*1.4,R*(a.fen===4?.9:1.4),a.sem%6,0,7);x.stroke()}
   x.fillStyle='#fff';x.beginPath();x.arc(X,Y,R*.35,0,7);x.fill();cercanas.push({X,Y,wx:a.wx,wy:a.wy,agujero:a});continue}
  x.lineWidth=R*.3;x.strokeStyle=a.disco?'#ffb45e':'#8f9bd8';
  if(a.disco){x.beginPath();x.ellipse(X,Y,R*2,R*.55,-.25,0,7);x.stroke()}
  x.fillStyle='#000';x.beginPath();x.arc(X,Y,R,0,7);x.fill();x.lineWidth=1.5;x.stroke();
  cercanas.push({X,Y,wx:a.wx,wy:a.wy,agujero:a});
 }
}
