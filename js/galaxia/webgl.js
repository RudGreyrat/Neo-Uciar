function programa(v,f){const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(p,o)}gl.linkProgram(p);return p}
let prog,buf,U={};
if(gl){
 prog=programa(`attribute vec3 p;attribute vec3 col;attribute vec2 sa;uniform float rot,incl,esc,px,boost;uniform vec2 res,cen;varying vec4 v;
 void main(){float co=cos(rot),si=sin(rot);vec2 m=p.xy-cen;vec2 q=vec2(m.x*co-m.y*si,m.x*si+m.y*co);
 float y=q.y*cos(incl)-p.z*sin(incl);gl_Position=vec4(q.x*esc*2./res.x,-y*esc*2./res.y,0.,1.);
 float s=sa.x>0.?sa.x*esc:-sa.x*px;gl_PointSize=clamp(s,1.,256.);v=vec4(col,sa.y*min(s,1.)*min(1.,256./s)*(sa.x<0.?boost:1.));}`,
 `precision mediump float;varying vec4 v;uniform float polvo;
 void main(){vec2 d=gl_PointCoord*2.-1.;float r=dot(d,d);if(r>1.)discard;float a=(exp(-r*4.)-.018)*v.a;
 gl_FragColor=polvo>.5?vec4(0.,0.,0.,a)*1.0+vec4(v.rgb*a*.15,0.):vec4(v.rgb*a,a);}`);
 gl.useProgram(prog);buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 [['p',3,0],['col',3,12],['sa',2,24]].forEach(([n,t,o])=>{const l=gl.getAttribLocation(prog,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,t,gl.FLOAT,false,32,o)});
 for(const n of ['rot','incl','esc','px','res','polvo','boost','cen'])U[n]=gl.getUniformLocation(prog,n);
}
