window.PLANTILLA_SIS={head:`
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Generador de Estrellas 3D</title>
<script src="https://cdn.tailwindcss.com/3.4.17"><\/script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>
<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"><\/script>
<script src="https://cdn.jsdelivr.net/npm/lucide@0.263.0/dist/umd/lucide.min.js"><\/script>
<style>
:root{color-scheme:dark;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
html,body{height:100%;margin:0;overflow:hidden;background:#02040a;color:#f1f5f9;user-select:none;-webkit-user-select:none}
#threeCanvasContainer canvas{touch-action:none;display:block}
.row{display:flex;justify-content:space-between;gap:12px;padding:6px 0;border-bottom:1px solid rgba(51,65,85,.5)}
.row span:first-child{color:#94a3b8}.row span:last-child{font-family:ui-monospace,monospace;text-align:right;color:#e2e8f0}
.sec{font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:#818cf8;margin:14px 0 2px;font-weight:700}
</style>
`,body:`<body class="flex flex-col font-sans">

<header class="h-12 border-b border-slate-800 px-3 flex items-center justify-between bg-slate-900/90 z-20 shrink-0">
  <h1 class="font-bold text-xs flex items-center gap-2"><i data-lucide="sun" class="w-4 h-4 text-amber-400"></i>Star Engine <span class="bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-1.5 py-0.5 rounded text-[10px] font-mono">3D</span></h1>
  <div class="flex items-center gap-2">
    <button id="btnGen" class="flex items-center gap-1 text-[11px] bg-indigo-600 text-white px-2.5 py-1 rounded-md"><i data-lucide="sparkles" class="w-3.5 h-3.5"></i><span>Generar</span></button>
    <button id="btnTogglePanel" class="md:hidden flex items-center gap-1 text-[11px] bg-slate-700 text-white px-2.5 py-1 rounded-md"><i data-lucide="list" class="w-3.5 h-3.5"></i><span>Datos</span></button>
    <button id="btnExport" class="flex items-center gap-1 text-[11px] bg-emerald-600 text-white px-2.5 py-1 rounded-md"><i data-lucide="download" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">PNG</span></button>
  </div>
</header>

<div class="flex-1 flex flex-col md:flex-row overflow-hidden relative min-h-0">
  <main class="flex-1 relative bg-black overflow-hidden min-h-0">
    <div class="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
      <div class="bg-slate-900/80 border border-slate-800 px-3 py-1 rounded-full text-[11px] flex items-center gap-2 max-w-[70%]">
        <span id="dot" class="w-2 h-2 rounded-full animate-pulse shrink-0"></span>
        <span id="starLabel" class="font-semibold truncate"></span>
      </div>
      <div class="flex items-center gap-1 bg-slate-900/80 border border-slate-800 p-1 rounded-full pointer-events-auto">
        <button id="btnPlayPause" class="p-1.5 text-amber-400 rounded-full"><span id="playWrap"><i data-lucide="pause" class="w-3.5 h-3.5"></i></span></button>
        <button id="btnResetCam" class="p-1.5 text-slate-300 rounded-full"><i data-lucide="locate-fixed" class="w-3.5 h-3.5"></i></button>
      </div>
    </div>
    <div id="focusBar" style="display:none" class="absolute top-14 left-3 z-10 flex flex-col items-start gap-1.5">
      <div class="flex items-center gap-2">
        <button id="btnBack" class="bg-slate-900/80 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-full text-[11px]">← Volver</button>
        <button id="btnData" class="bg-indigo-600 text-white px-3 py-1.5 rounded-full text-[11px] font-medium">Datos</button>
      </div>
      <span id="focusName" class="text-[11px] text-slate-300 bg-slate-900/70 rounded-full px-2.5 py-0.5"></span>
    </div>
    <div id="fxWrap" class="absolute bottom-24 md:bottom-12 right-3 z-10 flex flex-col items-end gap-1.5">
      <div id="fxMenu" style="display:none;max-height:50vh;overflow-y:auto" class="bg-slate-900/90 border border-slate-700 rounded-xl p-1.5 flex-col gap-1 text-[11px]">
        <button data-fx="belts" data-label="Asteroides" class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-left"></button>
        <button data-fx="neb" data-label="Nebulosas de fondo" class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-left"></button>
        <button data-fx="gal" data-label="Galaxias lejanas" class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-left"></button>
        <button data-fx="stars" data-label="Estrellas de fondo" class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-left"></button>
        <button data-fx="glare" data-label="Destellos estelares" class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-left"></button>
        <button data-fx="atm" data-label="Atmósferas" class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-left"></button>
        <button data-fx="shoot" data-label="Estrellas fugaces" class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-left"></button>
      </div>
      <button id="btnFX" class="bg-slate-900/80 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-full text-[11px]">Efectos</button>
    </div>
    <div id="hzLegend" class="absolute top-24 right-3 z-10 text-[10px] bg-slate-900/80 border border-slate-700 rounded-lg px-2.5 py-1.5 space-y-1 pointer-events-none" style="display:none"><div><span style="color:#ff5a2a">■</span> Zona caliente</div><div><span style="color:#22c55e">■</span> Zona habitable</div><div><span style="color:#38bdf8">■</span> Zona fría</div></div>
    <button id="btnHZ" class="absolute top-14 right-3 z-10 flex items-center gap-1.5 bg-slate-900/80 border border-slate-700 text-slate-300 px-3 py-1.5 rounded-full text-[11px]"><i data-lucide="leaf" class="w-3.5 h-3.5"></i><span id="hzLabel">Zonas</span></button>
    <div class="absolute bottom-14 md:bottom-3 left-1/2 -translate-x-1/2 pointer-events-none bg-slate-900/70 border border-slate-800 px-3 py-1 rounded-full text-[10px] text-slate-400 z-10 whitespace-nowrap">Gira con 1 dedo · Zoom con 2 dedos</div>
    <div id="threeCanvasContainer" class="absolute inset-0"></div>
  </main>

  <aside id="panel" class="fixed inset-x-0 bottom-0 z-30 translate-y-[calc(100%-2.5rem)] md:translate-y-0 transition-transform duration-300 md:relative md:w-80 border-t md:border-t-0 md:border-l border-slate-800 bg-slate-900/95 flex flex-col max-h-[75vh] md:max-h-full" style="padding-bottom:env(safe-area-inset-bottom,0px)">
    <div id="panelHeader" class="md:hidden h-10 flex items-center justify-between px-4 cursor-pointer bg-slate-800/60 border-b border-slate-800 shrink-0">
      <div class="flex items-center gap-2"><div class="w-8 h-1 bg-slate-500 rounded-full"></div><span class="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Ficha estelar</span></div>
      <i data-lucide="chevron-up" id="chev" class="w-4 h-4 text-slate-400 transition-transform duration-300"></i>
    </div>
    <div class="flex-1 overflow-y-auto p-4 text-xs" style="touch-action:pan-y">
      <div id="starName" class="text-lg font-bold leading-tight"></div>
      <div id="starDesig" class="text-[11px] text-slate-400 font-mono mb-1"></div>
      <div id="data"></div>
    </div>
  </aside>
</div>

<div id="modal" style="display:none" class="fixed inset-0 z-50 items-end md:items-center justify-center bg-black/50">
  <div class="w-full md:w-96 max-h-[75vh] bg-slate-900 border border-slate-700 rounded-t-2xl md:rounded-2xl flex flex-col" style="padding-bottom:env(safe-area-inset-bottom,0px)">
    <div class="flex items-start justify-between p-4 pb-2">
      <div><div id="mTitle" class="text-base font-bold"></div><div id="mSub" class="text-[11px] text-slate-400"></div></div>
      <button id="mClose" class="p-1 text-slate-400"><i data-lucide="x" class="w-5 h-5"></i></button>
    </div>
    <div id="mBody" class="overflow-y-auto px-4 pb-4 text-xs" style="touch-action:pan-y"></div>
  </div>
</div>
`,scripts:`<script src="js/generador/azar.js?v=10"><\/script><script src="js/generador/estrella/config.js?v=10"><\/script><script src="js/generador/estrella/tipos.js?v=10"><\/script><script src="js/generador/estrella/color.js?v=10"><\/script><script src="js/generador/estrella/nombres.js?v=10"><\/script><script src="js/generador/estrella/crear.js?v=10"><\/script><script src="js/generador/planeta/terreno.js?v=10"><\/script><script src="js/generador/planeta/lunas.js?v=10"><\/script><script src="js/generador/planeta/crear.js?v=10"><\/script><script src="js/generador/planeta/tiempo.js?v=10"><\/script><script src="js/generador/entorno/nebulosas.js?v=10"><\/script><script src="js/generador/entorno/fondo.js?v=10"><\/script><script src="js/generador/entorno/cinturones.js?v=10"><\/script><script src="js/generador/entorno/azar.js?v=10"><\/script><script src="js/generador/sistema.js?v=10"><\/script><script src="js/sistema/panel.js?v=10"><\/script><script src="js/sistema/shaders/estado-escena.js?v=10"><\/script><script src="js/sistema/shaders/fuentes.js?v=10"><\/script><script src="js/sistema/estrella/escena.js?v=10"><\/script><script src="js/sistema/estrella/pintar.js?v=10"><\/script><script src="js/sistema/cuerpos/cache.js?v=10"><\/script><script src="js/sistema/cuerpos/nombres.js?v=10"><\/script><script src="js/sistema/cuerpos/escena.js?v=10"><\/script><script src="js/sistema/cuerpos/texturas.js?v=10"><\/script><script src="js/sistema/cuerpos/crear.js?v=10"><\/script><script src="js/sistema/movimiento/planetas.js?v=10"><\/script><script src="js/sistema/movimiento/estrellas.js?v=10"><\/script><script src="js/sistema/movimiento/cinturones.js?v=10"><\/script><script src="js/sistema/construccion/efectos.js?v=10"><\/script><script src="js/sistema/construccion/sistema.js?v=10"><\/script><script src="js/detalle/formato.js?v=10"><\/script><script src="js/detalle/azar-estable.js?v=10"><\/script><script src="js/detalle/estrella.js?v=10"><\/script><script src="js/detalle/cuerpo.js?v=10"><\/script><script src="js/detalle/etiquetas.js?v=10"><\/script><script src="js/sistema/fichas/bloques.js?v=10"><\/script><script src="js/materias/generar.js?v=10"><\/script><script src="js/sistema/fichas/cuerpo.js?v=10"><\/script><script src="js/sistema/fichas/datos-estrella.js?v=10"><\/script><script src="js/sistema/fichas/ventana.js?v=10"><\/script><script src="js/sistema/fichas/estrella.js?v=10"><\/script><script src="js/sistema/fichas/planeta.js?v=10"><\/script><script src="js/sistema/fichas/luna.js?v=10"><\/script><script src="js/sistema/texturas/control.js?v=10"><\/script><script src="js/sistema/texturas/ruido.js?v=10"><\/script><script src="js/sistema/texturas/polos.js?v=10"><\/script><script src="js/sistema/texturas/apariencia.js?v=10"><\/script><script src="js/sistema/texturas/capas.js?v=10"><\/script><script src="js/sistema/texturas/generar.js?v=10"><\/script><script src="js/sistema/texturas/salida.js?v=10"><\/script><script src="js/sistema/mutaciones/datos.js?v=10"><\/script><script src="js/sistema/mutaciones/aplicar.js?v=10"><\/script><script src="js/sistema/mutaciones/perfil.js?v=10"><\/script><script src="js/sistema/mutaciones/html.js?v=10"><\/script><script src="js/sistema/biologia.js?v=10"><\/script><script src="js/sistema/previa/anillos.js?v=10"><\/script><script src="js/sistema/previa/animacion.js?v=10"><\/script><script src="js/sistema/previa/vista.js?v=10"><\/script><script src="js/sistema/foco/visibilidad.js?v=10"><\/script><script src="js/sistema/foco/interfaz.js?v=10"><\/script><script src="js/sistema/foco/seleccion.js?v=10"><\/script><script src="js/sistema/fondo/nebulosa.js?v=10"><\/script><script src="js/sistema/fondo/galaxia.js?v=10"><\/script><script src="js/sistema/fondo/destello.js?v=10"><\/script><script src="js/sistema/fondo/construir.js?v=10"><\/script><script src="js/sistema/fondo/estrellas.js?v=10"><\/script><script src="js/sistema/fondo/fugaces.js?v=10"><\/script><script src="js/sistema/fichas-extra/binaria.js?v=10"><\/script><script src="js/sistema/fichas-extra/extras.js?v=10"><\/script><script src="js/sistema/fichas-extra/cinturon.js?v=10"><\/script><script src="js/sistema/aplicacion/generar.js?v=10"><\/script><script src="js/sistema/aplicacion/bucle.js?v=10"><\/script><script src="js/sistema/aplicacion/tamano.js?v=10"><\/script><script src="js/sistema/aplicacion/botones.js?v=10"><\/script><script src="js/sistema/aplicacion/guardado.js?v=10"><\/script><script src="js/sistema/entorno.js?v=10"><\/script><script src="js/sistema/nave/estado.js?v=10"><\/script><script src="js/sistema/nave/modelo.js?v=10"><\/script><script src="js/sistema/nave/zonas.js?v=10"><\/script><script src="js/sistema/nave/boton-info.js?v=10"><\/script><script src="js/sistema/nave/boton-pilotar.js?v=10"><\/script><script src="js/sistema/nave/modo.js?v=10"><\/script><script src="js/sistema/nave/zona-actual.js?v=10"><\/script><script src="js/sistema/nave/movimiento.js?v=10"><\/script><script src="js/sistema/nave/camara.js?v=10"><\/script><script src="js/sistema/nave/hud/elementos.js?v=10"><\/script><script src="js/sistema/nave/hud/sectores.js?v=10"><\/script><script src="js/sistema/nave/hud/datos.js?v=10"><\/script><script src="js/sistema/nave/hud/pestanas.js?v=10"><\/script><script src="js/sistema/nave/hud/cerrar.js?v=10"><\/script><script src="js/sistema/nave/hud/proyectar.js?v=10"><\/script><script src="js/sistema/nave/hud/orbita.js?v=10"><\/script><script src="js/sistema/nave/hud/global.js?v=10"><\/script><script src="js/sistema/nave/hud/pintar.js?v=10"><\/script><script src="js/sistema/nave/bucle.js?v=10"><\/script><script src="js/sistema/nave/iniciar.js?v=10"><\/script>`};
