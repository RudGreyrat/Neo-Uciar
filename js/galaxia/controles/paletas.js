function botones(caja,lista,actual,al){
 for(const t of lista){const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',t===actual);
 b.onclick=()=>{[...caja.children].forEach(h=>h.setAttribute('aria-pressed',h===b));al(t);generar()};caja.append(b)}
}
botones($('paletas'),Object.keys(PALETAS),pal,t=>pal=t);
