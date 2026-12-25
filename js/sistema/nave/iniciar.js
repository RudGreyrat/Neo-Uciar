addEventListener('load',()=>setTimeout(()=>{
({T,nave,llamas}=crearModelo());nave.scale.setScalar(E);nave.visible=false;scene.add(nave);
({cuerpos,RAPIDO,ORBITA,ORBITA_LUNA}=crearZonas(T));
[c0,c1,es,fwd,meta]=[0,0,0,0,0].map(()=>new T.Vector3());antes=performance.now();
crearBotonPilotar();palanca=parent.palanca(document);palanca.alternar=()=>btn.click();palanca.entrar=()=>ficha.click();({ficha,hoja}=crearInfo());iniciarBucle();
bgGroup.traverse(o=>{const m=o.material;if(m&&m.transparent)m.opacity*=.4});
modo(!!parent.piloto);
},200));
