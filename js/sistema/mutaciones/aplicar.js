function applyMut(q,pf){
  const id=pf.mut.id,rc=()=>{q.g=q.M/(q.R*q.R);q.rho=q.M/Math.pow(q.R,3)*5.51;};
  if(id==='tox'){q.gas='Cl₂ / SO₂ / H₂S (tóxica)';q.O=Math.min(q.O,3);q.P=Math.max(q.P||0,.6);q.hab='Inhabitable (atmósfera tóxica)';pf.tier=Math.min(pf.tier,1);}
  else if(id==='bio'){
    if(pf.tier>=2){q.hab='Bio-peligroso (flora y fauna hostiles)';pf.tier=Math.min(4,pf.tier+1);pf.biohaz=true;}
    else{q.O=21;q.W=Math.max(q.W,35);q.P=Math.max(q.P||0,.9);q.T=Math.min(Math.max(q.T,278),303);q.gas='N₂ / O₂';q.hab='Habitable (vida emergente por mutación)';pf.tier=3;}
  }
  else if(id==='ter'){q.gas+=' + aerosoles artificiales';q.P=Math.max(q.P||0,.4);q.O=Math.max(q.O,10);q.hab='Inestable (terraformación fallida)';pf.tier=Math.max(pf.tier,2);}
  else if(id==='rad'){q.hab='Inhabitable (radiación letal)';pf.tier=Math.min(pf.tier,1);}
  else if(id==='mag')pf.mag='Anómalo intenso (auroras permanentes)';
  else if(id==='met'){q.M*=1.8;q.W=0;rc();}
  else if(id==='fun'){q.hab='Bio-peligroso (esporas)';pf.tier=Math.max(pf.tier,2);pf.biohaz=true;}
  else if(id==='grav'){q.M*=Math.random()<.5?.4:2.5;rc();if(q.g>1.8)q.hab='Inhabitable (gravedad extrema)';}
  else if(id==='imp'){q.W*=.6;pf.tier=Math.min(pf.tier,2);}
}
