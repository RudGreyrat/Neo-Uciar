function crearBotonPilotar(){
btn=document.createElement('button');btn.style.cssText='position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:99;padding:10px 16px;border-radius:20px;border:1px solid #567;background:#10132add;color:#eceaff';document.body.append(btn);
btn.onclick=()=>modo(!vuelo);
}
