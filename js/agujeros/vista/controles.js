$('volverBH').onclick=salirAgujero;
$('lista').onchange=e=>{const a=hoyos[e.target.value];if(e.target.value!==''&&a){cen=[a.wx,a.wy];zoom=16;movido=performance.now()}e.target.value=''};
