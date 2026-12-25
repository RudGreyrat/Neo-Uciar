function irA(v){semilla=Math.min(999999999,Math.max(0,Math.floor(+v||0)));zoom=1;cen=[0,0];rot=0;incl=.95;generar()}
$('nueva').onclick=()=>irA(Math.random()*1e9);
$('ir').onclick=()=>irA($('semilla').value);
$('semilla').onkeydown=e=>{if(e.key==='Enter')irA(e.target.value)};
