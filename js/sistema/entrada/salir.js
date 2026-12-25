function salirSistema(){
 if(ocupado||$('sistema').hidden)return;ocupado=true;carga('Volviendo a la galaxia');
 setTimeout(()=>{$('sistema').hidden=true;$('marco').srcdoc='';cen=[estrellaActual.wx,estrellaActual.wy];zoom=60},450);
 setTimeout(()=>{$('carga').hidden=true;ocupado=false},1100);
}
