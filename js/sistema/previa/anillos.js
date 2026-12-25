function mkRing(q,tilt){
  const T=q.T,ice=T<150,mid=T<300,inner=rnd(1.25,1.7);
  return {comp:ice?'Hielo de agua (muy brillante)':mid?'Hielo y polvo rocoso':'Polvo y rocas oscuras',
    inner,outer:inner+rnd(.35,.8)+1.2*Math.min(1,q.M/300),gaps:Math.min(5,q.moons.length+Math.floor(rnd(0,3))),
    base:ice?[[235,240,248],[190,205,225]]:mid?[[215,195,165],[150,125,100]]:[[110,90,75],[60,48,40]],
    alb:ice?.6:mid?.35:.1,tilt,seed:(Math.random()*1e9)|0};
}
function ringStrip(r,W=256){
  const n=mkNoise(r.seed),d=new Uint8ClampedArray(W*8),gp=[],ss=x=>Math.max(0,Math.min(1,x));
  for(let k=0;k<r.gaps;k++)gp.push([(k+.3+.4*n(k*3.7,9.1,4.4,1))/r.gaps,.012+.03*n(k*5.3,2.2,7.7,1)]);
  for(let i=0;i<W;i++){
    const t=i/(W-1);let a=(.35+.65*n(t*30,.5,.5,4))*ss(t/.04)*ss((1-t)/.04);
    for(const g of gp)a*=ss(Math.abs(t-g[0])/g[1]);
    const c=lp(r.base[0],r.base[1],n(t*12,3.3,3.3,3));
    for(let y=0;y<2;y++){const o=(y*W+i)*4;d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=ss(a*1.2)*255;}
  }
  return d;
}
function ringHTML(q,prof){
  const r=prof.ring;if(!r)return '';const km=x=>fmt(q.R*6371*x)+' km';
  return '<div class="sec">Anillos</div>'+ROW('Composición',r.comp)+ROW('Radio interior',km(r.inner))+ROW('Radio exterior',km(r.outer))+
    ROW('Ancho',km(r.outer-r.inner))+ROW('Divisiones',r.gaps?r.gaps+' (resonancia con lunas)':'Ninguna')+ROW('Albedo',fmt(r.alb,2))+ROW('Inclinación',fmt(r.tilt)+'°');
}
