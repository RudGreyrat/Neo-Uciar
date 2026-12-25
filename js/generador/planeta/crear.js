// 1) la estrella da el nº de planetas  2) se generan las distancias  3) la distancia fija la zona y el tipo  4) el tipo fija los rangos min/máx
function genPlanets(n,hz,ns,L,Ms,a0,ex){
  const out=[];let a=a0!==undefined?a0:ns?rnd(.1,.6):hz*rnd(.15,.5);
  const hzIn=hz*.95,hzOut=hz*1.37;
  for(let i=0;i<n;i++){
    const b=n>1?i/(n-1):.5;
    const zone=ns?'fría':a<hzIn?'caliente':a<=hzOut?'habitable':'fría';
    let t;
    if(ns)t=pick(['Rocoso estéril','Helado']);
    else if(zone==='caliente')t=Math.random()<.07?'Gigante gaseoso':a<hzIn*.4?pick(['Lava','Lava','Rocoso árido']):pick(['Rocoso árido','Rocoso caliente','Rocoso caliente']);
    else if(zone==='habitable')t=pick(['Terrestre habitable','Oceánico','Rocoso templado','Rocoso templado','Rocoso árido','Gigante gaseoso']);
    else t=a<hzOut*2.5?pick(['Rocoso frío','Helado','Gaseoso','Gaseoso']):pick(['Gigante gaseoso','Gigante gaseoso','Gigante helado','Helado']);
    const d=PT[t];
    const R=lerpR(d.R,b),M=d.rock?Math.pow(R,3.5)*rnd(.8,1.2):lerpR(d.M,b);
    const Teq=255*Math.pow(L/(a*a)+(ex||0),.25);
    const lv=t==='Terrestre habitable'||t==='Oceánico'||t==='Rocoso templado';
    const T=lv?(t==='Rocoso templado'?rnd(265,300):rnd(278,305)):Teq+(d.rock?lerpR(d.gh,.5):0);
    const P=d.P?lerpR(d.P,0):null,O=d.O?lerpR(d.O,0):0,W=d.W?lerpR(d.W,0):0;
    const g=M/(R*R);
    const locked=!ns&&a<hzIn*.3;
    const hab=(O>=17&&O<=30&&T>=255&&T<=315&&g>=.6&&g<=1.8&&P>=.6&&P<=2)?'Habitable para humanos':ns?'Inhabitable (radiación de púlsar)':(d.rock&&P>.1&&T>=240&&T<=330)?'Posible vida / terraformable':'Inhabitable';
    const nm=Math.floor(rnd(d.mn[0],d.mn[1]+1));
    const moons=[];for(let j=0;j<nm;j++)moons.push(genMoon(Teq,M,j));
    if(!d.rock&&zone==='habitable')for(const u of moons)if(u.R>1800&&u.t==='Rocosa'){u.viva=true;u.T=Math.max(u.T,265);u.atm='Densa (N₂ / O₂)';u.hab='Posible vida (riesgo por radiación y mareas)';}
    const ecc=Math.pow(Math.random(),2)*.25;
    out.push({ecc,a,t,zone,R,M,g,rho:M/Math.pow(R,3)*5.51,T,P,O,W,gas:d.gas,hab,moons,rings:!d.rock&&Math.random()<.4,
      year:365.25*Math.sqrt(a*a*a/Ms),day:locked?null:(d.rock?rnd(8,60):rnd(8,20))});
    a*=rnd(1.4,2.3);
  }
  return out;
}
