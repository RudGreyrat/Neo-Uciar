function pestana(i,n){const q=i.q,d=i.m||q;gTit.textContent=['RESUMEN','RECURSOS','LUNAS','ÓRBITA'][n];
 gCont.innerHTML=[()=>datos(i)+fila('Habitabilidad',i.m?i.m.hab||'Inhabitable':q.hab),
  ()=>barra('Gravedad',i.m?d.g/9.81:d.g,3,fmt(i.m?d.g/9.81:d.g,2)+' g')+(i.m?fila('Radio',fmt(d.R)+' km'):barra('Agua / hielo',q.W,100,fmt(q.W)+' %')+barra('Oxígeno',q.O,30,fmt(q.O,1)+' %')+fila('Densidad',fmt(q.rho,2)+' g/cm³')),
  ()=>q.moons.length?q.moons.map((m,j)=>fila(mname(vista.pi,j),m.t+' · '+fmt(m.R)+' km')).join(''):'Sin lunas',
  ()=>i.m?fila('Periodo orbital',fmt(d.per,1)+' días')+fila('Día',d.day?fmt(d.day,1)+' h':'Acoplada por marea'):fila('Distancia a la estrella',fmt(q.a,3)+' UA')+fila('Año',fmt(q.year,1)+' días')+fila('Día',q.day?fmt(q.day,1)+' h':'Acoplado por marea')+fila('Excentricidad',fmt(q.ecc,2))][n]();
 [...gTabs.children].forEach((t,k)=>t.style.borderColor=k===n?'#ffd59a':'#4a5488')}
['Resumen','Recursos','Lunas','Órbita'].forEach((t,n)=>{const b=el('text-align:left;padding:8px 10px;border-radius:9px;border:1px solid #4a5488;background:#161a3a;color:#eceaff;font:12px system-ui',gTabs,'button');b.textContent=t;b.onclick=()=>pestana(info(vista),n)});
