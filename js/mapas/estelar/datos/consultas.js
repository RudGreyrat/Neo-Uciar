const visitadas=new Set();
const datosEstelar=s=>s.d||(s.d=datosSistema(s.sem,s.tp,azar));
const regionDe=(wx,wy)=>{const r=azar(semilla^Math.imul(Math.floor(wx*10),92821)^Math.imul(Math.floor(wy*10),68917)),si=['au','ka','wa','or','en','li','tu','sha','ne','vo'],p=()=>si[r()*10|0];const n=p()+p()+p();return{nombre:n[0].toUpperCase()+n.slice(1)+' '+['Franja','Cúmulo','Expansión','Deriva','Sector'][r()*5|0],tono:r()*360|0}};
