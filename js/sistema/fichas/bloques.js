// piezas visuales de una ficha
const chipClase=t=>'<div style="display:inline-block;padding:3px 10px;border:1px solid #ffd59a;border-radius:12px;color:#ffd59a;margin-bottom:8px">'+t+'</div>';
const chipsEventos=l=>l.map(e=>'<div style="margin:5px 0;padding:6px 10px;border-radius:9px;background:#3a2a12;color:#ffd59a"><b>'+e.nombre+'</b> · '+e.frec+'<div style="font-size:11px;color:#e8d7b8">'+e.evento+'</div></div>').join('');
// filas [nombre, valor]; lo que no aplica (null) no se muestra
const grupo=(titulo,filas)=>{const f=filas.filter(x=>x[1]!=null);return f.length?'<div class="sec">'+titulo+'</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--celda,130px),1fr));gap:6px">'+f.map(x=>'<div style="background:#161a3a;border-radius:9px;padding:6px 9px"><div style="font-size:11px;color:#9c9ec4">'+x[0]+'</div><div style="font-weight:600">'+x[1]+'</div></div>').join('')+'</div>':''};
const nivel=v=>v?num(Math.round(v))+(v>66?' (alta)':v>33?' (media)':' (baja)'):null;
const con=(v,u)=>v==null?null:num(v)+' '+u;
