function genBelts(A){
  const pl=A.planets,out=[],c=A.code[0],hz=A.hz,frost=hz*2.7;
  const base=(A.isN||A.isD)?.1:'GKFM'.includes(c)?.45:.2,lim=(A.binary&&A.binary.cfg==='S')?A.binary.sep/3:1e9;
  const mk=(a,kind)=>{
    if(a>=lim)return;
    const icy=kind==='K'||a>frost,comp=icy?'Hielo y roca (tipo KBO)':pick(['Silicatos (tipo S)','Carbonáceos (tipo C)','Metálicos (tipo M)']);
    out.push({kind:kind==='K'?'Cinturón de Kuiper':'Cinturón de asteroides',a,w:a*rnd(.12,.3),icy,comp,seed:Math.floor(rnd(1,1e9)),
      zone:a<hz*.95?'caliente':a<=hz*1.37?'habitable':'fría',mass:rnd(1e-4,1e-2)*(icy?3:1),n:Math.round(lrnd(1e5,2e6)),big:Math.round(rnd(150,900)),
      res:icy?'Hielo de agua y volátiles':comp[0]==='M'?'Hierro, níquel y platino':comp[0]==='C'?'Agua y compuestos orgánicos':'Silicatos y magnesio'});
  };
  for(let i=0;i<pl.length-1&&out.length<2;i++){const r=pl[i+1].a/pl[i].a;if(r>1.75&&Math.random()<base+.25)mk(Math.sqrt(pl[i].a*pl[i+1].a),'A');}
  if(pl.length&&Math.random()<base)mk(pl[pl.length-1].a*rnd(1.7,2.6),'K');
  return out;
}
