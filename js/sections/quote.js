/* ===== QUOTATION: builds the message, then sends it =====
   1. Emails livnestsrgm@gmail.com automatically (FormSubmit service, see config.js)
   2. Opens WhatsApp to 99441 99970 with the same message ready to send
   A website cannot send SMS or WhatsApp silently without a paid messaging service, so WhatsApp opens pre-filled. */
(function(){
var C=LIVNEST.config,ITEMS=LIVNEST.data.ITEMS,Q=LIVNEST.quote;
function $(id){return document.getElementById(id)}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var form=$('quote-form'),list=$('q-list'),sub=$('q-sub'),msg=$('f-msg'),nm=$('f-name'),ph=$('f-phone'),em=$('f-email'),status=$('status'),send=$('send');
var dirty=false;   /* true once the customer edits the message by hand */
$('c-phone').textContent='Phone / WhatsApp: '+C.phoneDisplay;$('c-mail').textContent=C.email;

function buildMsg(){
  var ids=Q.ids();
  var t='Hello LIVNEST,\n\nI would like a quotation for these items:\n';
  t+=ids.length?ids.map(function(i,n){return (n+1)+'. '+ITEMS[i].name}).join('\n'):'(no items selected yet)';
  t+='\n\nName: '+(nm.value.trim()||'-')+'\nPhone: '+(ph.value.trim()||'-');
  if(em.value.trim())t+='\nEmail: '+em.value.trim();
  return t+'\n\nPlease share availability and prices. Thank you.';
}
function refresh(){
  var ids=Q.ids();
  list.innerHTML=ids.map(function(i){return '<li><span>'+esc(ITEMS[i].name)+'</span><button type="button" data-r="'+i+'" aria-label="Remove '+esc(ITEMS[i].name)+'">Remove</button></li>'}).join('');
  sub.textContent=ids.length?ids.length+(ids.length===1?' product selected.':' products selected.'):'Nothing added yet.';
  document.getElementById('navcount').textContent=ids.length;
  if(!dirty)msg.value=buildMsg();
}
Q.onChange=refresh;
list.addEventListener('click',function(e){var b=e.target.closest('button');if(b)Q.toggle(+b.dataset.r)});
[nm,ph,em].forEach(function(el){el.addEventListener('input',function(){if(!dirty)msg.value=buildMsg();el.classList.remove('bad');$('e-'+el.id.slice(2)).textContent=''})});
msg.addEventListener('input',function(){dirty=true});
$('clear').addEventListener('click',function(){dirty=false;Q.clear();status.className='status'});

function show(html){status.innerHTML=html;status.className='status show'}
function validate(){
  var ok=true;
  function bad(el,m){el.classList.add('bad');$('e-'+el.id.slice(2)).textContent=m;ok=false}
  if(nm.value.trim().length<2)bad(nm,'Please enter your name.');
  var digits=ph.value.replace(/\D/g,'');
  if(digits.length<10||digits.length>13)bad(ph,'Enter a 10 digit phone number.');
  if(em.value.trim()&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value.trim()))bad(em,'That email does not look right.');
  return ok;
}
function timeout(ms){return new Promise(function(_,r){setTimeout(function(){r(new Error('timeout'))},ms)})}

form.addEventListener('submit',function(e){
  e.preventDefault();
  if(!Q.ids().length){show('Please add at least one product from the list above.');return}
  if(!validate())return;
  var text=msg.value.trim()||buildMsg();
  var subj='Quotation request from '+nm.value.trim();
  var wa='https://wa.me/'+C.phoneIntl+'?text='+encodeURIComponent(text);
  var mailto='mailto:'+C.email+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(text);
  var gmail='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(C.email)+'&su='+encodeURIComponent(subj)+'&body='+encodeURIComponent(text);
  /* open WhatsApp straight away (browsers only allow this inside the click) */
  var win=null;try{win=window.open(wa,'_blank','noopener')}catch(err){}
  var drafts='<a href="'+mailto+'">Open Email Draft</a> &middot; <a href="'+gmail+'" target="_blank" rel="noopener">Gmail Draft</a> &middot; <a href="'+wa+'" target="_blank" rel="noopener">WhatsApp '+C.phoneDisplay+'</a>';
  if(window.location.protocol==='file:'){
    show('Automatic email only works when hosted on a web server (not a local file). Your draft is ready to confirm and send: '+drafts+'.');
    return;
  }
  send.disabled=true;send.textContent='Sending...';
  var payload={name:nm.value.trim(),phone:ph.value.trim(),message:text,
    _subject:'LIVNEST '+subj,_template:'table',_captcha:'false'};
  if(em.value.trim()){payload.email=em.value.trim();payload._replyto=em.value.trim()}
  Promise.race([
    fetch(C.emailEndpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)}).then(function(r){
      return r.json().catch(function(){return {}}).then(function(d){
        if(!r.ok||!d||(d.success!==true&&d.success!=='true'))throw new Error((d&&d.message)||('http '+r.status));
        return d;
      });
    }),
    timeout(12000)
  ]).then(function(){
    show('<b>Quotation sent.</b> Your request was emailed to LIVNEST. '+(win?'WhatsApp is open with the same message. Tap send there to also reach us on '+C.phoneDisplay+'.':'<a href="'+wa+'" target="_blank" rel="noopener">Open WhatsApp</a> to also send it to '+C.phoneDisplay+'.'));
  }).catch(function(err){
    var m=err&&err.message?String(err.message):'';
    var hint=/activat/i.test(m)?' (Check '+esc(C.email)+' for the one-time FormSubmit activation email.)':'';
    show('We could not send the email automatically'+hint+' Your draft is ready to confirm and send: '+drafts+'.');
  }).then(function(){send.disabled=false;send.textContent='Send quotation request'});
});
refresh();
})();
