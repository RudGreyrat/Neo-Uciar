const MUC={tox:'#a3c926',gem:'#c084fc',bio:'#4ade80',ter:'#e5e7eb',rad:'#7cfc00',mag:'#60a5fa',met:'#cbd5e1',fun:'#c026d3',grav:'#fb923c',imp:'#78716c'};
const pcol=q=>(q.prof&&q.prof.mut)?MUC[q.prof.mut.id]:PC[q.t];

const SUBS=[
{id:'mont',name:'Montañoso',desc:'Cordilleras continuas y picos muy elevados',ok:q=>q.t!=='Lava'},
{id:'arch',name:'Archipiélago',desc:'Miles de islas en mares someros',ok:q=>q.W>=40&&q.T>262},
{id:'cont',name:'Continental',desc:'Un supercontinente rodeado de océano',ok:q=>q.W>=15&&q.W<=90},
{id:'ocean',name:'Océano global',desc:'Casi sin tierra emergida',ok:q=>q.W>=85&&q.T>262},
{id:'dune',name:'Dunas',desc:'Mares de arena con dunas',ok:q=>q.W<8&&q.T>260&&q.P>.05},
{id:'mesa',name:'Mesetas y cañones',desc:'Terrazas erosionadas y cañones profundos',ok:q=>q.W<25&&q.P>.05},
{id:'jung',name:'Selvático',desc:'Selva densa y húmeda',ok:(q,t)=>t>=3&&q.T>285&&q.T<320&&q.W>30},
{id:'swamp',name:'Pantanoso',desc:'Humedales y ciénagas',ok:(q,t)=>t>=2&&q.W>40&&q.T>275},
{id:'glac',name:'Glaciar',desc:'Casquetes y glaciares continentales',ok:q=>q.T<275},
{id:'volc',name:'Volcánico',desc:'Campos de lava y calderas activas',ok:q=>q.t==='Lava'||q.T>330},
{id:'crat',name:'Cráteres',desc:'Superficie acribillada por impactos',ok:q=>q.P<.3},
{id:'salt',name:'Salinas',desc:'Llanuras de sal blanca',ok:q=>q.W>=5&&q.W<=40&&q.T>280},
{id:'steppe',name:'Estepa',desc:'Praderas abiertas hasta el horizonte',ok:(q,t)=>t>=2&&q.W>10&&q.W<50},
{id:'taiga',name:'Taiga boreal',desc:'Bosques fríos de coníferas',ok:(q,t)=>t>=2&&q.T>255&&q.T<285},
{id:'frac',name:'Fracturado',desc:'Grietas y rifts gigantes',ok:q=>q.T<300||q.P<.3},
{id:'karst',name:'Cavernoso',desc:'Roca porosa con sumideros y cuevas',ok:q=>q.W>5},
{id:'basal',name:'Basáltico',desc:'Llanuras oscuras de basalto',ok:q=>q.T>290&&q.W<15},
{id:'coast',name:'Costero',desc:'Costas extensas y fiordos',ok:q=>q.W>=30&&q.W<=80&&q.T>262},
{id:'oasis',name:'Oasis',desc:'Desierto con oasis aislados',ok:(q,t)=>t>=2&&q.T>290&&q.T<330&&q.P>.3&&q.W<30},
{id:'reef',name:'Arrecifal',desc:'Mares cálidos y someros con arrecifes',ok:(q,t)=>t>=2&&q.W>60&&q.T>275&&q.T<305}];
const GSUBS=[{id:'storm',name:'Gigante de tormentas',desc:'Tormentas colosales y vórtices persistentes'},
{id:'band',name:'Bandas estables',desc:'Bandas de nubes regulares y ordenadas'},{id:'haze',name:'Atmósfera brumosa',desc:'Capa de bruma que apaga el contraste'}];
const MUTS=[
{id:'tox',name:'Tóxico',desc:'Atmósfera cargada de cloro y azufre; solo extremófilos',res:'Compuestos de azufre y cloro'},
{id:'gem',name:'Gemas',desc:'Cristales y gemas afloran por toda la superficie',res:'Gemas y cristales de alto valor'},
{id:'bio',name:'Bio-lógico',desc:'Un mundo estéril se vuelve habitable; uno habitable pasa a ser bio-peligroso',res:'Muestras genéticas únicas'},
{id:'ter',name:'Accidente de terraformación',desc:'Terraformación fallida: parches artificiales y clima inestable',res:'Tecnología de terraformación abandonada'},
{id:'rad',name:'Radiactivo',desc:'Yacimientos radiactivos en superficie',res:'Uranio y elementos pesados'},
{id:'mag',name:'Magnético anómalo',desc:'Campo magnético extremo con auroras permanentes',res:'Minerales magnéticos'},
{id:'met',name:'Metálico',desc:'Corteza de metal casi puro y mayor densidad',res:'Metales puros (hierro, níquel, platino)'},
{id:'fun',name:'Fúngico',desc:'Redes de hongos bioluminiscentes cubren el suelo',res:'Esporas y compuestos fúngicos'},
{id:'grav',name:'Gravedad anómala',desc:'Gravedad muy distinta a la esperada para su tamaño',res:'—'},
{id:'imp',name:'Impacto catastrófico',desc:'Colisión reciente: cráter colosal y ceniza en el aire',res:'Fragmentos de núcleo planetario'}];
