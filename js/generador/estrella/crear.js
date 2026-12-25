function genStar(){
  const ty=window.TIPO===undefined?pickW(TYPES):TYPES[window.TIPO];window.TIPO=undefined; // según lo común que es cada tipo
  const T=Math.round(rnd(ty.T[0],ty.T[1]));
  const f=(T-ty.T[0])/(ty.T[1]-ty.T[0]);
  const jit=()=>rnd(.92,1.08);
  let M,R;
  if(ty.rem){M=rnd(ty.M[0],ty.M[1]);R=rnd(ty.R[0],ty.R[1]);}
  else if(ty.giant){M=rnd(ty.M[0],ty.M[1]);R=lrnd(ty.R[0],ty.R[1]);}
  else{M=(ty.M[0]+f*(ty.M[1]-ty.M[0]))*jit();R=(ty.R[0]+f*(ty.R[1]-ty.R[0]))*jit();}
  const life=10000*Math.pow(M,-2.5); // Ma
  let age;
  if(ty.rem)age=rnd(ty.A[0],ty.A[1]);else if(ty.giant)age=life*rnd(.9,1.0);
  else age=Math.min(rnd(ty.A[0],ty.A[1]),life*.95);
  let Tc;
  if(ty.c==='D')Tc=rnd(5e6,3e7);else if(ty.c==='N')Tc=lrnd(1e9,1e11);else if(ty.giant===1)Tc=1e8*rnd(.9,1.6);
  else if(ty.giant===2)Tc=4e7*Math.pow(M/20,.3)*rnd(.9,1.2);
  else Tc=1.57e7*Math.pow(M,.4);
  const L=R*R*Math.pow(T/5772,4);
  const sub=ty.giant?Math.floor(rnd(0,9)):Math.min(9,Math.floor((1-f)*10));
  const code=ty.c+sub;
  const spec=ty.c==='D'?'DA'+fmt(50400/T,1):ty.c==='N'?'Púlsar (NS)':ty.c+sub+(ty.lc==='V'?'V':ty.lc);
  const dist=lrnd(4,3000);
  const hz=Math.sqrt(L);
  const nP=ty.c==='N'?Math.floor(rnd(0,4)):ty.c==='D'?Math.floor(rnd(0,6)):(ty.c==='O'||ty.c==='B')?Math.floor(rnd(0,4)):Math.floor(rnd(0,10));
  const met=rnd(-.5,.4);   // [Fe/H]: con pocos metales se forman menos planetas
  const act=ty.c==='N'?'Radiación de púlsar':ty.c==='D'?'Nula':ty.c==='M'?(Math.random()<.6?'Alta (llamaradas frecuentes)':'Moderada'):ty.c==='K'||ty.c==='G'?(Math.random()<.2?'Moderada':'Baja'):'Baja';
  const planets=genPlanets(met<-.25?Math.floor(nP*.6):nP,hz,ty.c==='N',L,M);
  const destiny=ty.c==='D'?'Enana negra (en más de 10¹⁵ años)':ty.c==='N'?'Se enfría lentamente como púlsar':M<.5?'Enana blanca (tras billones de años)':M<8?'Nebulosa planetaria → enana blanca':M<20?'Supernova II → estrella de neutrones':'Supernova → agujero negro';
  const base=tempColor(T);
  const colors={core:hex(mix(base,[255,255,255],.55)),surface:hex(base.map(v=>v*.5)),corona:ty.c==='N'?hex(mix(base,[140,100,255],.5)):hex(base)};
  const sizeVis=0.5+0.7*Math.max(0,Math.min(1,(Math.log(R)-Math.log(.008))/(Math.log(200)-Math.log(.008))));
  return {
    name:genName(),desig:pick(['HD','HIP','KIC','TYC','GJ'])+' '+Math.floor(rnd(1000,999999)),
    spec,code,isN:ty.c==='N',isD:ty.c==='D',cls:`${ty.n} (${ty.cat?ty.cat:ty.lc==='V'?'secuencia principal':ty.lc==='III'?'rama gigante':'supergigante'})`,
    met,act,T,Tc,M,R,L,age,remaining:Math.max(life-age,0),life,dist,hz,nP,planets,destiny,
    rotDays:ty.c==='N'?lrnd(.002,5)/86400:ty.c==='D'?lrnd(.01,3):lrnd(.5,40),
    params:{plasma:rnd(...CFG.plasma),noise:rnd(...CFG.noise),disp:rnd(...CFG.disp),fresnel:rnd(...CFG.fresnel),corona:CFG.corona,rot:rnd(...CFG.rot),size:sizeVis},
    colors
  };
}
