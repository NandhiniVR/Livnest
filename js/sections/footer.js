/* ===== FOOTER: live Open pill, scroll reveal, WhatsApp ring stop, back-to-top progress ring ===== */
(function(){
var I=LIVNEST.i18n;
var openPill=document.getElementById('open-pill');
var footer=document.getElementById('site-footer');
var sendWa=document.getElementById('send-wa');
var toTop=document.getElementById('to-top'),ttRing=document.getElementById('tt-ring');
var CIRC=2*Math.PI*19;

function updateOpenPill(){
  if(!openPill)return;
  /* Compute current IST time (UTC+5:30) */
  var now=new Date();
  var utc=now.getTime()+now.getTimezoneOffset()*60000;
  var ist=new Date(utc+330*60000);
  var mins=ist.getHours()*60+ist.getMinutes();
  var isOpen=mins>=9*60+30&&mins<20*60+30;
  openPill.classList.toggle('closed',!isOpen);
  openPill.textContent=I.t(isOpen?'openNow':'closedNow');
}
updateOpenPill();
setInterval(updateOpenPill,60000);
I.onChange(function(){
  updateOpenPill();
  if(toTop)toTop.setAttribute('aria-label',I.t('backToTop'));
});

if(sendWa){
  sendWa.addEventListener('click',function(){sendWa.classList.add('tapped')},{once:true});
}

if(footer){
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){if(e.isIntersecting){footer.classList.add('in');io.disconnect()}});
    },{threshold:0.12});
    io.observe(footer);
  }else{
    footer.classList.add('in');
  }
}

if(toTop&&ttRing){
  function onScroll(){
    var sy=window.scrollY||0,max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
    var p=Math.min(1,Math.max(0,sy/max));
    ttRing.style.strokeDashoffset=(CIRC*(1-p)).toFixed(2);
    toTop.classList.toggle('show',sy>320);
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  toTop.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
  onScroll();
}
})();
