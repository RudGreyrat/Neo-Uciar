function crearInfo(){
const ficha=document.createElement('button'),css=document.createElement('style'),hoja=document.getElementById('panel');
css.textContent='#panel.ver{display:block!important;position:fixed;left:0;right:0;top:auto;bottom:0;width:auto;height:auto;max-height:52vh;overflow:auto;z-index:99;background:#0b0d1cf2;padding:8px 14px 64px;box-sizing:border-box;font-family:system-ui}';document.head.append(css);
ficha.textContent='Info';ficha.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:100;padding:10px 18px;border-radius:20px;border:1px solid #567;background:#10132aee;color:#eceaff';document.body.append(ficha);
ficha.onclick=()=>{const v=hoja.classList.toggle('ver');ficha.textContent=v?'Cerrar info':'Info'};
return{ficha,hoja}}
