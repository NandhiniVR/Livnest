/* ===== NAV: in-page links scroll by script so they work everywhere (also inside embedded previews) ===== */
(function(){
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
  var id=a.getAttribute('href').slice(1),t=id&&document.getElementById(id);if(!t)return;
  e.preventDefault();
  window.scrollTo({top:Math.max(0,t.getBoundingClientRect().top+window.scrollY-64),behavior:'smooth'});
});
})();
