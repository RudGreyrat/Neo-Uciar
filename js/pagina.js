document.getElementById('app').srcdoc='<!doctype html>'+document.getElementById('pagina').innerHTML;

// marca visible: si se ve, el navegador ya cargó la versión nueva
document.body.insertAdjacentHTML('beforeend','<div style="position:fixed;right:6px;top:4px;z-index:9999;pointer-events:none;color:#ffd59a;font:11px system-ui;opacity:.8">v9</div>');
