const lerpR=(r,b)=>r[0]+(r[1]-r[0])*Math.min(1,Math.max(0,rnd(0,1)*.7+b*.3));

function genMoon(Teq,Mp,j){
  const R=lrnd(150,2800),rho=rnd(1.4,3.4)*1000,Rm=R*1e3,Mk=rho*4/3*Math.PI*Rm**3;
  const dist=150000+j*rnd(150000,400000);
  const per=2*Math.PI*Math.sqrt(Math.pow(dist*1e3,3)/(6.674e-11*Mp*5.972e24))/86400;
  const day=Math.random()<.1?rnd(8,90):null;   // horas; null = acoplada por marea
  return {day,t:Teq<170?'Helada':Math.random()<.2?'Volcánica':'Rocosa',R,Mk,rho:rho/1000,g:6.674e-11*Mk/(Rm*Rm),dist,per,T:Teq,
    atm:(R>2000&&Math.random()<.35)?'Densa (N₂ / CH₄)':'Sin atmósfera'};
}
