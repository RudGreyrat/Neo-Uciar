// ---- Almacén de generaciones (listo para usar; sin botones por ahora) ----
// Todo lo necesario para reconstruir un sistema (semillas, perfiles, mutaciones) vive en `current` como datos planos.
const StarStore={
  key:'starEngine.v1',
  snapshot(){return JSON.parse(JSON.stringify({v:1,...current}));},
  restore(d){applyStar(d);},
  _all(){try{return JSON.parse(localStorage.getItem(this.key)||'[]');}catch(e){return [];}},
  _put(a){try{localStorage.setItem(this.key,JSON.stringify(a));return true;}catch(e){return false;}},
  list(){return this._all().map(r=>({id:r.id,name:r.name,saved:r.saved}));},
  save(){const d=this.snapshot(),id=Date.now().toString(36),a=this._all();a.push({id,name:d.name,saved:new Date().toISOString(),data:d});return this._put(a)?id:null;},
  load(id){const r=this._all().find(x=>x.id===id);if(r)this.restore(r.data);return !!r;},
  remove(id){return this._put(this._all().filter(x=>x.id!==id));}
};
window.StarStore=StarStore;

window.addEventListener('load',()=>{
  initScene();initUI();generate();animate();
  new ResizeObserver(resize).observe(container);
});
