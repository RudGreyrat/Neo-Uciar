const el=(css,padre,tag='div')=>{const e=document.createElement(tag);e.style.cssText=css;(padre||document.body).append(e);return e};
const CAJA='position:fixed;z-index:98;background:#0f1230dd;border:1px solid #4a5488;border-radius:12px;color:#eceaff;font:12px system-ui;padding:8px 11px;';
const hud=el('display:none'),hNom=el(CAJA+'left:10px;top:10px;max-width:56vw;border-color:#ffd59a88',hud),hTel=el(CAJA+'right:10px;top:92px;max-width:48vw;line-height:1.9',hud),
 hDis=el(CAJA+'left:50%;transform:translateX(-50%);bottom:calc(64px + env(safe-area-inset-bottom,0px));white-space:nowrap',hud),
 mira=el('position:fixed;z-index:97;border:1px solid #cfd6ffaa;border-radius:6px;transform:translate(-50%,-50%);pointer-events:none;color:#eceaff;font:11px system-ui;display:none',hud),mNom=el('position:absolute;left:50%;top:100%;transform:translateX(-50%);white-space:nowrap;margin-top:3px',mira);
const GCAJA='position:fixed;z-index:98;box-sizing:border-box;background:#0c1626e8;border:1px solid #3d5a78;border-radius:10px;color:#e6f1fb;font:12px system-ui;';
document.head.insertAdjacentHTML('beforeend','<style>.gp .sec{margin:10px 0 5px;color:#6fc3e8;font-weight:700;border-bottom:1px solid #2b4360;padding-bottom:3px}.gp .sec:first-child{margin-top:0}.gp .row{display:grid;grid-template-columns:42% 1fr;gap:8px}.gp .row>:last-child{text-align:right}</style>');
const glob=el('display:none'),gNom=el(GCAJA+'left:10px;top:10px;max-width:56vw;padding:7px 12px 7px 9px;display:flex;gap:10px;align-items:center',glob),
 gPan=el(GCAJA+'right:10px;top:10px;bottom:10px;width:min(290px,38vw);padding:9px 11px;display:flex;flex-direction:column',glob),
 gTabs=el('position:fixed;z-index:98;left:10px;top:68px;bottom:8px;width:146px;display:flex;flex-direction:column;gap:3px;overflow:auto;touch-action:pan-y',glob),
 gCab=el('display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #3d5a78;padding-bottom:6px',gPan),
 gTit=el('font-weight:700;font-size:13px',gCab),gX=el('background:none;border:0;color:#e6f1fb;font:18px system-ui;padding:0 4px',gCab,'button'),
 gCont=el('flex:1;min-height:0;overflow:auto;margin:8px 0;line-height:1.4;touch-action:pan-y;--celda:96px',gPan),
 gPie=el(GCAJA+'left:166px;bottom:10px;max-width:calc(62vw - 186px);padding:6px 10px;border-color:#e8b45a;color:#ffd58a;text-align:center',glob),
 volver=el('width:100%;padding:8px;border-radius:8px;border:1px solid #e8b45a;background:#3a2c14;color:#ffd58a;font-weight:700',gPan,'button');
gCont.className='gp';gX.textContent='✕';gX.setAttribute('aria-label','Cerrar panel');gX.onclick=()=>gPan.style.display='none';
volver.textContent='Volver a órbita';
