const pant=v3=>{const p=v3.clone().project(camera);return p.z<1?[(p.x+1)/2*innerWidth,(1-p.y)/2*innerHeight]:null};
