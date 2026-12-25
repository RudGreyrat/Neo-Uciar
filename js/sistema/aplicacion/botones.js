function initUI(){
  lucide.createIcons();
  const panel=document.getElementById('panel'),chev=document.getElementById('chev');let open=false;
  const toggle=()=>{open=!open;panel.style.transform=open?'translateY(0)':'';chev.style.transform=open?'rotate(180deg)':'';};
  document.getElementById('panelHeader').addEventListener('click',toggle);
  document.getElementById('btnTogglePanel').addEventListener('click',toggle);
  document.getElementById('btnGen').addEventListener('click',generate);
  document.getElementById('btnHZ').addEventListener('click',()=>{hzOn=!hzOn;setHZ();});
  document.getElementById('btnFX').addEventListener('click',()=>{const m=document.getElementById('fxMenu');m.style.display=m.style.display==='none'?'flex':'none';});
  document.querySelectorAll('[data-fx]').forEach(b=>b.addEventListener('click',()=>{fx[b.dataset.fx]=!fx[b.dataset.fx];setFx();}));
  const cv=renderer.domElement;let down=null;
  cv.addEventListener('pointerdown',e=>{if(e.isPrimary)down={x:e.clientX,y:e.clientY,t:Date.now()};});
  cv.addEventListener('pointerup',e=>{if(down&&e.isPrimary&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<8&&Date.now()-down.t<600)pickAt(e.clientX,e.clientY);down=null;});
  const modal=document.getElementById('modal');
  document.getElementById('mClose').addEventListener('click',()=>{modal.style.display='none';stopPreview();});
  modal.addEventListener('click',e=>{if(e.target===modal){modal.style.display='none';stopPreview();}});
  const rowClick=e=>{const sb=e.target.closest('[data-star]');if(sb){setFocus({kind:'star',k:+sb.dataset.star});openStar(+sb.dataset.star);return;}
    const bb=e.target.closest('[data-belt]');if(bb){openBelt(current.belts[+bb.dataset.belt]);return;}
    const r=e.target.closest('[data-pi]');if(!r)return;
    const pi=+r.dataset.pi;if(r.dataset.mj!==undefined){setFocus({kind:'moon',i:pi,j:+r.dataset.mj});openMoon(pi,+r.dataset.mj);}else{setFocus({kind:'planet',i:pi});openPlanet(pi);}};
  document.getElementById('data').addEventListener('click',rowClick);
  document.getElementById('mBody').addEventListener('click',rowClick);
  document.getElementById('mBody').addEventListener('click',e=>{
    if(e.target.closest('[data-view]'))prevMode=prevMode==='globe'?'map':'globe';
    else if(e.target.closest('[data-regen]')&&curSrc&&curReopen){curSrc.seed=(Math.random()*1e9)|0;retex(curSrc);curReopen();}
  });
  document.getElementById('btnPlayPause').addEventListener('click',()=>{
    isAnimating=!isAnimating;
    document.getElementById('playWrap').innerHTML=`<i data-lucide="${isAnimating?'pause':'play'}" class="w-3.5 h-3.5"></i>`;
    lucide.createIcons();
  });
  document.getElementById('btnResetCam').addEventListener('click',()=>setFocus(fcs));
  document.getElementById('btnBack').addEventListener('click',()=>setFocus(fcs&&fcs.kind==='moon'?{kind:'planet',i:fcs.i}:null));
  document.getElementById('btnData').addEventListener('click',()=>{
    if(!fcs)return;
    if(fcs.kind==='star')openStar(fcs.k||0);else if(fcs.kind==='planet')openPlanet(fcs.i);else openMoon(fcs.i,fcs.j);
  });
  document.getElementById('btnExport').addEventListener('click',()=>{
    renderer.render(scene,camera);
    const a=document.createElement('a');a.href=renderer.domElement.toDataURL('image/png');
    a.download=(current?current.name.replace(/\s+/g,'-'):'estrella')+'.png';a.click();
  });
}
