/* Lift the floating LINE button above the footer (desktop/tablet only).
   On phones the footer is taller than the screen, so the button simply stays in view. */
(function(){
  var b=document.getElementById('lineFab'),f=document.querySelector('footer');
  if(!b||!f)return;
  var mq=window.matchMedia('(max-width:640px)');
  function lift(){
    if(mq.matches){b.style.bottom='';return;}
    var o=Math.max(0,window.innerHeight-f.getBoundingClientRect().top);
    o=Math.min(o,window.innerHeight-160);
    b.style.bottom=o>0?'calc('+o+'px + 76px + env(safe-area-inset-bottom,0px))':'';
  }
  window.addEventListener('scroll',lift,{passive:true});
  window.addEventListener('resize',lift);
  lift();
})();
