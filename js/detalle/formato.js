// máximo 3 cifras; miles = Mil, millones = Mill
const num=n=>{if(n==null||!isFinite(n))return '—';const a=Math.abs(n);
 if(a>=1e6)return num(n/1e6)+' Mill';if(a>=1e3)return num(n/1e3)+' Mil';
 return Number(n.toPrecision(3)).toLocaleString('es',{maximumFractionDigits:6})};
