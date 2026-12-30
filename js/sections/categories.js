/* ===== CATEGORIES: scroll-driven showcase. Panels on the left, active item stage on the right ===== */
(function(){
var D=LIVNEST.data,CATS=D.CATS,ITEMS=D.ITEMS,A=LIVNEST.art,I=LIVNEST.i18n;
var panels=document.getElementById('panels'),stage=document.getElementById('stage'),curItem=-1,curCat=-1;
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

function renderStage(i){
  var it=ITEMS[i];if(!it)return;
  var media=it.imgs&&it.imgs.length?'<img src="'+esc(it.imgs[0])+'" alt="'+esc(it.brand+' '+it.label)+'">':A.svg(A.ART[it.art]);
  stage.innerHTML='<div class="layer on" data-i="'+it.id+'">'+media+'<div class="cap"><small>'+esc(I.catName(it.cat))+'</small><strong>'+esc(it.brand+' — '+it.label)+'</strong></div></div>';
}

function build(){
  panels.innerHTML='';
  CATS.forEach(function(c,ci){
    var catItems=ITEMS.filter(function(it){return it.cat===ci});
    var pills=catItems.slice(0,6).map(function(it){
      return '<li><button class="pill" type="button" data-i="'+it.id+'">'+esc(it.label)+'</button></li>'}).join('');
    panels.insertAdjacentHTML('beforeend','<div class="panel" data-c="'+ci+'"><div class="glass"><p class="eyebrow">'+esc(I.t('catLabel'))+' '+(ci+1)+' '+esc(I.t('catOf'))+' '+CATS.length+'</p><h3>'+esc(I.catName(ci))+'</h3><p class="desc">'+esc(I.catDesc(ci))+'</p><ul class="pills">'+pills+'</ul></div></div>');
  });
  var prevC=curCat,prevI=curItem;curCat=-1;curItem=-1;
  if(prevC>=0){
    Array.prototype.forEach.call(panels.children,function(p){p.classList.toggle('on',+p.dataset.c===prevC)});
    curCat=prevC;
  }
  if(prevI>=0)setItem(prevI);
}
function setItem(i){
  if(i===curItem)return;curItem=i;
  renderStage(i);
  Array.prototype.forEach.call(panels.querySelectorAll('.pill'),function(p){p.classList.toggle('on',+p.dataset.i===i)});
}
function setCat(c){
  if(c===curCat)return;curCat=c;
  Array.prototype.forEach.call(panels.children,function(p){p.classList.toggle('on',+p.dataset.c===c)});
  setItem(ITEMS.filter(function(it){return it.cat===c})[0].id);
}
['mouseover','focusin'].forEach(function(ev){panels.addEventListener(ev,function(e){var b=e.target.closest('.pill');if(b)setItem(+b.dataset.i)})});
panels.addEventListener('click',function(e){var b=e.target.closest('.pill');if(b){setItem(+b.dataset.i);if(LIVNEST.openProduct)LIVNEST.openProduct(+b.dataset.i)}});
stage.addEventListener('click',function(){if(curItem>=0&&LIVNEST.openProduct)LIVNEST.openProduct(curItem)});
var tick=false;
function pick(){tick=false;var mid=innerHeight*(innerWidth<=900?.68:.5),best=0,bd=1e9;
  Array.prototype.forEach.call(panels.children,function(p,i){var r=p.getBoundingClientRect(),d=Math.abs((r.top+r.bottom)/2-mid);if(d<bd){bd=d;best=i}});
  setCat(best)}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(pick)}},{passive:true});
addEventListener('resize',pick);
I.onChange(build);
build();pick();
})();
