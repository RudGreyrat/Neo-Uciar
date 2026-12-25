function carga(texto){$('textoCarga').textContent=texto;$('carga').hidden=false}
function sistemaListo(){clearTimeout(espera);espera=setTimeout(()=>{$('carga').hidden=true;ocupado=false},Math.max(0,1100-(performance.now()-inicioCarga)))}
