function ensureSrc(qq,src){src.seed=src.seed||((Math.random()*1e9)|0);src.prof=src.prof||buildProf(qq);}
function texFrom(t){   // sin costura (repetir en horizontal) y filtrado anisótropo
  const c=document.createElement('canvas');c.width=t.W;c.height=t.H;c.getContext('2d').putImageData(new ImageData(t.data,t.W,t.H),0,0);
  const x=new THREE.CanvasTexture(c);x.wrapS=THREE.RepeatWrapping;x.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return x;
}
function bodyTex(qq,src){const pl=qq.a!==undefined;return texFrom(genTexture(qq,src.seed,src.prof.tier,pl?128:64,pl?64:32,src.prof));}   // versión rápida
let hdQ=[],hdBusy=false,hdGen=0;
function queueHD(qq,src,mat){hdQ.push({qq,src,mat,g:hdGen});if(!hdBusy){hdBusy=true;setTimeout(runHD,40);}}
function runHD(){   // mejora cada textura a alta resolución, una por una
  const it=hdQ.shift();
  if(!it){hdBusy=false;return;}
  if(it.g!==hdGen){setTimeout(runHD,0);return;}
  const pl=it.qq.a!==undefined,W=pl?512:256,sd=it.src.seed;
  const apply=t=>{
    if(it.g===hdGen&&it.src.seed===sd){it.src._hd=t;const m=it.mat,nt=texFrom(t);if(m.map)m.map.dispose();m.map=nt;if(m.emissiveMap)m.emissiveMap=nt;m.needsUpdate=true;}
    setTimeout(runHD,30);
  };
  if(it.src._hd&&it.src._hd.W>=W)apply(it.src._hd);
  else genTexAsync([it.qq,sd,it.src.prof.tier,W,W/2,it.src.prof],apply);
}
