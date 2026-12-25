const rnd=(a,b)=>a+Math.random()*(b-a);
const lrnd=(a,b)=>Math.exp(rnd(Math.log(a),Math.log(b)));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const pickW=a=>{let x=Math.random()*a.reduce((t,e)=>t+e.w,0);for(const e of a)if((x-=e.w)<0)return e;return a[a.length-1];};
const fmt=(n,d=0)=>n.toLocaleString('es',{maximumFractionDigits:d,minimumFractionDigits:d});
