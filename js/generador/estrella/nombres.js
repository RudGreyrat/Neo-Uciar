function genName(){
  const s=['ka','lo','ve','ri','an','tor','mir','sa','el','dra','zen','or','ia','thu','bel','nax','ry','cal','ush','pe','ga','vor'];
  let n=''; const k=Math.random()<.5?2:3;
  for(let i=0;i<k;i++)n+=pick(s);
  n=n[0].toUpperCase()+n.slice(1);
  if(Math.random()<.35)n+=' '+pick(['Alfa','Beta','Gamma','Delta','Major','Minor','Prime']);
  return n;
}
