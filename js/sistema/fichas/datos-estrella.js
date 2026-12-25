function fichaEstrella(s){const x=detalleEstrella(s);
 return chipClase('Estrella · '+s.spec+' · Clase '+s.code)+chipsEventos(etiquetasEstrella(s,x))
 +grupo('Físico',[['Masa',con(s.M,'× Sol')],['Radio',con(s.R,'× Sol')],['Luminosidad',con(s.L,'× Sol')],['Superficie',con(s.T,'K')],['Núcleo',con(s.Tc,'K')]])
 +grupo('Vida de la estrella',[['Edad',num(s.age*1e6)+' años'],['Vida restante',s.isN||s.isD?'Indefinida':num(s.remaining*1e6)+' años'],['Metalicidad',num(s.met)+' [Fe/H]'],['Destino',s.destiny]])
 +grupo('Actividad',[['Actividad',nivel(x.actividad)],['Llamaradas',nivel(x.llamaradas)],['Rotación',s.isN?con(x.rotacion*86400,'s'):con(x.rotacion,'días')]])
 +grupo('Sistema',[['Zona habitable',num(x.zona[0])+' – '+num(x.zona[1])+' UA'],['Planetas',num(s.planets.length)],['Distancia',con(s.dist,'al')]])}
