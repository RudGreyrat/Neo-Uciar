function abrirSistema(s){
 if(ocupado)return;if(s.agujero){abrirAgujero(s);return}ocupado=true;estrellaActual=s;inicioCarga=performance.now();carga('Viajando a '+ficha(s.sem,s.tp).nombre);
 clearTimeout(espera);espera=setTimeout(()=>{$('carga').hidden=true;ocupado=false},12000);
 requestAnimationFrame(()=>setTimeout(()=>prepararSistema(s),30));
}
