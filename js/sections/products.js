/* ===== PRODUCTS: search + category filter + brand filter + description modal + size-aware cart ===== */
(function(){
var D=LIVNEST.data,CATS=D.CATS,FCATS=D.FILTER_CATS,ITEMS=D.ITEMS,A=LIVNEST.art;
var grid=document.getElementById('grid'),count=document.getElementById('count'),qEl=document.getElementById('q');
var moreWrap=document.getElementById('more-wrap'),moreBtn=document.getElementById('more-btn');
var chipsCat=document.getElementById('chips-cat'),chipsBrand=document.getElementById('chips-brand');
var modal=document.getElementById('prod-modal'),pmClose=document.getElementById('pm-close'),pmArt=document.getElementById('pm-art');
var pmBrand=document.getElementById('pm-brand'),pmTitle=document.getElementById('pm-title'),pmCat=document.getElementById('pm-cat');
var pmDesc=document.getElementById('pm-desc'),pmSizesWrap=document.getElementById('pm-sizes-wrap'),pmSizes=document.getElementById('pm-sizes'),pmAdd=document.getElementById('pm-add');
var PAGE=16,shown=PAGE,state={q:'',cat:-1,brand:''};
var activeId=-1,activeSize='';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* Update hero counts dynamically */
var fp=document.getElementById('fact-prods'),fb=document.getElementById('fact-brands'),fc=document.getElementById('fact-cats');
if(fp)fp.textContent=ITEMS.length;
if(fb)fb.textContent=LIVNEST.brands.length;
if(fc)fc.textContent=CATS.length;

/* Cart entries stored as "id" or "id:size" so multiple sizes of one product can be requested */
var sel=[];
try{
  var raw=JSON.parse(localStorage.getItem(LIVNEST.config.storageKey)||'[]');
  if(Array.isArray(raw)){
    sel=raw.map(function(v){return String(v)}).filter(function(k){
      var idx=parseInt(k.split(':')[0],10);
      return !isNaN(idx)&&ITEMS[idx];
    });
  }
}catch(e){sel=[]}

function makeKey(id,size){return size?id+':'+size:String(id)}
function parseKey(k){
  var p=String(k),sep=p.indexOf(':');
  if(sep<0)return{id:+p,size:''};
  return{id:+p.slice(0,sep),size:p.slice(sep+1)};
}
function formatEntry(id,size){
  var it=ITEMS[id];
  return it.brand+' — '+it.label+(size?' ('+size+')':'');
}

LIVNEST.quote={
  keys:function(){return sel.slice()},
  entries:function(){
    return sel.map(function(k){
      var p=parseKey(k);
      return{key:k,id:p.id,size:p.size,item:ITEMS[p.id],text:formatEntry(p.id,p.size)};
    }).filter(function(e){return !!e.item});
  },
  has:function(id,size){
    if(size!==undefined)return sel.indexOf(makeKey(id,size))>-1;
    var prefix=id+':';
    return sel.some(function(k){return k===String(id)||k.indexOf(prefix)===0});
  },
  sizesInCart:function(id){
    var prefix=id+':',out=[];
    sel.forEach(function(k){if(k.indexOf(prefix)===0)out.push(k.slice(prefix.length))});
    return out;
  },
  toggle:function(id,size){
    var k=makeKey(id,size);
    var idx=sel.indexOf(k);
    if(idx>-1)sel.splice(idx,1);else sel.push(k);
    save();render();updateModalBtn();
    LIVNEST.quote.onChange&&LIVNEST.quote.onChange();
  },
  removeKey:function(k){
    var idx=sel.indexOf(String(k));
    if(idx>-1){sel.splice(idx,1);save();render();updateModalBtn();LIVNEST.quote.onChange&&LIVNEST.quote.onChange()}
  },
  clear:function(){sel=[];save();render();updateModalBtn();LIVNEST.quote.onChange&&LIVNEST.quote.onChange()},
  onChange:null
};
function save(){try{localStorage.setItem(LIVNEST.config.storageKey,JSON.stringify(sel))}catch(e){}}

function chip(label,val,on){return '<button class="pill'+(on?' on':'')+'" type="button" data-v="'+esc(String(val))+'">'+esc(label)+'</button>'}
chipsCat.innerHTML=chip('All',-1,true)+FCATS.map(function(c,i){return chip(c,i)}).join('');
chipsBrand.innerHTML=chip('All brands','',true)+LIVNEST.brands.map(function(b){return chip(b.name,b.name)}).join('');
function bind(box,key,num){box.addEventListener('click',function(e){var b=e.target.closest('.pill');if(!b)return;
  state[key]=num?+b.dataset.v:b.dataset.v;shown=PAGE;
  Array.prototype.forEach.call(box.children,function(x){x.classList.toggle('on',x===b)});render()})}
bind(chipsCat,'cat',true);bind(chipsBrand,'brand',false);
qEl.addEventListener('input',function(){state.q=qEl.value.trim().toLowerCase();shown=PAGE;render()});
moreBtn.addEventListener('click',function(){shown+=PAGE;render()});

function sizeSummary(sizes){
  if(!sizes||!sizes.length)return '';
  if(sizes.length<=3)return sizes.join(', ');
  return sizes.length+' sizes ('+sizes[0]+' – '+sizes[sizes.length-1]+')';
}

function render(){
  var list=ITEMS.filter(function(it){
    if(state.cat>=0&&it.fc!==state.cat)return false;
    if(state.brand&&it.brands.indexOf(state.brand)<0)return false;
    if(!state.q)return true;
    var hay=(it.brand+' '+it.name+' '+CATS[it.cat].name+' '+FCATS[it.fc]+' '+it.brands.join(' ')+' '+(it.sizes?it.sizes.join(' '):'')).toLowerCase();
    return hay.indexOf(state.q)>-1;
  });
  var filtering=!!(state.q||state.cat>=0||state.brand);
  var visible=filtering?list:list.slice(0,shown);
  count.textContent='Showing '+visible.length+' of '+list.length+(filtering?' matching products':' products');
  if(!list.length){
    moreWrap.hidden=true;
    grid.innerHTML='<div class="glass empty">'+(state.brand?'No '+esc(state.brand)+' product matches these filters. Ask us in store, we may have it.':'No product matches that. Try a shorter word like "cooker" or "flask".')+'</div>';return;
  }
  if(!filtering&&list.length>shown){
    moreWrap.hidden=false;
    moreBtn.textContent='Show more products ('+(list.length-shown)+' remaining)';
  }else{
    moreWrap.hidden=true;
  }
  grid.innerHTML=visible.map(function(it){
    var inCart=LIVNEST.quote.has(it.id);
    var sizeLine=it.sizes?'<p class="card-sizes"><strong>Sizes:</strong> '+esc(sizeSummary(it.sizes))+'</p>':'';
    var btnLabel;
    if(it.sizes){
      var picked=LIVNEST.quote.sizesInCart(it.id);
      btnLabel=picked.length?'In cart ('+picked.length+') — Change size':'Select size & add';
    }else{
      btnLabel=inCart?'Added to cart':'Add to cart';
    }
    var media=it.imgs&&it.imgs.length?'<img src="'+esc(it.imgs[0])+'" alt="'+esc(it.brand+' '+it.label)+'" loading="lazy">':A.svg(A.ART[it.art]);
    return '<article class="glass item">'+
      '<div class="card-open" role="button" tabindex="0" data-open="'+it.id+'" aria-label="View description for '+esc(it.brand+' '+it.label)+'">'+
        '<div class="thumb">'+media+'</div>'+
        '<div><span class="card-brand">'+esc(it.brands.join(' · '))+'</span><h4>'+esc(it.label)+'</h4></div>'+
        sizeLine+
      '</div>'+
      '<button class="add" type="button" data-i="'+it.id+'" aria-pressed="'+inCart+'">'+esc(btnLabel)+'</button>'+
    '</article>';
  }).join('');
}

/* Description Modal */
function renderModalSizes(it){
  if(!it.sizes||!it.sizes.length){
    pmSizesWrap.hidden=true;pmSizes.innerHTML='';activeSize='';return;
  }
  pmSizesWrap.hidden=false;
  if(it.sizes.indexOf(activeSize)<0)activeSize=it.sizes[0];
  pmSizes.innerHTML=it.sizes.map(function(sz){
    var on=sz===activeSize,inCart=LIVNEST.quote.has(it.id,sz);
    return '<button type="button" class="sz-pick'+(on?' on':'')+(inCart?' in-cart':'')+'" data-sz="'+esc(sz)+'">'+esc(sz)+'</button>';
  }).join('');
}
function updateModalBtn(){
  if(activeId<0||!ITEMS[activeId])return;
  var it=ITEMS[activeId],sz=it.sizes?activeSize:'';
  var on=LIVNEST.quote.has(it.id,sz);
  pmAdd.textContent=on?(sz?'Remove ('+sz+') from cart':'Remove from cart'):(sz?'Add '+sz+' to cart':'Add to cart');
  pmAdd.setAttribute('aria-pressed',on?'true':'false');
  if(it.sizes)renderModalSizes(it);
}
function renderModalMedia(it){
  if(it.imgs&&it.imgs.length>1){
    var slides=it.imgs.map(function(src,idx){
      return '<div class="pm-slide"><img src="'+esc(src)+'" alt="'+esc(it.brand+' '+it.label)+' view '+(idx+1)+'"></div>';
    }).join('');
    var dots=it.imgs.map(function(_,idx){
      return '<button type="button" class="pm-dot'+(idx===0?' on':'')+'" data-slide="'+idx+'" aria-label="View photo '+(idx+1)+'"></button>';
    }).join('');
    pmArt.innerHTML='<div class="pm-track" id="pm-track">'+slides+'</div>'+
      '<button type="button" class="pm-nav pm-prev" aria-label="Previous photo">&#8249;</button>'+
      '<button type="button" class="pm-nav pm-next" aria-label="Next photo">&#8250;</button>'+
      '<div class="pm-dots">'+dots+'</div>';
    var track=document.getElementById('pm-track'),dotEls=pmArt.querySelectorAll('.pm-dot');
    function go(idx){
      var n=it.imgs.length,k=((idx%n)+n)%n;
      track.scrollTo({left:k*track.clientWidth,behavior:'smooth'});
    }
    pmArt.querySelector('.pm-prev').addEventListener('click',function(){
      var cur=Math.round(track.scrollLeft/Math.max(1,track.clientWidth));go(cur-1);
    });
    pmArt.querySelector('.pm-next').addEventListener('click',function(){
      var cur=Math.round(track.scrollLeft/Math.max(1,track.clientWidth));go(cur+1);
    });
    pmArt.querySelector('.pm-dots').addEventListener('click',function(e){
      var d=e.target.closest('.pm-dot');if(d)go(+d.dataset.slide);
    });
    track.addEventListener('scroll',function(){
      var cur=Math.round(track.scrollLeft/Math.max(1,track.clientWidth));
      Array.prototype.forEach.call(dotEls,function(d,i){d.classList.toggle('on',i===cur)});
    },{passive:true});
  }else if(it.imgs&&it.imgs.length===1){
    pmArt.innerHTML='<div class="pm-single"><img src="'+esc(it.imgs[0])+'" alt="'+esc(it.brand+' '+it.label)+'"></div>';
  }else{
    pmArt.innerHTML='<div class="pm-single">'+A.svg(A.ART[it.art])+'</div>';
  }
}
function openModal(id){
  var it=ITEMS[id];if(!it)return;
  activeId=id;
  activeSize=it.sizes?(LIVNEST.quote.sizesInCart(id)[0]||it.sizes[0]):'';
  renderModalMedia(it);
  pmBrand.textContent=it.brands.join(' / ');
  pmTitle.textContent=it.label;
  pmCat.textContent=FCATS[it.fc];
  pmDesc.textContent=it.desc||'Quality kitchen product from '+it.brand+'.';
  renderModalSizes(it);
  updateModalBtn();
  modal.hidden=false;
  pmClose.focus();
}
function closeModal(){modal.hidden=true;activeId=-1}

pmSizes.addEventListener('click',function(e){
  var b=e.target.closest('.sz-pick');if(!b)return;
  activeSize=b.dataset.sz;
  updateModalBtn();
});
pmAdd.addEventListener('click',function(){
  if(activeId<0)return;
  var it=ITEMS[activeId];
  LIVNEST.quote.toggle(activeId,it.sizes?activeSize:'');
});
pmClose.addEventListener('click',closeModal);
modal.addEventListener('click',function(e){if(e.target===modal)closeModal()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!modal.hidden)closeModal()});

grid.addEventListener('click',function(e){
  var b=e.target.closest('.add');
  if(b){
    var id=+b.dataset.i,it=ITEMS[id];
    if(it&&it.sizes)openModal(id);
    else LIVNEST.quote.toggle(id,'');
    return;
  }
  var card=e.target.closest('.card-open');
  if(card)openModal(+card.dataset.open);
});
grid.addEventListener('keydown',function(e){
  if(e.key==='Enter'||e.key===' '){
    var card=e.target.closest('.card-open');
    if(card){e.preventDefault();openModal(+card.dataset.open)}
  }
});

render();
})();
