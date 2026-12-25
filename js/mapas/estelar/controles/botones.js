botonEstelar.onclick=()=>{if(!mapa||!densidad.size)return;const c=Math.hypot(...cen)>.02?cen:[.4,0];if(hecha!==semilla||Math.hypot(c[0]-origen[0],c[1]-origen[1])>.02){origen=[...c];cargarEstelar();elegirEstelar(null)}capa.style.display='block';activo=true;requestAnimationFrame(pintarEstelar)};
salir.onclick=()=>{activo=false;capa.style.display='none'};
volver.onclick=()=>{elegirEstelar(null);yaw=0;pitch=.55;dist=11};
filtro.onclick=()=>{nf=(nf+1)%FILTROS.length;filtro.textContent=FILTROS[nf][0];elegirEstelar(null)};
