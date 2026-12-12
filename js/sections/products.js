/* ===== PRODUCTS: search + category filter + brand filter + "add to quotation" =====
   Selected product ids are shared with the quotation section through LIVNEST.quote */
(function(){
var D=LIVNEST.data,CATS=D.CATS,ITEMS=D.ITEMS,A=LIVNEST.art;
var grid=document.getElementById('grid'),count=document.getElementById('count'),qEl=document.getElementById('q');
var chipsCat=document.getElementById('chips-cat'),chipsBrand=document.getElementById('chips-brand');
var state={q:'',cat:-1,brand:''};
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* shared selection (saved in the browser so it survives a refresh) */
var sel=[];
try{sel=JSON.parse(localStorage.getItem(LIVNEST.config.storageKey)||'[]').filter(function(i){return ITEMS[i]})}catch(e){sel=[]}
LIVNEST.quote={
  ids:function(){return sel.slice()},
  has:function(i){return sel.indexOf(i)>-1},
  toggle:function(i){var k=sel.indexOf(i);if(k>-1)sel.splice(k,1);else sel.push(i);save();render();LIVNEST.quote.onChange&&LIVNEST.quote.onChange()},
  clear:function(){sel=[];save();render();LIVNEST.quote.onChange&&LIVNEST.quote.onChange()},
  onChange:null
};
function save(){try{localStorage.setItem(LIVNEST.config.storageKey,JSON.stringify(sel))}catch(e){}}

function chip(label,val,on){return '<button class="pill'+(on?' on':'')+'" type="button" data-v="'+esc(String(val))+'">'+esc(label)+'</button>'}
chipsCat.innerHTML=chip('All',-1,true)+CATS.map(function(c,i){return chip(c.name,i)}).join('');
chipsBrand.innerHTML=chip('All brands','',true)+LIVNEST.brands.map(function(b){return chip(b.name,b.name)}).join('');
function bind(box,key,num){box.addEventListener('click',function(e){var b=e.target.closest('.pill');if(!b)return;
  state[key]=num?+b.dataset.v:b.dataset.v;
  Array.prototype.forEach.call(box.children,function(x){x.classList.toggle('on',x===b)});render()})}
bind(chipsCat,'cat',true);bind(chipsBrand,'brand',false);
qEl.addEventListener('input',function(){state.q=qEl.value.trim().toLowerCase();render()});

function render(){
  var list=ITEMS.filter(function(it){
    if(state.cat>=0&&it.cat!==state.cat)return false;
    if(state.brand&&it.brands.indexOf(state.brand)<0)return false;
    if(!state.q)return true;
    return (it.name+' '+CATS[it.cat].name+' '+it.brands.join(' ')).toLowerCase().indexOf(state.q)>-1});
  count.textContent='Showing '+list.length+' of '+ITEMS.length+' products';
  if(!list.length){
    grid.innerHTML='<div class="glass empty">'+(state.brand?'No '+esc(state.brand)+' product matches these filters. Ask us in store, we may have it.':'No product matches that. Try a shorter word like "pan" or "steel".')+'</div>';return}
  grid.innerHTML=list.map(function(it){var on=LIVNEST.quote.has(it.id);
    var tags=it.brands.map(function(b){return '<span>'+esc(b)+'</span>'}).join('')+(it.sizes?'<span class="sz">Different sizes</span>':'');
    return '<article class="glass item"><div class="thumb">'+A.svg(A.ART[it.id])+'</div><div><h4>'+esc(it.label)+'</h4><span class="cat">'+esc(CATS[it.cat].name)+'</span>'+(tags?'<div class="tags">'+tags+'</div>':'')+'</div>'+
      '<button class="add" type="button" data-i="'+it.id+'" aria-pressed="'+on+'">'+(on?'Added to quotation':'Add to quotation')+'</button></article>'}).join('');
}
grid.addEventListener('click',function(e){var b=e.target.closest('.add');if(b)LIVNEST.quote.toggle(+b.dataset.i)});
render();
})();
