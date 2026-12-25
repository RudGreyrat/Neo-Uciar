const el=(css,padre,tag='div')=>{const e=document.createElement(tag);e.style.cssText=css;(padre||document.body).append(e);return e};
const CAJA='position:fixed;z-index:98;background:#0f1230dd;border:1px solid #4a5488;border-radius:12px;color:#eceaff;font:12px system-ui;padding:8px 11px;';
const hud=el('display:none'),hNom=el(CAJA+'left:10px;top:10px;max-width:56vw;border-color:#ffd59a88',hud),hTel=el(CAJA+'right:10px;top:92px;max-width:48vw;line-height:1.9',hud),
 hDis=el(CAJA+'left:50%;transform:translateX(-50%);bottom:calc(64px + env(safe-area-inset-bottom,0px));white-space:nowrap',hud),
 mira=el('position:fixed;z-index:97;border:1px solid #cfd6ffaa;border-radius:6px;transform:translate(-50%,-50%);pointer-events:none;color:#eceaff;font:11px system-ui;display:none',hud),mNom=el('position:absolute;left:50%;top:100%;transform:translateX(-50%);white-space:nowrap;margin-top:3px',mira);
const glob=el('display:none'),gNom=el(CAJA+'left:10px;top:10px;border-color:#ffd59a88',glob),
 gPan=el(CAJA+'right:10px;top:10px;bottom:10px;width:min(280px,34vw);display:flex;flex-direction:column;box-shadow:3px -3px 0 -1px #ffd59a66',glob),
 gTabs=el(CAJA+'left:10px;top:76px;width:176px;display:grid;grid-template-columns:1fr 1fr;gap:5px;box-shadow:-3px -3px 0 -1px #ffd59a66',glob),
 gTit=el('color:#ffd59a;font-weight:700;letter-spacing:1px',gPan),gCont=el('flex:1;min-height:0;overflow:auto;margin:8px 0;line-height:1.4;touch-action:pan-y;--celda:96px',gPan),
 gPie=el(CAJA+'left:50%;transform:translateX(-50%);bottom:10px;max-width:34vw;text-align:center',glob),
 volver=el('width:100%;padding:9px;border-radius:18px;border:1px solid #ffd59a;background:#10132a;color:#ffd59a',gPan,'button');
volver.textContent='Volver a órbita';
