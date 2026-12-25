const fichas=new Map();
function ficha(sem,tp){
 let f=fichas.get(sem+':'+tp);
 if(!f){const s=datosSistema(sem,tp,azar),b=s.binary&&s.binary.B;f={nombre:s.name,col:s.colors.corona,tam:s.params.size,colB:b&&b.colors.corona,tamB:b&&b.params.size};fichas.set(sem+':'+tp,f)}
 return f;
}
