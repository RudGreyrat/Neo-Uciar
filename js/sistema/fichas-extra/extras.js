function extrasHTML(s){
  let h='';
  if(s.belts&&s.belts.length)h+='<div class="sec">Cinturones</div>'+s.belts.map((b,i)=>'<div class="row" style="cursor:pointer" data-belt="'+i+'"><span>'+b.kind+'</span><span>'+fmt(b.a,2)+' UA · '+b.zone+'</span></div>').join('');
  const bg=s.bg;
  if(bg)h+='<div class="sec">Fondo espacial</div>'+ROW('Nebulosas visibles',[...new Set(bg.clouds)].map(id=>NEB[id].name).join(', '))+ROW('Galaxias lejanas',bg.gal);
  return h;
}
