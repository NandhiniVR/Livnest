/* ===== QUOTATION: builds the message, then sends via Email (/api/quote) or WhatsApp ===== */
(function(){
var C=LIVNEST.config,ITEMS=LIVNEST.data.ITEMS,Q=LIVNEST.quote;
function $(id){return document.getElementById(id)}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var form=$('quote-form'),list=$('q-list'),sub=$('q-sub'),msg=$('f-msg'),nm=$('f-name'),ph=$('f-phone'),em=$('f-email'),status=$('status'),sendEmail=$('send-email'),sendWa=$('send-wa');
var dirty=false;   /* true once the customer edits the message by hand */
$('c-phone').textContent='Phone / WhatsApp: '+C.phoneDisplay;$('c-mail').textContent=C.email;

function buildMsg(){
  var entries=Q.entries();
  var t='Hello LIVNEST,\n\nI would like a quotation for these items:\n';
  t+=entries.length?entries.map(function(e,n){return (n+1)+'. '+e.text}).join('\n'):'(no items selected yet)';
  t+='\n\nName: '+(nm.value.trim()||'-')+'\nPhone: '+(ph.value.trim()||'-');
  if(em.value.trim())t+='\nEmail: '+em.value.trim();
  return t+'\n\nPlease share availability and prices. Thank you.';
}
function refresh(){
  var entries=Q.entries();
  list.innerHTML=entries.map(function(e){return '<li><span>'+esc(e.text)+'</span><button type="button" data-k="'+esc(e.key)+'" aria-label="Remove '+esc(e.text)+'">Remove</button></li>'}).join('');
  sub.textContent=entries.length?entries.length+(entries.length===1?' product selected.':' products selected.'):'Nothing added yet.';
  document.getElementById('navcount').textContent=entries.length;
  if(!dirty)msg.value=buildMsg();
}
Q.onChange=refresh;
list.addEventListener('click',function(e){var b=e.target.closest('button');if(b)Q.removeKey(b.dataset.k)});
[nm,ph,em].forEach(function(el){['input','change'].forEach(function(ev){el.addEventListener(ev,function(){if(!dirty)msg.value=buildMsg();el.classList.remove('bad');$('e-'+el.id.slice(2)).textContent=''})})});
msg.addEventListener('input',function(){dirty=true});
$('clear').addEventListener('click',function(){dirty=false;Q.clear();status.className='status'});

function show(html){status.innerHTML=html;status.className='status show'}
function validate(){
  var ok=true;
  function bad(el,m){el.classList.add('bad');$('e-'+el.id.slice(2)).textContent=m;ok=false}
  if(nm.value.trim().length<2)bad(nm,'Please enter your name.');
  var digits=ph.value.replace(/\D/g,'');
  if(digits.length<10||digits.length>13)bad(ph,'Enter a 10 digit phone number.');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value.trim()))bad(em,'Please enter a valid email address.');
  return ok;
}
function timeout(ms){return new Promise(function(_,r){setTimeout(function(){r(new Error('timeout'))},ms)})}

function ready(){
  if(!Q.entries().length){show('Please add at least one product from the list above.');return false}
  return validate();
}
function syncContact(text){
  var n=nm.value.trim(),p=ph.value.trim(),e=em.value.trim();
  var block='Name: '+n+'\nPhone: '+p+'\nEmail: '+e;
  if(/Name:\s*[^\r\n]*\r?\nPhone:\s*[^\r\n]*(?:\r?\nEmail:\s*[^\r\n]*)?/i.test(text)){
    return text.replace(/Name:\s*[^\r\n]*\r?\nPhone:\s*[^\r\n]*(?:\r?\nEmail:\s*[^\r\n]*)?/i,block);
  }
  return text+'\n\n'+block;
}
function getPayload(){
  var text=syncContact(msg.value.trim()||buildMsg());
  return{
    text:text,
    subj:'Quotation request from '+nm.value.trim(),
    wa:'https://wa.me/'+C.phoneIntl+'?text='+encodeURIComponent(text)
  };
}

sendWa.addEventListener('click',function(){
  if(!ready())return;
  var d=getPayload(),win=null;
  try{win=window.open(d.wa,'_blank','noopener')}catch(err){}
  if(win){
    show('<b>WhatsApp opened.</b> Tap send in WhatsApp to send your quotation to '+C.phoneDisplay+'.');
  }else{
    show('Pop-up was blocked. <a href="'+d.wa+'" target="_blank" rel="noopener">Open WhatsApp</a> to send your quotation to '+C.phoneDisplay+'.');
  }
});

form.addEventListener('submit',function(e){
  e.preventDefault();
  if(!ready())return;
  var d=getPayload();
  var mailto='mailto:'+C.email+'?subject='+encodeURIComponent(d.subj)+'&body='+encodeURIComponent(d.text);
  var gmail='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(C.email)+'&su='+encodeURIComponent(d.subj)+'&body='+encodeURIComponent(d.text);
  var drafts='<a href="'+mailto+'">Open Email Draft</a> &middot; <a href="'+gmail+'" target="_blank" rel="noopener">Gmail Draft</a>';
  if(window.location.protocol==='file:'){
    show('Automatic email only works when hosted on a web server (not a local file). Your draft is ready to confirm and send: '+drafts+'.');
    return;
  }
  sendEmail.disabled=true;sendEmail.textContent='Sending...';
  var payload={name:nm.value.trim(),phone:ph.value.trim(),email:em.value.trim(),message:d.text};
  Promise.race([
    fetch(C.emailEndpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)}).then(function(r){
      return r.json().catch(function(){return {}}).then(function(res){
        if(!r.ok||!res||(res.success!==true&&res.success!=='true'))throw new Error((res&&res.message)||('http '+r.status));
        return res;
      });
    }),
    timeout(12000)
  ]).then(function(){
    show('<b>Quotation sent.</b> Your request was emailed to LIVNEST.');
  }).catch(function(){
    show('We could not send the email automatically from here. Your draft is ready to confirm and send: '+drafts+'.');
  }).then(function(){sendEmail.disabled=false;sendEmail.textContent='Send via Email'});
});
refresh();
})();
