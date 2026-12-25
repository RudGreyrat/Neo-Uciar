function prepararSistema(s){
 cielo=cieloDesde(s.wx,s.wy);{const x=cielo.getContext('2d');x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='rgba(0,0,0,.7)';x.fillRect(0,0,cielo.width,cielo.height)}
 const P=PLANTILLA_SIS;
 const previo='<script>window.SEM='+(s.sem|0)+';window.TIPO_SEL='+s.tp+';window.TIPO=window.TIPO_SEL;window.mezcla='+mezcla+';Math.random=mezcla(window.SEM);<\/script><style>header,#panel,main>div:not(#threeCanvasContainer){display:none!important}#modal{z-index:200!important;position:fixed;inset:0;align-items:center;justify-content:center;background:#000a}#modal>div{max-height:92%;overflow:auto;width:min(560px,94%);background:#0b0d1c;border-radius:14px;padding:10px 14px;box-sizing:border-box;font-family:system-ui;color:#eceaff}#modal canvas{display:block;margin:auto;max-width:100%;max-height:42vh;object-fit:contain}<\/style>';
 $('marco').srcdoc='<!doctype html><html lang="es" class="dark"><head>'+previo+P.head+'</head>'+P.body+P.scripts+'</body></html>';
 $('datosEstrella').textContent='Galaxia '+semilla+', estrella '+s.sem;$('sistema').hidden=false;dedos.clear();
}
