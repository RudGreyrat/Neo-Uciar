function buildBackground(bg){   // galaxias y nebulosas: parches pequeños del fondo estelar
  const tk=++bgToken;disposeGroup(galGroup);disposeGroup(nebGroup);
  let a=bg.seed|0;const rs=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};
  const place=()=>{const u=rs()*2-1,t=rs()*Math.PI*2,sq=Math.sqrt(1-u*u);return [sq*Math.cos(t)*470,u*470,sq*Math.sin(t)*470];};
  for(let k=0;k<bg.gal;k++){
    const pos=place(),sz=45+rs()*70;
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:galaxyTex(bg.seed+k*17),transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthTest:true,depthWrite:false,rotation:rs()*6.28}));
    sp.position.set(...pos);sp.scale.set(sz,sz*.6,1);sp.renderOrder=-80;galGroup.add(sp);
  }
  const jobs=bg.clouds.map((id,k)=>({id,k,pos:place(),sz:45+rs()*70,rot:rs()*6.28,asp:.7+rs()*.3}));
  const next=()=>{
    const j=jobs.shift();if(!j||tk!==bgToken)return;
    genNebSprite(j.id,bg.seed+j.k*131,tex=>{
      if(tk!==bgToken){tex.dispose();return;}
      const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthTest:true,depthWrite:false,rotation:j.rot}));
      sp.position.set(...j.pos);sp.scale.set(j.sz,j.sz*j.asp,1);sp.renderOrder=-95;nebGroup.add(sp);next();
    });
  };
  next();
}
