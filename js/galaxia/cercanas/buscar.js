function masCercana(x,y,max){let m=null;for(const s of cercanas){const d=Math.hypot(s.X-x,s.Y-y);if(d<max){max=d;m=s}}return m}
