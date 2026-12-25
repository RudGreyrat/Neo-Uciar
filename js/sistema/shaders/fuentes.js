const clock=new THREE.Clock();
const container=document.getElementById('threeCanvasContainer');

const NOISE=`
float hash(vec3 p){p=fract(p*0.3183099+.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.0-2.0*f);
return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float v=0.0,a=0.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.0;a*=0.5;}return v;}`;
const baseVert=`varying vec3 vN;varying vec3 vP;varying vec3 vV;
void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.0);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`;
const coreFrag=`precision highp float;varying vec3 vN;varying vec3 vP;varying vec3 vV;
uniform float time,noiseScale;uniform vec3 colorCore,colorSurface;${NOISE}
void main(){
float n=fbm(vP*noiseScale+vec3(0.0,time*0.15,time*0.1));
float n2=fbm(vP*noiseScale*2.0-vec3(time*0.1));
float t=smoothstep(0.25,0.75,n*0.7+n2*0.3);
vec3 col=mix(colorSurface,colorCore,t);
float f=max(dot(normalize(vN),normalize(vV)),0.0);
col*=0.45+0.9*pow(f,0.6);
gl_FragColor=vec4(col,1.0);}`;
const chromoVert=`uniform float time,dispScale,noiseScale;varying vec3 vN;varying vec3 vV;varying float vD;${NOISE}
void main(){float d=fbm(position*noiseScale+vec3(time*0.2));vD=d;
vec3 p=position+normal*d*dispScale;vN=normalize(normalMatrix*normal);
vec4 mv=modelViewMatrix*vec4(p,1.0);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`;
const chromoFrag=`precision highp float;varying vec3 vN;varying vec3 vV;varying float vD;uniform vec3 colorCorona;
void main(){float f=1.0-max(dot(normalize(vN),normalize(vV)),0.0);
float a=pow(f,2.0)*(0.4+vD)*0.9;gl_FragColor=vec4(colorCorona*(0.6+vD),clamp(a,0.0,1.0));}`;
const coronaFrag=`precision highp float;varying vec3 vN;varying vec3 vV;uniform vec3 colorCorona;uniform float glowIntensity;
void main(){float d=abs(dot(normalize(vN),normalize(vV)));
float a=clamp(pow(d,2.0)*glowIntensity,0.0,1.0);gl_FragColor=vec4(colorCorona*a,a);}`;
