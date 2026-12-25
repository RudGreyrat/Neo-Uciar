function buildProf(q){
  const w1=w=>{let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<w.length;i++){if((r-=w[i])<=0)return i;}return 0;};
  const rock=PT[q.t].rock;let tier=0;
  if(q.t==='Terrestre habitable')tier=w1([0,0,.2,.45,.35]);
  else if(q.t==='Oceánico')tier=w1([0,.15,.35,.35,.15]);
  else if(q.t==='Rocoso templado')tier=w1([.45,.3,.2,.05,0]);
  else if(rock&&q.T>230&&q.T<340&&q.W>5)tier=w1([.9,.1,0,0,0]);
  if(q.T<240)tier=Math.min(tier,1);else if(q.T<255||q.T>330)tier=Math.min(tier,2);
  if(!(q.O>=5)&&tier>=3)tier=2;
  const tilt=rnd(0,40);
  const pf={tier,tilt,ring:q.rings?mkRing(q,tilt):null,rel:rnd(.5,1.5),sal:rnd(1,5),mut:null,
    mag:rock?(Math.random()<.65?'Sí (protege la atmósfera)':'Débil o ausente'):'Intenso',
    tect:q.t==='Lava'?'Volcánica extrema':rock?pick(['Placas activas','Placas activas','Volcanismo local','Inactiva']):'—'};
  if(q.a!==undefined&&rock&&Math.random()<.3){
    const lava=q.t==='Lava',pool=MUTS.filter(m=>lava?['gem','rad','mag','met','imp','grav'].includes(m.id):(m.id!=='fun'||(q.W>5&&q.T>240)));
    pf.mut=pick(pool);applyMut(q,pf);
  }
  const ok=SUBS.filter(x=>x.ok(q,pf.tier));
  pf.sub=rock?pick(ok.length?ok:[SUBS[10]]):pick(GSUBS);
  pf.intel=pf.tier===4&&Math.random()<.08;
  pf.sp=[0,rnd(1e2,1e4),rnd(1e4,2e5),rnd(1e6,1e7),rnd(5e6,5e7)][pf.tier];
  return pf;
}
