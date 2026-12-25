const FEN=[null,
 {n:'Cuásar',c:'#bfe0ff',d:'Núcleo activo: un agujero negro supermasivo que devora gas y lanza dos chorros.'},
 {n:'Púlsar',c:'#9fd0ff',d:'Estrella de neutrones que gira y barre el espacio con dos haces.'},
 {n:'Resto de supernova',c:'#ff7a55',d:'Gas en expansión que dejó la explosión de una estrella.'},
 {n:'Nebulosa planetaria',c:'#4fe0c0',d:'Capas expulsadas por una estrella moribunda, con una enana blanca en el centro.'}];
function crearFenomenos(){
 const r=azar(semilla^0x7e11a5),centro=hoyos.find(a=>a.central);
 if(centro&&r()<.03){centro.fen=1;centro.disco=1}
 const L=mapa.joven.length>800?mapa.joven:mapa.luz;
 for(const[fen,min,extra]of[[2,1,3],[3,...({'Elíptica':[0,2],'Anillo':[3,4],'Irregular':[3,5]}[tipo]||[2,4])],[4,1,3]])for(let i=0,n=min+(r()*extra|0);i<n;i++){const k=(r()*(L.length/8-700)|0)*8;hoyos.push({fen,wx:L[k],wy:L[k+1],masa:0,disco:0,sem:r()*1e9|0})}
 $('lista').innerHTML='<option value="">Elige uno para ir</option>'+hoyos.map((a,i)=>'<option value="'+i+'">'+nombreBH(a)+'</option>').join('');
}
