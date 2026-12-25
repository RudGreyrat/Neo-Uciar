const crea=(tag,css,txt,padre)=>{const e=document.createElement(tag);e.style.cssText=css;if(txt)e.textContent=txt;padre.append(e);return e};
const botonEstelar=crea('button','position:absolute;right:10px;top:52px;background:#ffd59a;color:#05060f','Mapa estelar',$('cielo'));
const capa=crea('div','position:fixed;inset:0;z-index:40;display:none;background:#02030a;touch-action:none',null,document.body);
const lienzoCv=crea('canvas','cursor:pointer',null,capa),lienzo=lienzoCv.getContext('2d');
const arriba='position:absolute;right:10px;background:#10132add;top:calc(env(safe-area-inset-top,0px) + ';
const salir=crea('button',arriba+'10px)','Volver',capa),volver=crea('button',arriba+'98px)','Mi posición',capa),filtro=crea('button',arriba+'54px)','Sin filtro',capa);
const ficha_=crea('div','position:absolute;left:10px;bottom:10px;width:min(300px,42vw);max-height:calc(100% - 20px);overflow:auto;background:#0b0d1ce8;border:1px solid #567;border-radius:14px;padding:12px 14px;display:none',null,capa);
