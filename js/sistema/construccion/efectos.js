function setFx(){
  document.querySelectorAll('[data-fx]').forEach(b=>{const on=fx[b.dataset.fx];b.textContent=b.dataset.label+(on?'  ✓':'  ✕');b.style.opacity=on?'1':'.55';});
  belts.forEach(b=>b.grp.visible=fx.belts);
  nebGroup.visible=!!(current&&current.bg)&&fx.neb;galGroup.visible=fx.gal;bgStars.visible=fx.stars;
  [group,group2].forEach(g=>{if(g.userData.glare)g.userData.glare.visible=fx.glare;});
  planetData.forEach(p=>{if(p.atm)p.atm.visible=fx.atm;p.moons.forEach(m=>{if(m.atm)m.atm.visible=fx.atm;});});
}
