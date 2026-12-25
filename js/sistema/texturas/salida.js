function genTexture(...a){const g=genTexGen(...a);let r;do{r=g.next();}while(!r.done);return r.value;}
function genTexAsync(a,done){   // reparte el trabajo en trozos de ~8 ms para no congelar la pantalla
  const g=genTexGen(...a),step=()=>{const t0=performance.now();let r;do{r=g.next();}while(!r.done&&performance.now()-t0<8);if(r.done)done(r.value);else setTimeout(step,0);};
  step();
}
