$('mas').onclick=()=>acercar(1.8);$('menos').onclick=()=>acercar(1/1.8);$('todo').onclick=()=>{zoom=1;cen=[0,0]};
$('centrar').onclick=()=>{const w=$('marco').contentWindow;if(w.setFocus)w.setFocus(null)};
