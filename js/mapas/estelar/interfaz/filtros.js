const LY=50000, // años luz por unidad de galaxia
FILTROS=[['Sin filtro',()=>true],['Con agua',d=>d.planets.some(q=>q.W>20)],['Con vida posible',d=>d.planets.some(q=>/^(Habitable|Posible)/.test(q.hab)||q.moons.some(m=>m.viva))],['Binarias',d=>!!d.binary]];
