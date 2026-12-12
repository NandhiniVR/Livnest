/* ===== BRANDS: right-to-left marquee. Logo image if present, otherwise name as text ===== */
(function(){
var track=document.getElementById('brand-track');
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function card(b,hidden){
  var d=document.createElement('div');d.className='glass brand';if(hidden)d.setAttribute('aria-hidden','true');
  var exts=['png','svg','webp'],i=0,img=new Image();
  function wm(){d.innerHTML='<span class="wm">'+esc(b.name)+'</span>'}
  img.alt=b.name+' logo';img.loading='lazy';
  img.onerror=function(){i++;if(i<exts.length)img.src='assets/brands/'+b.file+'.'+exts[i];else wm()};
  img.src='assets/brands/'+b.file+'.'+exts[0];
  d.appendChild(img);return d;
}
/* the list is repeated twice so the loop is seamless (CSS moves the track by exactly half) */
[false,true].forEach(function(h){LIVNEST.brands.forEach(function(b){track.appendChild(card(b,h))})});
})();
