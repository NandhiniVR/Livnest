/* ===== PRODUCTS: token search, category/brand filters, paginated grid, multi-size modal, stable slug cart ===== */
(function(){
var D=LIVNEST.data,CATS=D.CATS,FCATS=D.FILTER_CATS,ITEMS=D.ITEMS,A=LIVNEST.art,I=LIVNEST.i18n;
var bySlug={};ITEMS.forEach(function(it){bySlug[it.slug]=it});
var grid=document.getElementById('grid'),count=document.getElementById('count'),qEl=document.getElementById('q');
var moreWrap=document.getElementById('more-wrap'),moreBtn=document.getElementById('more-btn');
var chipsCat=document.getElementById('chips-cat'),chipsBrand=document.getElementById('chips-brand');
var modal=document.getElementById('prod-modal'),pmClose=document.getElementById('pm-close'),pmArt=document.getElementById('pm-art');
var pmBrand=document.getElementById('pm-brand'),pmTitle=document.getElementById('pm-title'),pmCat=document.getElementById('pm-cat');
var pmDesc=document.getElementById('pm-desc'),pmSizesWrap=document.getElementById('pm-sizes-wrap'),pmSizes=document.getElementById('pm-sizes'),pmAdd=document.getElementById('pm-add');
var PAGE=16,shown=PAGE,state={q:'',cat:-1,brand:''};
var activeId=-1;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* Cart entries stored as "slug" or "slug:size" (auto-migrates legacy numeric id keys) */
var sel=[];
try{
  var raw=JSON.parse(localStorage.getItem(LIVNEST.config.storageKey)||'[]');
  if(Array.isArray(raw)){
    raw.forEach(function(v){
      var s=String(v),sep=s.indexOf(':'),head=sep<0?s:s.slice(0,sep),tail=sep<0?'':s.slice(sep+1);
      var it=bySlug[head];
      if(!it&&/^\d+$/.test(head))it=ITEMS[+head];
      if(it){
        var k=tail?it.slug+':'+tail:it.slug;
        if(sel.indexOf(k)<0)sel.push(k);
      }
    });
  }
}catch(e){sel=[]}

function makeKey(id,size){var it=ITEMS[id];return it?(size?it.slug+':'+size:it.slug):''}
function parseKey(k){
  var p=String(k),sep=p.indexOf(':');
  var slug=sep<0?p:p.slice(0,sep),sz=sep<0?'':p.slice(sep+1);
  var it=bySlug[slug];
  return{id:it?it.id:-1,size:sz,item:it};
}
function formatEntry(it,size){
  return it.brand+' — '+it.label+(size?' ('+size+')':'');
}

function cardBtnLabel(it){
  if(it.sizes){
    var picked=LIVNEST.quote.sizesInCart(it.id);
    return picked.length?I.t('inCartChange',{n:picked.length}):I.t('selectSizeAdd');
  }
  return LIVNEST.quote.has(it.id)?I.t('addedToCart'):I.t('addToCart');
}

function syncCardButtons(){
  var btns=grid.querySelectorAll('.add[data-i]');
  for(var i=0;i<btns.length;i++){
    var b=btns[i],it=ITEMS[+b.dataset.i];
    if(!it)continue;
    b.textContent=cardBtnLabel(it);
    b.setAttribute('aria-pressed',LIVNEST.quote.has(it.id)?'true':'false');
  }
}

LIVNEST.quote={
  keys:function(){return sel.slice()},
  entries:function(){
    return sel.map(function(k){
      var p=parseKey(k);
      return p.item?{key:k,id:p.id,size:p.size,item:p.item,text:formatEntry(p.item,p.size)}:null;
    }).filter(Boolean);
  },
  has:function(id,size){
    var it=ITEMS[id];if(!it)return false;
    if(size!==undefined&&size!=='')return sel.indexOf(it.slug+':'+size)>-1;
    var prefix=it.slug+':';
    return sel.some(function(k){return k===it.slug||k.indexOf(prefix)===0});
  },
  sizesInCart:function(id){
    var it=ITEMS[id];if(!it)return [];
    var prefix=it.slug+':',out=[];
    sel.forEach(function(k){if(k.indexOf(prefix)===0)out.push(k.slice(prefix.length))});
    return out;
  },
  toggle:function(id,size){
    var k=makeKey(id,size);if(!k)return;
    var idx=sel.indexOf(k);
    if(idx>-1)sel.splice(idx,1);else sel.push(k);
    save();syncCardButtons();updateModalState();
    LIVNEST.quote.onChange&&LIVNEST.quote.onChange();
  },
  removeKey:function(k){
    var idx=sel.indexOf(String(k));
    if(idx>-1){sel.splice(idx,1);save();syncCardButtons();updateModalState();LIVNEST.quote.onChange&&LIVNEST.quote.onChange()}
  },
  clear:function(){sel=[];save();syncCardButtons();updateModalState();LIVNEST.quote.onChange&&LIVNEST.quote.onChange()},
  onChange:null
};
function save(){try{localStorage.setItem(LIVNEST.config.storageKey,JSON.stringify(sel))}catch(e){}}

function chip(label,val,on){return '<button class="pill'+(on?' on':'')+'" type="button" data-v="'+esc(String(val))+'">'+esc(label)+'</button>'}
function renderChips(){
  chipsCat.innerHTML=chip(I.t('all'),-1,state.cat===-1)+FCATS.map(function(_,i){return chip(I.fcatName(i),i,state.cat===i)}).join('');
  chipsBrand.innerHTML=chip(I.t('allBrands'),'',state.brand==='')+LIVNEST.brands.map(function(b){return chip(b.name,b.name,state.brand===b.name)}).join('');
}
renderChips();
function bind(box,key,num){box.addEventListener('click',function(e){var b=e.target.closest('.pill');if(!b)return;
  state[key]=num?+b.dataset.v:b.dataset.v;shown=PAGE;
  Array.prototype.forEach.call(box.children,function(x){x.classList.toggle('on',x===b)});render()})}
bind(chipsCat,'cat',true);bind(chipsBrand,'brand',false);
qEl.addEventListener('input',function(){state.q=qEl.value.trim().toLowerCase();shown=PAGE;render()});
moreBtn.addEventListener('click',function(){shown+=PAGE;render()});

function sizeSummary(sizes){
  if(!sizes||!sizes.length)return '';
  if(sizes.length<=3)return sizes.map(I.formatSize).join(', ');
  return sizes.length+' '+I.t('sizesWord')+' ('+I.formatSize(sizes[0])+' – '+I.formatSize(sizes[sizes.length-1])+')';
}

function render(){
  var tokens=state.q?state.q.split(/\s+/).filter(Boolean):[];
  var list=ITEMS.filter(function(it){
    if(state.cat>=0&&it.fc!==state.cat)return false;
    if(state.brand&&it.brands.indexOf(state.brand)<0)return false;
    if(!tokens.length)return true;
    var hay=(it.brand+' '+it.name+' '+CATS[it.cat].name+' '+FCATS[it.fc]+' '+I.fcatKw(it.fc)+' '+it.brands.join(' ')+' '+(it.sizes?it.sizes.join(' '):'')).toLowerCase();
    for(var t=0;t<tokens.length;t++){if(hay.indexOf(tokens[t])<0)return false}
    return true;
  });
  var filtering=!!(tokens.length||state.cat>=0||state.brand);
  var visible=list.slice(0,shown);
  count.textContent=I.t(filtering?'countMatch':'countLine',{shown:visible.length,total:list.length});
  if(!list.length){
    moreWrap.hidden=true;
    grid.innerHTML='<div class="glass empty">'+(state.brand?esc(I.t('noMatchBrand',{brand:state.brand})):esc(I.t('noMatch')))+'</div>';return;
  }
  if(list.length>shown){
    moreWrap.hidden=false;
    moreBtn.textContent=I.t('showMore')+' ('+(list.length-shown)+' '+I.t('remaining')+')';
  }else{
    moreWrap.hidden=true;
  }
  grid.innerHTML=visible.map(function(it){
    var inCart=LIVNEST.quote.has(it.id);
    var sizeLine=it.sizes?'<p class="card-sizes"><strong>'+esc(I.t('sizesLabel'))+'</strong> '+esc(sizeSummary(it.sizes))+'</p>':'';
    var media=it.imgs&&it.imgs.length?'<img src="'+esc(it.imgs[0])+'" alt="'+esc(it.brand+' '+it.label)+'" loading="lazy">':A.svg(A.ART[it.art]);
    return '<article class="glass item">'+
      '<div class="card-open" role="button" tabindex="0" data-open="'+it.id+'" aria-label="View description for '+esc(it.brand+' '+it.label)+'">'+
        '<div class="thumb">'+media+'</div>'+
        '<div><span class="card-brand">'+esc(it.brands.join(' · '))+'</span><h4>'+esc(it.label)+'</h4><p class="card-desc">'+esc(I.prodDesc(it))+'</p></div>'+
        sizeLine+
      '</div>'+
      '<button class="add" type="button" data-i="'+it.id+'" aria-pressed="'+inCart+'">'+esc(cardBtnLabel(it))+'</button>'+
    '</article>';
  }).join('');
}

/* Description Modal (multi-size toggle directly on pills) */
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

function renderModalSizes(it){
  if(!it.sizes||!it.sizes.length){
    pmSizesWrap.hidden=true;pmSizes.innerHTML='';return;
  }
  pmSizesWrap.hidden=false;
  pmSizes.innerHTML=it.sizes.map(function(sz){
    var inCart=LIVNEST.quote.has(it.id,sz);
    return '<button type="button" class="sz-pick'+(inCart?' in-cart':'')+'" data-sz="'+esc(sz)+'" aria-pressed="'+(inCart?'true':'false')+'">'+esc(I.formatSize(sz))+'</button>';
  }).join('');
}

function updateModalState(){
  if(activeId<0||!ITEMS[activeId])return;
  var it=ITEMS[activeId];
  if(it.sizes&&it.sizes.length){
    renderModalSizes(it);
    var picked=LIVNEST.quote.sizesInCart(it.id);
    pmAdd.textContent=picked.length?I.t('doneCount',{n:picked.length}):I.t('doneBtn');
    pmAdd.setAttribute('aria-pressed','false');
  }else{
    var on=LIVNEST.quote.has(it.id);
    pmAdd.textContent=on?I.t('removeFromCart'):I.t('addToCart');
    pmAdd.setAttribute('aria-pressed',on?'true':'false');
  }
}

function openModal(id){
  var it=ITEMS[id];if(!it)return;
  activeId=id;
  renderModalMedia(it);
  pmBrand.textContent=it.brands.join(' / ');
  pmTitle.textContent=it.label;
  pmCat.textContent=I.fcatName(it.fc);
  pmDesc.textContent=I.prodDesc(it)||it.desc;
  updateModalState();
  modal.hidden=false;
  pmClose.focus();
}
function closeModal(){modal.hidden=true;activeId=-1}
LIVNEST.openProduct=openModal;

pmSizes.addEventListener('click',function(e){
  var b=e.target.closest('.sz-pick');if(!b||activeId<0)return;
  LIVNEST.quote.toggle(activeId,b.dataset.sz);
});
pmAdd.addEventListener('click',function(){
  if(activeId<0)return;
  var it=ITEMS[activeId];
  if(it.sizes&&it.sizes.length)closeModal();
  else LIVNEST.quote.toggle(activeId,'');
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

I.onChange(function(){renderChips();render();if(activeId>=0&&!modal.hidden)openModal(activeId)});
render();
})();
