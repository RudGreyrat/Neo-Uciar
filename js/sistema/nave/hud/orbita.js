function entrar(b){vista=b;vista.prev=b.pos.clone();giro=0;v=0;nave.visible=false;soloVuelo(false);hoja.classList.remove('ver');ficha.textContent='Acceder';hud.style.display='none';glob.style.display='block';
 volver.textContent=vuelo?'Volver a órbita':'Volver al sistema';
 const i=info(b);cabecera(i);gPie.textContent='Toca un sector para ver sus coordenadas';pestana(i,0)}
function pintaOrbita(b){
 hud.style.display=!vista&&b?'block':'none';
 if(!b)return;
  if(b.pri>1&&b.d<b.r*1.12){entrar(b);return}
  const i=info(b),d=b.pos.distanceTo(nave.position);
  if(clave!==i.nombre){clave=i.nombre;hNom.innerHTML='<b style="font-size:16px">'+i.nombre+'</b><br>'+i.tipo.toUpperCase()+' · ÓRBITA';hTel.innerHTML='<b>TELEMETRÍA</b>'+datos(i)}
  hDis.textContent='Distancia orbital: '+num(Math.max(0,d-i.rad)/i.rad*i.km)+' km';
  if(b.pri===1){mira.style.display='none';return}
  // marco sobre la luna más cercana
  let j=-1,md=1e9;planetData[b.pi].moons.forEach((m,k)=>{const x=m.wp.distanceTo(nave.position);if(x<md){md=x;j=k}});
  const m=planetData[b.pi].moons[j],s=m&&pant(m.wp);mira.style.display=s?'block':'none';
  if(s){const t=Math.max(26,m.rad/md*innerHeight*2.4);mira.style.left=s[0]+'px';mira.style.top=s[1]+'px';mira.style.width=mira.style.height=t+'px';mNom.textContent=mname(b.pi,j)}
  }
