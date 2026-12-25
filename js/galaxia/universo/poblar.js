function universo(x,w,h,P){
 const r=azar(semilla^0x2c9277b5),u=w/1000;x.globalCompositeOperation='source-over';x.globalAlpha=1;x.fillStyle='#02030a';x.fillRect(0,0,w,h);
 x.globalCompositeOperation='lighter';
 const tonos=['#3b2a7a','#123f66','#5a1f4e','#0f4a4a'],a=r()*4|0;
 for(let i=0;i<70;i++){const t=(40+r()*150)*u,X=r()*w,Y=h*.5+(r()-.5)*h*.9;x.globalAlpha=.035+r()*.05;x.drawImage(halo(tonos[(a+(r()<.3?1:0))%4]),X-t,Y-t,t*2,t*2)}
 for(let i=0;i<2200;i++){const b=r();x.globalAlpha=.15+b*b*b*.8;x.fillStyle=r()<.2?'#ffd9b0':r()<.3?'#b8ccff':'#ffffff';const X=r(),Y=r();if(P)punto(P,X,Y,x.fillStyle,b>.985?3.6:1.3+b,x.globalAlpha);else{const t=(b>.985?2.2:.9)*Math.max(1,u*.8);x.fillRect(X*w,Y*h,t,t)}}
 for(let i=0;i<14;i++){const t=(3+r()*r()*16)*u;x.save();x.translate(r()*w,r()*h);x.rotate(r()*3.14);x.scale(1,.25+r()*.5);x.globalAlpha=.55;x.drawImage(halo(r()<.5?'#ffd9a8':'#a9c2ff'),-t*2,-t*2,t*4,t*4);x.globalAlpha=.9;x.drawImage(halo('#fff2da'),-t*.6,-t*.6,t*1.2,t*1.2);x.restore()}
 x.globalAlpha=1;
}
