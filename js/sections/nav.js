/* ===== NAV: in-page links + language toggle (EN / தமிழ்) ===== */
(function(){
var I=LIVNEST.i18n;
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
  var id=a.getAttribute('href').slice(1),t=id&&document.getElementById(id);if(!t)return;
  e.preventDefault();
  window.scrollTo({top:Math.max(0,t.getBoundingClientRect().top+window.scrollY-64),behavior:'smooth'});
});

var btnFloat=document.getElementById('lang-float'),btnNav=document.getElementById('lang-nav');
function applyStatic(){
  var l=I.get(),lbl=l==='en'?'தமிழ்':'EN',aria=l==='en'?'Switch language to Tamil':'Switch language to English';
  [btnFloat,btnNav].forEach(function(b){if(b){b.textContent=lbl;b.setAttribute('aria-label',aria)}});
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
[btnFloat,btnNav].forEach(function(b){if(b)b.addEventListener('click',I.toggle)});
I.onChange(applyStatic);
applyStatic();
})();
