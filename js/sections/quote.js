/* ===== QUOTATION: builds the message, then sends via Email (/api/quote) or WhatsApp ===== */
(function(){
var C=LIVNEST.config,ITEMS=LIVNEST.data.ITEMS,Q=LIVNEST.quote,I=LIVNEST.i18n;
function $(id){return document.getElementById(id)}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var form=$('quote-form'),list=$('q-list'),sub=$('q-sub'),msg=$('f-msg'),nm=$('f-name'),ph=$('f-phone'),em=$('f-email'),status=$('status'),sendEmail=$('send-email'),sendWa=$('send-wa');
var dirty=false;   /* true once the customer edits the message by hand */
function setContactLine(){$('c-phone').textContent=I.t('phoneWa')+' '+C.phoneDisplay;$('c-mail').textContent=C.email}
setContactLine();

function itemsText(){
  var entries=Q.entries();
  return entries.length?entries.map(function(e,n){
    var sz=e.size?I.formatSize(e.size):'';
    return (n+1)+'. '+e.item.brand+' — '+e.item.label+(sz?' ('+sz+')':'');
  }).join('\n'):I.t('msgEmpty');
}
function buildMsg(){
  var t=I.t('msgIntro')+'\n'+itemsText();
  t+='\n\n'+I.t('msgName')+': '+(nm.value.trim()||'-')+'\n'+I.t('msgPhone')+': '+(ph.value.trim()||'-');
  if(em.value.trim())t+='\n'+I.t('msgEmail')+': '+em.value.trim();
  return t+'\n\n'+I.t('msgOutro');
}
function syncItems(text){
  var block=itemsText();
  var re=/((?:I would like a quotation for these items:|கீழே உள்ள பொருட்களுக்கு விலை விவரம் வேண்டும்:)\s*\r?\n)([\s\S]*?)(\r?\n\r?\n(?:Name|பெயர்):)/i;
  if(re.test(text))return text.replace(re,'$1'+block+'$3');
  return block+'\n\n'+text;
}
function refresh(){
  var entries=Q.entries();
  list.innerHTML=entries.map(function(e){return '<li><span>'+esc(e.text)+'</span><button type="button" data-k="'+esc(e.key)+'" aria-label="'+esc(I.t('removeBtn')+' '+e.text)+'">'+esc(I.t('removeBtn'))+'</button></li>'}).join('');
  sub.textContent=entries.length?(entries.length===1?I.t('oneSelected'):I.t('manySelected',{n:entries.length})):I.t('nothingAdded');
  document.getElementById('navcount').textContent=entries.length;
  msg.value=dirty?syncItems(msg.value):buildMsg();
}
Q.onChange=refresh;
list.addEventListener('click',function(e){var b=e.target.closest('button');if(b)Q.removeKey(b.dataset.k)});
[nm,ph,em].forEach(function(el){['input','change'].forEach(function(ev){el.addEventListener(ev,function(){if(!dirty)msg.value=buildMsg();el.classList.remove('bad');$('e-'+el.id.slice(2)).textContent='';if(status.classList.contains('warn'))status.className='status'})})});
msg.addEventListener('input',function(){dirty=true});
$('clear').addEventListener('click',function(){dirty=false;Q.clear();status.className='status'});

function show(html,isWarn){status.innerHTML=html;status.className='status show'+(isWarn?' warn':'')}
function validate(){
  var ok=true,errs=[],firstBad=null;
  function bad(el,m){el.classList.add('bad');$('e-'+el.id.slice(2)).textContent=m;errs.push(m);if(!firstBad)firstBad=el;ok=false}
  if(nm.value.trim().length<2)bad(nm,I.t('errName'));
  var digits=ph.value.replace(/\D/g,'');
  if(digits.length<10||digits.length>13)bad(ph,I.t('errPhone'));
  if(em.value.trim()&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value.trim()))bad(em,I.t('errEmail'));
  if(!ok){
    show(esc(I.t('errSummary',{fields:errs.join(' ')})),true);
    if(firstBad)firstBad.focus();
  }
  return ok;
}
function timeout(ms){return new Promise(function(_,r){setTimeout(function(){r(new Error('timeout'))},ms)})}

function ready(){
  if(!Q.entries().length){show(I.t('errNeedItem'),true);return false}
  return validate();
}
function syncContact(text){
  var n=nm.value.trim(),p=ph.value.trim(),e=em.value.trim();
  var block=I.t('msgName')+': '+n+'\n'+I.t('msgPhone')+': '+p+(e?'\n'+I.t('msgEmail')+': '+e:'');
  var re=/(?:Name|பெயர்):\s*[^\r\n]*\r?\n(?:Phone|தொலைபேசி):\s*[^\r\n]*(?:\r?\n(?:Email|மின்னஞ்சல்):\s*[^\r\n]*)?/i;
  if(re.test(text))return text.replace(re,block);
  return text+'\n\n'+block;
}
function getPayload(){
  var text=syncContact(syncItems(msg.value.trim()||buildMsg()));
  return{
    text:text,
    subj:I.t('msgSubj')+nm.value.trim(),
    wa:'https://wa.me/'+C.phoneIntl+'?text='+encodeURIComponent(text)
  };
}

sendWa.addEventListener('click',function(){
  if(!ready())return;
  var d=getPayload();
  try{window.open(d.wa,'_blank')}catch(err){}
  show(I.t('waOpened',{wa:d.wa,phone:C.phoneDisplay}));
});

form.addEventListener('submit',function(e){
  e.preventDefault();
  if(!ready())return;
  var d=getPayload();
  var mailto='mailto:'+C.email+'?subject='+encodeURIComponent(d.subj)+'&body='+encodeURIComponent(d.text);
  var gmail='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(C.email)+'&su='+encodeURIComponent(d.subj)+'&body='+encodeURIComponent(d.text);
  var drafts='<a href="'+mailto+'">'+esc(I.t('openDraft'))+'</a> &middot; <a href="'+gmail+'" target="_blank" rel="noopener">'+esc(I.t('gmailDraft'))+'</a>';
  if(window.location.protocol==='file:'){
    show(I.t('fileProto',{drafts:drafts}));
    return;
  }
  sendEmail.disabled=true;sendEmail.textContent=I.t('sending');
  var payload={name:nm.value.trim(),phone:ph.value.trim(),email:em.value.trim(),message:d.text,lang:I.get()};
  Promise.race([
    fetch(C.emailEndpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)}).then(function(r){
      return r.json().catch(function(){return {}}).then(function(res){
        if(!r.ok||!res||(res.success!==true&&res.success!=='true'))throw new Error((res&&res.message)||('http '+r.status));
        return res;
      });
    }),
    timeout(12000)
  ]).then(function(){
    show(I.t('sentEmail'));
  }).catch(function(){
    show(I.t('emailFail',{drafts:drafts}));
  }).then(function(){sendEmail.disabled=false;sendEmail.textContent=I.t('sendEmail')});
});
I.onChange(function(){setContactLine();refresh()});
refresh();
})();
