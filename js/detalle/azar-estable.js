// valores que no cambian al reabrir la ficha: salen del nombre del cuerpo
function azarEstable(txt){let h=2166136261;for(const c of txt)h=Math.imul(h^c.charCodeAt(0),16777619);
 return(min,max)=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return min+((h>>>0)/4294967296)*(max-min)}}
