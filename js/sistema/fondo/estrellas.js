function mkBgStars(){   // estrellas de colores que titilan
  const n=3500,pos=new Float32Array(n*3),col=new Float32Array(n*3),sz=new Float32Array(n),ph=new Float32Array(n);
  const pal=[[170,200,255],[255,250,240],[255,235,170],[255,190,140]],wt=[.15,.5,.2,.15];
  for(let i=0;i<n;i++){
    const u=rnd(-1,1),t=rnd(0,Math.PI*2),sq=Math.sqrt(1-u*u);pos.set([sq*Math.cos(t)*480,u*480,sq*Math.sin(t)*480],i*3);
    let r=Math.random(),k=0;while(k<3&&(r-=wt[k])>0)k++;
    const c=pal[k],b=rnd(.6,1);col.set([c[0]/255*b,c[1]/255*b,c[2]/255*b],i*3);
    sz[i]=Math.random()<.03?rnd(3,4.5):rnd(1.1,2);ph[i]=Math.random();
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('aColor',new THREE.BufferAttribute(col,3));
  g.setAttribute('aSize',new THREE.BufferAttribute(sz,1));g.setAttribute('aPh',new THREE.BufferAttribute(ph,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthTest:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uT:{value:0},uPR:{value:renderer.getPixelRatio()}},
    vertexShader:'attribute vec3 aColor;attribute float aSize;attribute float aPh;uniform float uT;uniform float uPR;varying vec3 vC;void main(){vC=aColor*(0.75+0.25*sin(uT*1.7+aPh*40.0));gl_PointSize=aSize*uPR;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:'varying vec3 vC;void main(){float d=length(gl_PointCoord-0.5);if(d>0.5)discard;float a=smoothstep(0.5,0.1,d);gl_FragColor=vec4(vC*a,a);}'});
  const p=new THREE.Points(g,m);p.renderOrder=-90;p.frustumCulled=false;return p;
}
