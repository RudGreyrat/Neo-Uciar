const marcaPausa=()=>$('pausa').setAttribute('aria-pressed',pausa);
$('pausa').onclick=()=>{pausa=!pausa;marcaPausa()};marcaPausa();
