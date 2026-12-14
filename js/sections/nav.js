/* ===== NAV: in-page links + segmented language toggle (EN | தமிழ்) ===== */
(function(){
var I=LIVNEST.i18n;
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
  var id=a.getAttribute('href').slice(1),t=id&&document.getElementById(id);if(!t)return;
  e.preventDefault();
  window.scrollTo({top:Math.max(0,t.getBoundingClientRect().top+window.scrollY-64),behavior:'smooth'});
});

var segFloat=document.getElementById('lang-float'),segNav=document.getElementById('lang-nav');
var metaDesc=document.querySelector('meta[name="description"]');
function applyStatic(){
  var l=I.get();
  document.title=I.t('pageTitle');
  if(metaDesc)metaDesc.setAttribute('content',I.t('metaDesc'));
  [segFloat,segNav].forEach(function(seg){
    if(!seg)return;
    Array.prototype.forEach.call(seg.querySelectorAll('button[data-lang]'),function(b){
      var on=b.dataset.lang===l;
      b.classList.toggle('on',on);
      b.setAttribute('aria-pressed',on?'true':'false');
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'),function(el){
    el.textContent=I.t(el.dataset.i18n);
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-html]'),function(el){
    el.innerHTML=I.t(el.dataset.i18nHtml);
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-ph]'),function(el){
    el.placeholder=I.t(el.dataset.i18nPh);
  });
}
[segFloat,segNav].forEach(function(seg){
  if(!seg)return;
  seg.addEventListener('click',function(e){
    var b=e.target.closest('button[data-lang]');
    if(b)I.set(b.dataset.lang);
  });
});
I.onChange(applyStatic);
applyStatic();
})();
