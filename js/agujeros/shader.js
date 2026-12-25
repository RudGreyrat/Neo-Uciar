// misma receta que la estrella del sistema: plasma, oscurecimiento del borde, cromosfera, corona y destello
const FS_FEN=`precision mediump float;uniform vec2 res;uniform float t,zoom,inc,giro,fen,disco,sem;uniform sampler2D ruidoT;
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec2 g=texture2D(ruidoT,(i.xy+vec2(37.,17.)*i.z+f.xy+.5)/256.).yx;return mix(g.x,g.y,f.z);}
float fbm(vec3 p){return .52*vn(p)+.26*vn(p*2.)+.14*vn(p*4.)+.08*vn(p*8.);}
float plasma(vec3 p,float e){float n=fbm(p*e+vec3(0.,t*.15,t*.1)),m=fbm(p*e*2.-vec3(t*.1));return smoothstep(.25,.75,n*.7+m*.3);}
vec3 destello(vec2 p,vec3 c,float k){float r=length(p);return c*k*(.05/(r*r*6.+.09)+exp(-abs(p.y)*90.)*exp(-abs(p.x)*2.5)*.5+exp(-abs(p.x)*90.)*exp(-abs(p.y)*2.5)*.5);}
void estrella(inout vec3 col,vec2 p,float R,vec3 base,float vel){
 float r=length(p)/R;vec2 d=p/max(length(p),.001);
 if(r<1.){float z=sqrt(1.-r*r),a=t*vel;vec3 n=vec3(p/R,z);n.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*n.xz;
  col=mix(base*.5,mix(base,vec3(1.),.55),plasma(n+sem,6.))*(.45+.9*pow(z,.6));}
 float l=fbm(vec3(d*4.,t*.2+sem));col+=base*exp(-abs(r-1.02)*14.)*(.3+l*1.2);
 col+=base*exp(-max(r-1.,0.)*3.5)*step(1.,r)*.45;}
vec4 anillo(vec2 q){float R=length(q);if(R<.36||R>1.25)return vec4(0.);float w=1.4/(R*sqrt(R)),f1=fract(t/8.),f2=fract(t/8.+.5);
 float a1=f1*8.*w*.35,a2=f2*8.*w*.35;vec2 u=mat2(cos(a1),sin(a1),-sin(a1),cos(a1))*q,v=mat2(cos(a2),sin(a2),-sin(a2),cos(a2))*q;
 float n=mix(fbm(vec3(u*7.,R*9.+sem)),fbm(vec3(v*7.,R*9.+sem)),abs(1.-2.*f1));n=smoothstep(.28,.72,n);
 vec3 c=mix(vec3(1.,.97,.88),vec3(1.,.55,.1),smoothstep(.36,.65,R));c=mix(c,vec3(.6,.12,.4),smoothstep(.65,1.15,R));
 float al=smoothstep(.36,.43,R)*smoothstep(1.25,.75,R);return vec4(c*(.35+n*1.25)*(1.-.35*q.x/R),al*(.35+n*.65));}
void main(){
 vec2 s=(gl_FragCoord.xy*2.-res)/min(res.x,res.y);vec2 p=mat2(cos(giro),sin(giro),-sin(giro),cos(giro))*s/zoom;
 float r=length(p);vec2 d=p/max(r,.001);
 vec2 c=floor(gl_FragCoord.xy);float h=texture2D(ruidoT,(c+.5)/256.).r,h2=texture2D(ruidoT,(c.yx+91.5)/256.).r;
 vec3 col=vec3(.008,.012,.03)+step(.993,h)*vec3(h2*h2*.8);
 if(fen<1.5){
  if(fen>.5){float y=abs(p.y),an=.05+y*.09;float x=p.x/an;if(abs(x)<2.){float n=plasma(vec3(x*.6,y*3.-t*3.,sem),2.);
    col+=mix(vec3(.15,.35,1.),vec3(.85,.95,1.),n*exp(-x*x*2.))*exp(-x*x*1.6)*(.4+n)*exp(-y*.45);}}
  vec2 q=vec2(p.x,p.y/inc);vec4 k=anillo(q)*disco;
  if(p.y>0.)col=mix(col,k.rgb,k.a);
  float R=.27,e=r/R;
  if(disco>0.&&e>1.&&e<1.9){float lado=p.y>0.?1.:.35;vec4 l=anillo(d*(.38+(e-1.)*.8));col+=l.rgb*l.a*smoothstep(1.9,1.1,e)*lado*(.35+.65*abs(d.y));}
  if(e<1.)col=vec3(0.);
  vec3 borde=disco>0.?vec3(1.,.72,.35):vec3(.45,.55,1.);
  col+=borde*(exp(-abs(e-1.04)*28.)*(.7+.6*fbm(vec3(d*5.,t*.3)))+exp(-max(e-1.,0.)*4.)*step(1.,e)*.25);
  if(p.y<=0.)col=mix(col,k.rgb,k.a);
 }else if(fen<2.5){
  float a=.45*sin(t*2.2);vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*p;float y=abs(q.y),x=q.x/(.035+y*.11);
  if(abs(x)<2.){float n=plasma(vec3(x*.7,y*4.-t*5.,sem),2.);col+=vec3(.3,.6,1.)*exp(-x*x*1.5)*(.3+n*1.1)*exp(-y*.7);}
  estrella(col,p,.16,vec3(.45,.65,1.),3.);col+=destello(p,vec3(.6,.75,1.),.9);
 }else if(fen<3.5){
  float cr=1.+.025*sin(t*.5);float forma=.62*cr*(.78+.45*fbm(vec3(d*1.8,sem+t*.03)));float e=r/forma;
  if(e<1.25){float z=max(0.,1.1-e*e*.8);vec3 n=vec3(p/forma,z);
   float a=fbm(n*3.5+sem+vec3(0.,0.,t*.06)),b=fbm(n*7.-sem-vec3(t*.05));
   float hilo=pow(max(0.,1.-abs(a-.5)*5.),3.)+pow(max(0.,1.-abs(b-.5)*6.),3.)*.7;
   float cubre=smoothstep(.25,.95,e)*smoothstep(1.25,.92,e+(b-.5)*.7);
   vec3 tono=mix(vec3(1.,.18,.04),vec3(1.,.72,.2),smoothstep(.38,.65,b));tono=mix(tono,vec3(.15,.75,.7),smoothstep(.55,.72,a)*.8);
   col+=tono*cubre*(hilo*1.5+a*a*.5)+vec3(1.,.95,.75)*pow(hilo,3.)*cubre*.25;}
  float onda=e-1.3-(fbm(vec3(d*5.,sem))-.5)*.25;col+=vec3(.25,.55,1.)*exp(-onda*onda*500.)*fbm(vec3(d*7.,t*.1))*.8;
  estrella(col,p,.045,vec3(.6,.75,1.),2.);col+=destello(p,vec3(.6,.7,1.),.3);
 }else{
  vec2 q=vec2(p.x,p.y/.76);float l=length(q)*(1.+.012*sin(t*.6));vec2 dq=q/max(l,.001);
  float n=fbm(vec3(q*4.,t*.07+sem)),m=fbm(vec3(dq*14.,l*2.-t*.05));
  float ex=l-.68-(n-.5)*.16,in_=l-.46-(n-.5)*.12;
  col+=vec3(1.,.25,.45)*exp(-ex*ex*70.)*(.35+n*.9)+vec3(.1,.95,.75)*exp(-in_*in_*55.)*(.3+n*.9);
  col+=vec3(.15,.4,1.)*smoothstep(.55,.15,l)*n*.7+vec3(1.,.75,.55)*exp(-ex*ex*25.)*pow(m,4.)*1.6;
  vec2 lo=vec2(p.x/.62,abs(p.y)-.56);float lb=length(lo)-.34;col+=vec3(.45,.25,.95)*exp(-lb*lb*90.)*n*.6*smoothstep(.45,.75,l);
  estrella(col,p,.07,vec3(.65,.9,1.),.6);col+=destello(p,vec3(.7,.95,1.),.65);
 }
 gl_FragColor=vec4(1.-exp(-col*1.5),1.);}`;
