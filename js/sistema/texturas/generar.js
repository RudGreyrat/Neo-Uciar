function* genTexGen(q,seed,tier,W=256,H=128,pf){
  const data=new Uint8ClampedArray(W*H*4),n1=mkNoise(seed|0),n2=mkNoise((seed^0x9e3779b1)|0);
  const gas=!PT[q.t].rock,L0=current.code[0],S=pf&&pf.sub?pf.sub.id:'',MU=pf&&pf.mut?pf.mut.id:'';
  const tAt=makeTAt(q,pf),vc=hx(VC[L0]||VC.G);
  let FO=lp(vc,[0,0,0],.2),GR=lp(vc,[255,255,255],.2),TU=[170,175,125],OC0=[40,165,230],OC1=[8,45,135];
  if(MU==='tox'){OC0=[150,195,50];OC1=[70,110,20];FO=[150,140,35];GR=[195,175,60];}
  else if(MU==='rad'){OC0=[70,225,130];OC1=[10,110,70];}
  else if(MU==='fun'){FO=[130,60,210];GR=[50,210,190];OC0=[40,150,175];}
  else if(MU==='bio'){FO=[20,190,80];GR=[130,255,70];}
  else if(MU==='mag'){OC0=[90,115,235];OC1=[30,30,125];}
  const ap=gas?null:apariencia(q);if(ap&&ap.acido){OC0=[175,195,60];OC1=[80,100,20];}
  const rc=(RC[q.t]||RC['Rocoso templado']).map(hx),dc=(RC[q.t]&&q.W<8?RC[q.t]:['#c8964a','#f0cf8a']).map(c=>typeof c==='string'?hx(c):c);
  const st={ocean:0,ice:0,tundra:0,desert:0,grass:0,forest:0,rock:0,lava:0};let tw=0;
  const veg=tier>=2,fq=({arch:3.2,cont:1.2,mont:2.6,coast:3})[S]||2.2,mt=S==='mont'?.45:ap?ap.montana:.65;
  const gp=gas?GP[q.t].map(hx):null,GEM=[[110,255,230],[255,110,200],[160,140,255]];
  const ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
  const vivid=(c,sa,b)=>{const g=(c[0]+c[1]+c[2])/3;return c.map(x=>Math.max(0,Math.min(255,(g+(x-g)*sa)*b)));};
  const wet=!gas&&q.t!=='Lava'&&q.W>0&&q.T<380&&MU!=='met';
  let hm=null,sl=-1,hmin=0,hmax=1;   // nivel del mar calibrado: % de agua = % de superficie bajo el mar
  if(!gas&&q.t!=='Lava'){
    hm=new Float32Array(W*H);const hist=new Float32Array(256);let tot=0;
    for(let v=0;v<H;v++){if(v%8===7)yield;const lat=(.5-(v+.5)/H)*Math.PI,cl=Math.cos(lat),yy=Math.sin(lat);
      for(let u=0;u<W;u++){const lon=u/W*2*Math.PI,h=n1(cl*Math.cos(lon)*fq,yy*fq,cl*Math.sin(lon)*fq);
        hm[v*W+u]=h;hist[Math.min(255,Math.floor(h*256))]+=cl;tot+=cl;}}
    const qn=f=>{let a=0;for(let i=0;i<256;i++){a+=hist[i];if(a>=f*tot)return i/256;}return 1;};
    hmin=qn(.01);sl=wet?qn(Math.min(.98,q.W/100)):qn(0);hmax=Math.max(sl+.05,qn(.985));
  }
  for(let v=0;v<H;v++){if(v%8===7)yield;
    const lat=(.5-(v+.5)/H)*Math.PI,cl=Math.cos(lat),yy=Math.sin(lat);
    for(let u=0;u<W;u++){
      const lon=u/W*2*Math.PI,xx=cl*Math.cos(lon),zz=cl*Math.sin(lon);let c,k='rock';
      if(gas){
        const t=(Math.sin(lat*(q.t==='Gigante gaseoso'?14:8)+4*n1(xx*1.5,yy*.4,zz*1.5,4))+1)/2;
        c=lp(gp[0],gp[1],t);if(n2(xx*3,yy*8,zz*3,3)>.6)c=lp(c,gp[2],.5);
        if(S==='storm'&&n2(xx*1.2,yy*2.5,zz*1.2,2)>.66)c=lp(c,[240,235,225],.7);
        if(S==='haze')c=lp(c,gp[1],.55);
        c=vivid(c,1.15,1.05);
      }else{
        if(q.t==='Lava'){
          const h=n1(xx*2.5,yy*2.5,zz*2.5),r=Math.abs(n2(xx*3,yy*3,zz*3,4)-.5);
          if(r<.035){c=lp([255,90,20],[255,210,80],1-r/.035);k='lava';}else c=lp([24,18,16],[70,50,42],h);
        }else{
          const h=hm[v*W+u],m=n2(xx*3,yy*3,zz*3,3),r=S==='frac'?Math.abs(n2(xx*3.5,yy*3.5,zz*3.5,3)-.5):1;
          const tl=tAt(yy)+(m-.5)*8-(S==='glac'?30:0);
          const des=(e,mm)=>{
            if(S==='salt'&&e<.3)return [[240,235,228],'desert'];
            if(S==='oasis'&&n2(xx*10,yy*10,zz*10,2)>.72)return [GR,'grass'];
            const t=S==='dune'?.5+.5*Math.sin((xx*7+zz*5+yy*3)*6+4*n2(xx*2,yy*2,zz*2,3)):mm;
            return [lp(dc[0],dc[1],t),'desert'];
          };
          if(wet&&h<sl){
            const dd=Math.min(1,(sl-h)/Math.max(.02,sl-hmin));
            if(tl<271){c=lp([242,249,255],[170,208,238],dd);k='ice';}
            else{c=(S==='reef'&&dd<.25)?[60,215,200]:S==='swamp'?lp([100,120,60],[45,75,50],dd):lp(OC0,OC1,Math.pow(dd,.7));k='ocean';}
            c=c.map(x=>x*(.96+.08*n2(xx*20,yy*20,zz*20,1)));
          }else{
            let e=Math.min(1,(h-sl)/(hmax-sl));if(S==='mesa')e=e*.4+Math.round(e*5)/5*.6;
            const te=tl-22*e;let c0,k0;
            if(veg&&q.W>8){   // transiciones suaves entre bioma y bioma
              const tun=1-ss(276,284,te),dsr=te>300?1-ss(.36,.44,m):0,fo=S==='steppe'?0:(S==='jung'||S==='taiga')?1:ss(.43,.51,m);
              const gf=S==='swamp'?[90,125,55]:lp(GR,S==='taiga'?[35,100,75]:FO,fo);
              c0=lp(lp(gf,des(e,m)[0],dsr),TU,tun);k0=tun>.5?'tundra':dsr>.5?'desert':fo>.5?'forest':'grass';
            }else if(q.W<8||te>320){[c0,k0]=des(e,m);}
            else{c0=S==='basal'?[55,55,62]:lp(rc[0],rc[1],e);k0='rock';}
            const rk=ss(mt-.04,mt+.04,e);
            if(rk>0){c0=lp(c0,S==='basal'?[55,55,62]:lp(rc[0],rc[1],e),rk);if(rk>.5)k0='rock';}
            if(wet&&te>282)c0=lp(c0,[226,206,150],(1-ss(0,.05,e))*.8);   // playa
            const hl=hm[v*W+(u+W-1)%W],hr=hm[v*W+(u+1)%W],rel=Math.max(-.25,Math.min(.25,(hl-hr)*W*.008));   // relieve sombreado
            const sh=(.92+.2*e)*(1+rel)*(.94+.12*n1(xx*30,yy*30,zz*30,1));
            c=c0.map(x=>x*sh);k=k0;
            if(q.W>=3){const ia=1-ss(264,271,te);if(ia>0){c=lp(c,(S==='frac'&&r<.03)?[60,90,130]:lp([250,253,255],[205,228,248],e),ia);if(ia>.5)k='ice';}}
          }
        }
        if(k!=='ocean'){
          if(S==='crat'||MU==='imp'){const cv=n2(xx*6,yy*6,zz*6,2);if(cv<.3)c=c.map(x=>x*.6);else if(cv<.34)c=c.map(x=>Math.min(255,x*1.3));}
          if(S==='karst'&&n2(xx*9,yy*9,zz*9,2)<.3)c=c.map(x=>x*.45);
          if(S==='volc'&&q.t!=='Lava'&&Math.abs(n2(xx*3,yy*3,zz*3,4)-.5)<.03){c=[255,140,40];k='lava';}
          if(MU==='gem'){c=lp(c,[150,120,230],.2);if(n1(xx*18,yy*18,zz*18,1)>.72)c=GEM[Math.floor(n2(xx*5,yy*5,zz*5,1)*3)%3];}
          if(MU==='tox')c=lp(c,[170,190,60],.35);
          if(MU==='rad'){c=lp(c,[90,230,90],.15);if(n2(xx*8,yy*8,zz*8,2)>.62)c=lp(c,[90,255,90],.7);}
          if(MU==='fun'&&k!=='ice'&&n2(xx*7,yy*7,zz*7,3)>.55){c=n1(xx*4,yy*4,zz*4,1)>.5?[150,60,220]:[40,220,200];k='forest';}
          if(MU==='ter'&&(Math.floor(u/(W/16))+Math.floor(v/(W/16)))%3===0)c=lp(c,[200,200,215],.4);
          if(MU==='met'){c=lp([140,145,155],[215,220,230],n1(xx*6,yy*6,zz*6,3));k='rock';}
          if(MU==='imp'){c=lp(c,[70,60,58],.4);if(Math.abs(n2(xx*3,yy*3,zz*3,4)-.5)<.02){c=[255,110,30];k='lava';}}
          if(MU==='grav')c=lp(c,q.g>1?[255,170,110]:[150,200,255],.15);
        }
        if(!gas&&q.t!=='Lava')[c,k]=capaGeologia(ap,c,k,Math.max(0,(hm[v*W+u]-sl)/(hmax-sl)),xx,yy,zz,n2);
        if(MU==='mag'){c=lp(c,[120,110,255],.12);if(Math.abs(yy)>.85)c=lp(c,[90,255,170],Math.min(.7,(Math.abs(yy)-.85)*5));}
        c=vivid(c,1.28,1.08);
        if((ap?ap.nubes:q.P>.2)&&q.t!=='Lava'){
          const cn=n2(xx*2.5+9,yy*2.5,zz*2.5+3,4),bad=MU==='tox'||MU==='imp',th=(ap?.8-ap.nubes*.32:.72-Math.min(.2,q.P*.05)-q.W/100*.08)-(bad?.12:0);
          if(cn>th)c=lp(c,MU==='tox'?[215,225,130]:MU==='imp'?[70,65,65]:ap?ap.colorNube:[255,255,255],Math.min(.75,(cn-th)*4));
        }
      }
      const o=(v*W+u)*4;data[o]=c[0];data[o+1]=c[1];data[o+2]=c[2];data[o+3]=255;
      if(!gas){st[k]+=cl;tw+=cl;}
    }
  }
  for(const k in st)st[k]=tw?st[k]/tw*100:0;
  return {W,H,data,st};
}
