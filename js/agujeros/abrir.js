function abrirAgujero(s){
 const a=s.agujero;estrellaActual=s;$('agujero').hidden=false;iniciarBH(a);
 $('datosBH').textContent=nombreBH(a)+': '+(a.masa?Math.round(a.masa).toLocaleString('es')+' masas solares, radio '+Math.round(a.masa*2.95).toLocaleString('es')+' km. ':'')+(a.fen?FEN[a.fen].d:'');
}
