function planetView(q,src){
  src.seed=src.seed||((Math.random()*1e9)|0);src.prof=src.prof||buildProf(q);curSrc=src;
  const pl=q.a!==undefined,tex=src._hd||(src._hd=genTexture(q,src.seed,src.prof.tier,pl?256:128,pl?128:64,src.prof)),b='padding:4px 12px;border-radius:999px;font-size:11px;background:#1e293b;border:1px solid #334155;color:#e2e8f0';
  return {pre:'<canvas id="mCanvas" width="300" height="220" style="display:block;margin:0 auto 6px;max-width:100%"></canvas><div style="display:flex;gap:8px;justify-content:center;margin-bottom:6px"><button data-view style="'+b+'">Globo / mapa</button><button data-regen style="'+b+'">Regenerar terreno</button></div>',
    post:subHTML(src.prof)+ringHTML(q,src.prof)+bioHTML(q,tex.st,src.prof,!PT[q.t].rock),start:()=>startPreview(tex,q,src.prof.ring)};
}
const moonQ=m=>({...aspectoLuna(m),luna:m});
const aspectoLuna=m=>m.viva?({t:'Rocoso templado',T:m.T,P:1,O:15,W:40,g:m.g/9.81,R:m.R/6371,rings:false,moons:[]}):({t:m.t==='Helada'?'Helado':m.t==='Volcánica'?'Lava':'Rocoso estéril',T:m.T,P:m.atm[0]==='D'?1.5:0,O:0,W:m.t==='Helada'?50:0,g:m.g/9.81,R:m.R/6371,rings:false,moons:[]});
