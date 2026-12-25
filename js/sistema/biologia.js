const BL=(t,a)=>a.length?'<div class="sec">'+t+'</div>'+a.map(x=>'<div style="padding:3px 0;color:#cbd5e1">• '+x+'</div>').join(''):'';
function bioHTML(q,st,prof,gas){
  const L0=current.code[0],tier=prof.tier,T=q.T;
  const clim=T>330?'Infernal':T>310?'Árido y muy caliente':T>285?'Cálido / tropical':T>260?'Templado':T>230?'Glacial':'Congelado';
  let h='<div class="sec">Terreno</div>';
  if(gas)return h+ROW('Tipo','Sin superficie sólida: atmósfera en bandas')+ROW('Clima',clim)+ROW('Campo magnético',prof.mag)+ROW('Recursos','Hidrógeno, helio, metano')+ROW('Vida','No detectada');
  const ks=Object.keys(st).filter(k=>st[k]>=.5).sort((a,b)=>st[b]-st[a]);
  const tn=q.t==='Lava'?'Mundo volcánico (corteza y lava)':st.ocean>70?'Mundo océano con islas':st.ocean>35?'Continentes y mares':st.ocean>8?'Continentes con mares interiores':({desert:'Mundo desértico',ice:'Mundo helado',forest:'Mundo verde continental',grass:'Mundo verde continental',tundra:'Tundra continental',rock:'Superficie rocosa y árida'})[ks[0]]||'Superficie rocosa';
  h+=ROW('Tipo de terreno',tn)+'<div style="display:flex;height:8px;border-radius:4px;overflow:hidden;margin:6px 0">'+ks.map(k=>'<div style="width:'+st[k]+'%;background:'+BC[k]+'"></div>').join('')+'</div>'+
    ks.map(k=>ROW('<span style="color:'+BC[k]+'">■</span> '+BN[k],fmt(st[k],1)+' %')).join('')+
    ROW('Relieve máximo',fmt(8/q.g*prof.rel*(prof.sub.id==='mont'?1.8:prof.sub.id==='mesa'?1.2:1),1)+' km')+ROW('Tectónica',prof.tect)+ROW('Campo magnético',prof.mag);
  const uv={O:'Extrema',B:'Muy alta',A:'Alta',F:'Alta',G:'Moderada',K:'Baja',M:'Baja (con llamaradas)',D:'Muy baja',N:'Letal (púlsar)'}[L0]||'Moderada';
  const res=['Silicatos',q.t==='Lava'?'Metales pesados y azufre':'Hierro y níquel'];
  if(q.W>20)res.push('Agua líquida / hielo');if(tier>=3)res.push('Hidrocarburos');if(T<250)res.push('Hielos volátiles');if(prof.mut&&prof.mut.res!=='—')res.push(prof.mut.res);
  h+='<div class="sec">Ambiente</div>'+ROW('Clima dominante',clim)+ROW('Inclinación axial',fmt(prof.tilt)+'° ('+(prof.tilt>25?'estaciones marcadas':prof.tilt>10?'estaciones moderadas':'estaciones suaves')+')')+
    polarRow(q,prof)+ROW('Radiación UV',(q.O>=15&&'OBAF'.includes(L0))?'Alta (filtrada por ozono)':uv)+(q.moons&&q.moons.length?ROW('Mareas',q.moons.length+(q.moons.length===1?' luna':' lunas')):'')+
    (st.ocean>4?ROW('Profundidad media del océano',fmt(prof.rel*3.2,1)+' km')+ROW('Salinidad',fmt(prof.sal,1)+' %'):'')+ROW('Recursos',res.join(', '));
  const names=['Sin vida detectada','Microbiana','Vida simple','Biosfera compleja','Biosfera exuberante'];
  h+='<div class="sec">Vida</div>'+ROW('Nivel de vida',names[tier]);
  if(!tier)return h;
  const oc=st.ocean>4&&q.W>5,fT=[],fA=[],aT=[],aA=[],air=[],sub=[];
  h+=ROW('Especies estimadas',fmt(prof.sp));
  if(tier===1){fT.push('Tapetes microbianos','Biofilms en rocas');if(oc)fA.push('Plancton microbiano (cianobacterias)');if(q.t==='Helado')sub.push('Microbios quimiosintéticos bajo el hielo');}
  else{
    if(st.forest>3)fT.push(tier>=3?'Bosques y selvas densos':'Matorrales primitivos');
    if(st.grass>3)fT.push('Pastizales y sabanas');if(st.tundra>3)fT.push('Musgos, líquenes y arbustos enanos');
    if(st.desert>3)fT.push('Suculentas y arbustos xerófilos');if(st.ice>3)fT.push('Algas de nieve y hielo');
    if(!fT.length)fT.push('Líquenes y musgos');if(tier>=4)fT.push('Árboles gigantes y plantas con flor');
    if(oc){fA.push('Fitoplancton','Algas verdes');if(tier>=3)fA.push('Praderas marinas','Bosques de kelp');if(tier>=3&&T>=275&&T<=305)fA.push('Arrecifes coralinos');}
    aT.push(tier===2?'Artrópodos pequeños':'Reptiles, mamíferos e insectos');if(tier===2)aT.push('Gusanos y moluscos terrestres');
    if(tier>=4)aT.push('Megafauna herbívora y grandes depredadores');
    aT.push(q.g>1.3?'Cuerpos robustos de patas cortas':q.g<.7?'Cuerpos altos y esbeltos':'Morfología similar a la terrestre');
    if(tier>=3&&q.P>.4)air.push('Insectos voladores',q.P>2?'Planeadores de gran tamaño (atmósfera densa)':'Aves o reptiles planeadores');
    if(oc)aA.push(tier===2?'Medusas y gusanos marinos':'Peces, moluscos y crustáceos');if(oc&&tier>=4)aA.push('Cefalópodos y cetáceos gigantes');
  }
  if(prof.mut&&prof.mut.id==='fun')fT.push('Redes fúngicas bioluminiscentes');if(prof.biohaz)aT.push('Fauna agresiva y esporas (bio-peligro)');
  h+=ROW('Cobertura vegetal',fmt(st.forest+st.grass+st.tundra,1)+' %')+ROW('Color de la vegetación','<span style="color:'+(VC[L0]||VC.G)+'">■</span> '+(VN[L0]||'Verde'))+
    BL('Flora terrestre',fT)+BL('Flora acuática',fA)+BL('Fauna terrestre',aT)+BL('Fauna aérea',air)+BL('Fauna acuática',aA)+BL('Subsuelo',sub);
  if(tier>=3)h+=ROW('Cadena trófica','Productores → herbívoros → depredadores');
  return h+ROW('Inteligencia',prof.intel?'Señales de civilización':'No detectada');
}
