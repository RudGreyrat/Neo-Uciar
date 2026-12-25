function crearAgujeros(){
 const r=azar(semilla^0x51ab3c);hoyos=[];
 if(tipo!=='Irregular'&&r()<.75)hoyos.push({central:true,wx:0,wy:0,masa:Math.pow(10,6+r()*3.5),disco:r()<.8?1:0,sem:r()*1e9|0});
 const L=mapa.joven.length>800?mapa.joven:mapa.luz,total=3+(r()*5|0);
 for(let i=0;i<total;i++){const k=(r()*(L.length/8-700)|0)*8;hoyos.push({wx:L[k],wy:L[k+1],masa:5+r()*r()*60,disco:r()<.5?.8:0,sem:r()*1e9|0})}
}
