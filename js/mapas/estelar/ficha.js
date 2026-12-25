function elegirEstelar(s){
 sel=s;ficha_.style.display=s?'block':'none';ficha_.textContent='';if(!s)return;
 const a=datosEstelar(s),lunas=a.planets.reduce((t,q)=>t+q.moons.length,0),agua=a.planets.some(q=>q.W>20),vida=FILTROS[2][1](a);
 crea('div','font:600 18px Fraunces,Georgia,serif;color:#ffd59a',s.nombre+(s===actual?' (estás aquí)':visitadas.has(s.sem)?' (visitado)':''),ficha_);
 crea('div','color:#9c9ec4','Región: '+regionDe(s.wx,s.wy).nombre,ficha_);
 crea('div','margin:6px 0;color:#ffb45e',Math.round(Math.hypot(s.wx-actual.wx,s.wy-actual.wy)*LY).toLocaleString('es')+' años luz · '+a.code+(a.binary?' · binaria':'')+(agua?' · agua':''),ficha_);
 crea('div','',a.planets.length+' planetas · '+lunas+' lunas · '+(a.belts||[]).length+' cinturones',ficha_);
 crea('div','',vida?'Vida posible':'Sin vida probable',ficha_);
 const fila=crea('div','display:flex;gap:8px;margin-top:10px',null,ficha_);
 crea('button','flex:1;background:#ffd59a;color:#05060f','Entrar al sistema',fila).onclick=()=>{actual=s;origen=[s.wx,s.wy];visitadas.add(s.sem);cen=[s.wx,s.wy];elegirEstelar(null);abrirSistema(s)};
 if(s!==actual)crea('button','flex:1','Saltar aquí',fila).onclick=()=>{origen=[s.wx,s.wy];visitadas.add(s.sem);cen=[s.wx,s.wy];cargarEstelar();elegirEstelar(actual)};
}
