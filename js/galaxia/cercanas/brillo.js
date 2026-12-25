const brillo={};
function halo(col){if(!brillo[col]){const a=document.createElement('canvas');a.width=a.height=64;const q=a.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,col);g.addColorStop(.25,col+'99');g.addColorStop(1,col+'00');q.fillStyle=g;q.fillRect(0,0,64,64);brillo[col]=a}return brillo[col]}
