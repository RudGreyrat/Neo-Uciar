// ---- Ventana de datos ----
const ROW=(k,v)=>'<div class="row"><span>'+k+'</span><span>'+v+'</span></div>';
function showModal(title,sub,color,html){
  stopPreview();
  document.getElementById('mTitle').innerHTML='<span style="color:'+color+'">●</span> '+title;
  document.getElementById('mSub').textContent=sub;
  document.getElementById('mBody').innerHTML=html;
  document.getElementById('modal').style.display='flex';
  document.getElementById('mBody').scrollTop=0;
}
