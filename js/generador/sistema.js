function genSystem(){
  let A=genStar();
  const pb=A.isD||A.isN?.3:A.M<.45?.27:A.M<2.1?.45:.8;
  if(Math.random()<pb){   // sistema de dos estrellas: más probable cuanto más masiva
    let B=genStar();if(B.M>A.M)[A,B]=[B,A];
    const cfg=Math.random()<.5?'P':'S',sep=cfg==='P'?rnd(.1,1.2):lrnd(30,300),Mt=A.M+B.M;
    if(cfg==='S')A.planets=genPlanets(A.nP,A.hz,A.isN,A.L,A.M,undefined,B.L/(sep*sep)).filter(q=>q.a<sep/3);   // estables: a < sep/3
    else{const hz=Math.sqrt(A.L+B.L);A.hz=hz;A.planets=genPlanets(A.nP,hz,A.isN||B.isN,A.L+B.L,Mt,Math.max(hz*rnd(.15,.5),sep*rnd(2.6,3.4)),0);}   // circumbinarios: a > 3·sep
    const rem=B.isD||B.isN,edad=rem?A.age:Math.min(A.age,B.life*.95);   // nacieron juntas
    for(const x of [A,B]){x.age=edad;x.remaining=Math.max(x.life-edad,0);x.met=A.met;}
    B.name=A.name+' B';B.dist=A.dist;B.planets=[];
    A.binary={cfg,sep,ecc:rnd(0,.5),B,period:Math.sqrt(sep*sep*sep/Mt)};
  }
  if(A.act[0]==='A')for(const q of A.planets)if(q.hab==='Habitable para humanos')q.hab='Posible vida (expuesto a llamaradas)';
  A.bg=genBackground();A.belts=genBelts(A);saltarAzar();
  return A;
}
