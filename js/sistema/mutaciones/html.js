function subHTML(pf){
  const m=pf.mut;
  return '<div class="sec">Subcategoría dominante</div>'+ROW('Tipo',pf.sub.name)+'<div style="padding:2px 0 4px;color:#94a3b8">'+pf.sub.desc+'</div>'+
    (m?'<div class="sec">Mutación ✦</div>'+ROW('Tipo',m.name)+'<div style="padding:2px 0 4px;color:#fbbf24">'+m.desc+'</div>':'');
}
