window.palanca=(doc,caja)=>{const o={x:0,y:0,gas:false},est=(caja?'position:absolute;':'position:fixed;')+'z-index:4;border-radius:50%;border:1px solid #89a;background:#10132a99;touch-action:none;user-select:none;-webkit-user-select:none;display:none;';
 const base=doc.createElement('div'),bola=doc.createElement('div'),gas=doc.createElement('div');
 base.style.cssText=est+'left:14px;bottom:calc(60px + env(safe-area-inset-bottom,0px));width:110px;height:110px';
 bola.style.cssText='position:absolute;left:33px;top:33px;width:44px;height:44px;border-radius:50%;background:#ffd59a';
 gas.style.cssText=est+'right:14px;bottom:calc(66px + env(safe-area-inset-bottom,0px));width:74px;height:74px;color:#ffd59a;font:600 13px system-ui;text-align:center;line-height:74px';gas.textContent='Acelerar';
 base.append(bola);(caja||doc.body).append(base,gas);
 const mueve=e=>{const r=base.getBoundingClientRect();let x=(e.clientX-r.left-55)/44,y=(e.clientY-r.top-55)/44;const m=Math.max(1,Math.hypot(x,y));o.x=x/m;o.y=y/m;bola.style.transform=`translate(${o.x*33}px,${o.y*33}px)`};
 const suelta=()=>{o.x=o.y=0;bola.style.transform=''};
 base.onpointerdown=e=>{base.setPointerCapture(e.pointerId);mueve(e)};base.onpointermove=e=>{if(base.hasPointerCapture(e.pointerId))mueve(e)};base.onpointerup=base.onpointercancel=suelta;
 gas.onpointerdown=e=>{gas.setPointerCapture(e.pointerId);o.gas=true};gas.onpointerup=gas.onpointercancel=()=>o.gas=false;
 // teclado: flechas o WASD giran, espacio acelera, P entra o sale de la nave, Enter entra al sistema
 const teclas=new Set(),win=doc.defaultView;let activa=false;
 const DIR={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]};
 const aplica=()=>{let x=0,y=0;teclas.forEach(k=>{if(DIR[k]){x+=DIR[k][0];y+=DIR[k][1]}});const m=Math.max(1,Math.hypot(x,y));o.x=x/m;o.y=y/m;bola.style.transform=`translate(${o.x*33}px,${o.y*33}px)`;o.gas=teclas.has('Space')};
 const escribe=e=>e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
 win.addEventListener('keydown',e=>{if(escribe(e))return;
  if(e.code==='KeyP'){if(!e.repeat&&o.alternar)o.alternar();return}
  if(!activa)return;
  if(e.code==='Enter'&&o.entrar){e.preventDefault();if(!e.repeat)o.entrar();return}
  if(DIR[e.code]||e.code==='Space'){e.preventDefault();teclas.add(e.code);aplica()}});
 win.addEventListener('keyup',e=>{if(!teclas.delete(e.code))return;e.preventDefault();aplica()});
 win.addEventListener('blur',()=>{if(teclas.size){teclas.clear();aplica()}});
 o.ver=on=>{activa=on;base.style.display=gas.style.display=on?'block':'none';if(!on){teclas.clear();suelta();o.gas=false}};return o};
