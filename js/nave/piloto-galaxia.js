(()=>{const zona=$('cielo'),img=new Image(),btn=document.createElement('button'),ent=document.createElement('button'),p=palanca(document,zona);
 img.src=window.NAVE_IMG;img.alt='';img.style.cssText='position:absolute;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;pointer-events:none;display:none;filter:drop-shadow(0 0 6px #7ab8ff88)';
 btn.textContent='Pilotar';btn.style.cssText='position:absolute;right:10px;top:10px;background:#10132add';
 ent.textContent='Entrar al sistema';ent.style.cssText='position:absolute;left:50%;top:calc(50% + 56px);transform:translateX(-50%);background:#ffd59a;color:#05060f;display:none';
 zona.append(img,btn,ent);let rumbo=0,v=0,antes=0,cerca=null;
 btn.onclick=()=>{piloto=!piloto;if(piloto&&zoom<40)zoom=40};
 ent.onclick=()=>{if(cerca)abrirSistema(cerca)};
 p.alternar=()=>{if($('sistema').hidden&&$('agujero').hidden&&!window.en3d)btn.click()};p.entrar=()=>ent.click();
 const paso=t=>{requestAnimationFrame(paso);const dt=Math.min(.05,(t-antes)/1000);antes=t;
  const ver=piloto&&!window.en3d&&$('sistema').hidden&&$('agujero').hidden;p.ver(ver);$('zooms').style.display=ver?'none':'';img.style.display=ver?'block':'none';btn.textContent=piloto?'Salir de la nave':'Pilotar';
  cerca=ver&&zoom>=10?masCercana(c.clientWidth/2,c.clientHeight/2,46):null;ent.style.display=cerca?'block':'none';
  if(!ver)return;
  const m=Math.hypot(p.x,p.y);
  if(m>.15){const d=Math.atan2(p.x,-p.y)-rumbo;rumbo+=Math.atan2(Math.sin(d),Math.cos(d))*Math.min(1,dt*6)}
  v+=((p.gas?190:m>.15?m*90:0)-v)*Math.min(1,dt*3);
  if(v>1){const w=c.clientWidth/2,h=c.clientHeight/2,a=aMundo(w,h),b=aMundo(w+Math.sin(rumbo)*v*dt,h-Math.cos(rumbo)*v*dt),n=[cen[0]+b[0]-a[0],cen[1]+b[1]-a[1]];if(Math.hypot(...n)<1.5)cen=n}
  img.style.transform=`rotate(${rumbo}rad) scale(${p.gas?1.08:1})`};
 requestAnimationFrame(paso)})();
