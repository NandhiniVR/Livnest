/* ===== I18N: English & natural Tamil translations ===== */
window.LIVNEST=window.LIVNEST||{};
(function(){
var KEY='livnest-lang';
var STR={
  en:{
    navBrands:'Brands',navCats:'Categories',navProds:'Products',navQuote:'Quotation',
    heroAbout:'<strong>LIVNEST is a home kitchen store.</strong> We keep the pots, pans, stoves, grinders and serving pieces that people here use every day, made for daily Indian cooking.',
    factProds:'kitchen products',factBrands:'partner brands',factCats:'categories',scrollCue:'Scroll',
    brandsEyebrow:'Authorized partner brands',brandsTitle:'Brands we stock.',
    catsEyebrow:'What we sell',catsTitle:'Five parts of a working kitchen.',
    catsSub:'Scroll through the categories, or tap any item to see it on the stage. Pictures are simple drawings. Ask in store to see the real piece.',
    catLabel:'Category',catOf:'of',
    prodsEyebrow:'Product list',prodsTitle:'Browse what we keep.',
    prodsSub:'Filter by category or brand, or type what you need.',
    searchLbl:'Search',searchPh:'Search e.g. cooker, stove, mixer, flask...',
    filterCat:'Category',filterBrand:'Brand',all:'All',allBrands:'All brands',
    showing:'Showing',of:'of',productsWord:'products',matchingWord:'matching products',
    showMore:'Show more products',remaining:'remaining',
    noMatchBrand:'No {brand} product matches these filters. Ask us in store, we may have it.',
    noMatch:'No product matches that. Try a shorter word like "cooker" or "flask".',
    sizesWord:'sizes',sizesLabel:'Sizes:',selectSizeAdd:'Select size & add',
    inCartChange:'In cart ({n}) — Change size',addToCart:'Add to cart',addedToCart:'Added to cart',
    selectSizeTitle:'Select size',removeFromCart:'Remove from cart',removeSize:'Remove ({sz}) from cart',
    addSize:'Add {sz} to cart',
    quoteEyebrow:'Quotation',quoteTitle:'Ask for a quotation.',
    quoteSub:'Add products above, enter your details and send. We will reply with availability and prices.',
    yourSelection:'Your selection',nothingAdded:'Nothing added yet.',
    oneSelected:'1 product selected.',manySelected:'{n} products selected.',
    quoteNote:'Use "Add to cart" on any product in the list.',
    yourDetails:'Your details',nameLbl:'Name',phoneLbl:'Phone number',emailLbl:'Email',msgLbl:'Message to LIVNEST',
    sendEmail:'Send via Email',sendWa:'Send via WhatsApp',clearList:'Clear list',
    sending:'Sending...',removeBtn:'Remove',phoneWa:'Phone / WhatsApp:',
    errNeedItem:'Please add at least one product from the list above.',
    errName:'Please enter your name.',errPhone:'Enter a 10 digit phone number.',errEmail:'Please enter a valid email address.',
    sentEmail:'<b>Quotation sent.</b> Your request was emailed to LIVNEST.',
    waOpened:'<b>WhatsApp opened.</b> Tap send in WhatsApp to send your quotation to {phone}.',
    waBlocked:'Pop-up was blocked. <a href="{wa}" target="_blank" rel="noopener">Open WhatsApp</a> to send your quotation to {phone}.',
    fileProto:'Automatic email only works when hosted on a web server (not a local file). Your draft is ready to confirm and send: {drafts}.',
    emailFail:'We could not send the email automatically from here. Your draft is ready to confirm and send: {drafts}.',
    openDraft:'Open Email Draft',gmailDraft:'Gmail Draft',
    footerTag:'The Kitchen Experience'
  },
  ta:{
    navBrands:'பிராண்டுகள்',navCats:'வகைகள்',navProds:'பொருட்கள்',navQuote:'விலைப்பட்டியல்',
    heroAbout:'<strong>LIVNEST உங்கள் இல்லச் சமையலறை அங்காடி.</strong> அன்றாட இந்திய சமையலுக்குத் தேவையான குக்கர்கள், அடுப்புகள், கிரைண்டர்கள், பாத்திரங்கள் மற்றும் பரிமாறும் பொருட்கள் அனைத்தும் ஒரே இடத்தில் கிடைக்கும்.',
    factProds:'சமையலறைப் பொருட்கள்',factBrands:'முன்னணி பிராண்டுகள்',factCats:'முக்கிய வகைகள்',scrollCue:'கீழே நகர்த்தவும்',
    brandsEyebrow:'அங்கீகரிக்கப்பட்ட பிராண்டுகள்',brandsTitle:'எங்களிடம் உள்ள பிராண்டுகள்.',
    catsEyebrow:'எங்கள் விற்பனைப் பொருட்கள்',catsTitle:'சமையலறையின் ஐந்து முக்கிய பிரிவுகள்.',
    catsSub:'கீழே நகர்த்திப் பாருங்கள் அல்லது ஒரு பொருளைத் தட்டிப் பாருங்கள். இவை மாதிரி படங்கள் மட்டுமே; நேரடிப் பொருட்களைக் கடையில் பார்க்கலாம்.',
    catLabel:'பிரிவு',catOf:'/',
    prodsEyebrow:'பொருட்களின் பட்டியல்',prodsTitle:'உங்களுக்குத் தேவையானதைத் தேடுங்கள்.',
    prodsSub:'வகை அல்லது பிராண்ட் வாரியாக வடிகட்டுங்கள், அல்லது பெயரைத் தட்டச்சு செய்து தேடுங்கள்.',
    searchLbl:'தேடல்',searchPh:'தேடுங்கள் (எ.கா. cooker, stove, mixer, flask...)',
    filterCat:'வகை',filterBrand:'பிராண்ட்',all:'அனைத்தும்',allBrands:'அனைத்து பிராண்டுகளும்',
    showing:'காட்டுவது',of:'/',productsWord:'பொருட்கள்',matchingWord:'பொருந்தும் பொருட்கள்',
    showMore:'மேலும் பொருட்களைக் காட்டு',remaining:'மீதம்',
    noMatchBrand:'{brand} பிராண்டில் இந்தத் தேடலுக்குப் பொருட்கள் இல்லை. கடையில் கேட்டுப் பாருங்கள்.',
    noMatch:'பொருத்தமான பொருட்கள் இல்லை. "cooker" அல்லது "flask" எனச் சுருக்கமாகத் தேடுங்கள்.',
    sizesWord:'அளவுகள்',sizesLabel:'அளவுகள்:',selectSizeAdd:'அளவைத் தேர்ந்தெடு',
    inCartChange:'பட்டியலில் ({n}) — அளவு மாற்று',addToCart:'பட்டியலில் சேர்',addedToCart:'பட்டியலில் உள்ளது',
    selectSizeTitle:'அளவைத் தேர்ந்தெடுக்கவும்',removeFromCart:'பட்டியலிலிருந்து நீக்கு',removeSize:'({sz}) நீக்கு',
    addSize:'{sz} பட்டியலில் சேர்',
    quoteEyebrow:'விலைப்பட்டியல்',quoteTitle:'விலை விவரம் கேளுங்கள்.',
    quoteSub:'மேலே உள்ள பொருட்களைத் தேர்ந்தெடுத்து, உங்கள் விவரங்களைப் பதிவிட்டு அனுப்புங்கள். விலை மற்றும் இருப்பு விவரங்களை உடனே அனுப்புவோம்.',
    yourSelection:'நீங்கள் தேர்ந்தெடுத்தவை',nothingAdded:'இன்னும் எதுவும் சேர்க்கப்படவில்லை.',
    oneSelected:'1 பொருள் தேர்ந்தெடுக்கப்பட்டுள்ளது.',manySelected:'{n} பொருட்கள் தேர்ந்தெடுக்கப்பட்டுள்ளன.',
    quoteNote:'பட்டியலில் உள்ள பொருட்களில் "பட்டியலில் சேர்" என்பதைத் தட்டவும்.',
    yourDetails:'உங்கள் விவரங்கள்',nameLbl:'பெயர்',phoneLbl:'தொலைபேசி எண்',emailLbl:'மின்னஞ்சல்',msgLbl:'LIVNEST-க்குச் செய்தி',
    sendEmail:'மின்னஞ்சலில் அனுப்பு',sendWa:'WhatsApp-ல் அனுப்பு',clearList:'பட்டியலை அழி',
    sending:'அனுப்புகிறது...',removeBtn:'நீக்கு',phoneWa:'தொலைபேசி / WhatsApp:',
    errNeedItem:'முதலில் மேலேயுள்ள பட்டியலிலிருந்து குறைந்தது ஒரு பொருளையாவது சேர்க்கவும்.',
    errName:'தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்.',errPhone:'10 இலக்கத் தொலைபேசி எண்ணை உள்ளிடவும்.',errEmail:'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
    sentEmail:'<b>விலைப்பட்டியல் கோரிக்கை அனுப்பப்பட்டது.</b> உங்கள் விவரம் LIVNEST-க்கு மின்னஞ்சலில் சென்றுவிட்டது.',
    waOpened:'<b>WhatsApp திறக்கப்பட்டது.</b> உங்கள் கோரிக்கையை {phone}-க்கு அனுப்ப WhatsApp-ல் Send தட்டவும்.',
    waBlocked:'Pop-up தடுக்கப்பட்டது. {phone}-க்கு அனுப்ப <a href="{wa}" target="_blank" rel="noopener">WhatsApp திறக்கவும்</a>.',
    fileProto:'தானியங்கி மின்னஞ்சல் இணையதளத்தில் மட்டுமே வேலை செய்யும். உங்கள் மின்னஞ்சல் நகல் தயார்: {drafts}.',
    emailFail:'இப்போது தானியங்கி மின்னஞ்சல் அனுப்ப முடியவில்லை. கீழே உள்ள இணைப்பில் உறுதி செய்து அனுப்பவும்: {drafts}.',
    openDraft:'மின்னஞ்சல் வரைவைத் திற',gmailDraft:'Gmail வரைவு',
    footerTag:'சமையலறை அனுபவம்'
  }
};

var CATS_TA=[
  {name:'குக்கர்கள் & சமையல் பாத்திரங்கள்',desc:'தினசரி இந்திய சமையலுக்கு ஏற்ற பிரஷர் குக்கர்கள், ரைஸ் குக்கர்கள், கேஸ்கெட்டுகள், கடாய், தவா, ஃப்ரை பேன், சாஸ் பேன் மற்றும் ரொட்டி மேக்கர்கள்.'},
  {name:'அடுப்புகள், இன்டக்ஷன் & சிம்னிகள்',desc:'கிளாஸ்-டாப் மற்றும் ஸ்டெயின்லெஸ் ஸ்டீல் கேஸ் அடுப்புகள், மின்சார இன்டக்ஷன் & இன்ஃப்ராரெட் அடுப்புகள் மற்றும் சமையலறை சிம்னிகள்.'},
  {name:'கிரைண்டர்கள் & மிக்ஸிகள்',desc:'மென்மையான இட்லி-தோசை மாவுக்கு கோனிகல்-ஸ்டோன் வெட் கிரைண்டர்கள் மற்றும் அன்றாட மசாலா அரைப்பதற்கான மிக்ஸி கிரைண்டர்கள்.'},
  {name:'கெட்டில்கள், கத்திகள் & பரிமாறும் பொருட்கள்',desc:'மின்சாரக் கெட்டில்கள், ஸ்டெயின்லெஸ் ஸ்டீல் கத்திகள், காய்கறி நறுக்கும் கருவிகள், கரண்டிகள் மற்றும் கட்லரி செட்கள்.'},
  {name:'ஃப்ளாஸ்க்குகள், பாட்டில்கள், ஹாட்பாக்ஸ்கள் & டப்பாக்கள்',desc:'தெர்மோஸ்டீல் ஃப்ளாஸ்க்குகள், வாட்டர் ஜக், பாட்டில்கள், ஹாட்பாக்ஸ்கள், லஞ்ச் பாக்ஸ்கள் மற்றும் Treo கண்ணாடி டப்பாக்கள்.'}
];

var FCATS_TA=[
  'குக்கர் & சமையல் பாத்திரங்கள்',
  'கேஸ் அடுப்பு',
  'இன்டக்ஷன் அடுப்பு',
  'சிம்னி',
  'வெட் கிரைண்டர்',
  'மிக்ஸி கிரைண்டர்',
  'பாட்டில்கள் & ஃப்ளாஸ்க்',
  'ஹாட்பாக்ஸ்',
  'டப்பாக்கள் & லஞ்ச் பாக்ஸ்',
  'பரிமாறும் பொருட்கள்'
];

function descTa(it){
  var n=it.name,b=it.brand;
  if(/DURA SS/i.test(n))return 'கேஸ் மற்றும் இன்டக்ஷன் இரண்டிலும் சமமாகச் சூடேறும் SCTS அடிப்பாகம், விசில் கவுண்டர் மற்றும் நுரை சேகரிப்பான் கொண்ட தரமான 304 ஸ்டெயின்லெஸ் ஸ்டீல் பிரஷர் குக்கர்.';
  if(/DURA DIET/i.test(n))return 'விரைவான மற்றும் எரிபொருள் சிக்கனச் சமையலுக்கான அகலமான அடிப்பாகம், விசில் கவுண்டர் மற்றும் ஸ்டார்ச் நீக்கும் வசதி கொண்ட Ultra ஸ்டெயின்லெஸ் ஸ்டீல் குக்கர்.';
  if(/KRONO TRIPLY/i.test(n))return 'உணவு அடிப்பிடிக்காமல் சீராக வேகும் 3-அடுக்கு டிரை-பிளை ஸ்டெயின்லெஸ் ஸ்டீல் பிரஷர் குக்கர்; கேஸ் மற்றும் இன்டக்ஷன் அடுப்புகளுக்குப் பொருந்தும்.';
  if(/DURACOOK SS Prespan/i.test(n))return 'வதக்கவும், பொரிக்கவும், பிரஷர் சமையலுக்கும் ஏற்ற அகலமான அடிப்பாகம் கொண்ட 3.5 லிட்டர் Ultra ஸ்டெயின்லெஸ் ஸ்டீல் பிரஷர் பேன்.';
  if(/Wet Grinder/i.test(n))return b+' நிறுவனத்தின் தரமான டேபிள்-டாப் வெட் கிரைண்டர். மாவு சூடாகாமல் மென்மையாக அரைக்கும் கற்கள் மற்றும் துருப்பிடிக்காத ஸ்டெயின்லெஸ் ஸ்டீல் டிரம் கொண்டது.';
  if(/Mixi|Mixer/i.test(n))return b+' நிறுவனத்தின் சக்திவாய்ந்த மிக்ஸி கிரைண்டர். மசாலா, சட்னி மற்றும் மாவு வகைகளை விரைவாக அரைக்க உறுதியான ஜார்கள் மற்றும் பாதுகாப்பு வசதியுடன் கூடியது.';
  if(/Rice Cooker/i.test(n))return 'இரண்டு சமையல் கிண்ணங்கள், தானியங்கி Keep-Warm வசதி மற்றும் சூடு தாங்கும் கைப்பிடிகள் கொண்ட 1.8 லிட்டர் எலக்ட்ரிக் ரைஸ் குக்கர்.';
  if(/Cookware Set/i.test(n))return 'அன்றாட வறுவல், குழம்பு மற்றும் சமையலுக்கு ஏற்ற 3-பீஸ் V-Guard சமையல் பாத்திரத் தொகுப்பு.';
  if(/Infrared/i.test(n))return 'ஸ்டீல், அலுமினியம், செராமிக், மண்பாண்டம் என அனைத்துத் தட்டையான பாத்திரங்களிலும் சமைக்கக்கூடிய 2200W இன்ஃப்ராரெட் அடுப்பு.';
  if(/Induction/i.test(n))return b+' நிறுவனத்தின் வேகமான மற்றும் மின்சிக்கனமான இன்டக்ஷன் அடுப்பு. இந்தியச் சமையல் முறைகள் மற்றும் பாதுகாப்புச் சென்சார் வசதி கொண்டது.';
  if(/Chimney/i.test(n))return 'சமையலறைப் புகையை உடனுக்குடன் வெளியேற்றும் ஆட்டோ-க்ளீன் மற்றும் டச்/கெஸ்ச்சர் கட்டுப்பாடு கொண்ட நவீன Sunflame கிச்சன் சிம்னி.';
  if(/Stove/i.test(n))return b+' நிறுவனத்தின் உறுதியான கேஸ் அடுப்பு. சீரான நீலச் சுடர் தரும் பிராஸ் பர்னர்கள் மற்றும் சுத்தம் செய்ய எளிதான அமைப்பு கொண்டது.';
  if(/Cooker/i.test(n)&&!/Gasket/i.test(n))return b+' நிறுவனத்தின் பாதுகாப்பான மற்றும் நீடித்து உழைக்கும் பிரஷர் குக்கர். அன்றாடச் சமையலுக்கு ஏற்றது.';
  if(/Gasket/i.test(n))return 'ஆவி கசியாமல் இறுக்கமாக மூடும் ஒரிஜினல் Prestige உணவுத் தர ரப்பர் கேஸ்கெட்.';
  if(/Kadai/i.test(n))return 'மூடியுடன் கூடிய கனமான ஸ்டெயின்லெஸ் ஸ்டீல் கடாய்; குழம்பு, பொரியல் மற்றும் வறுவலுக்குச் சிறந்தது.';
  if(/Kettle/i.test(n))return b+' நிறுவனத்தின் ஸ்டெயின்லெஸ் ஸ்டீல் எலக்ட்ரிக் கெட்டில்; தண்ணீர், தேநீர் மற்றும் காபி விரைவாகக் காய்ச்ச ஆட்டோ கட்-ஆஃப் வசதி கொண்டது.';
  if(/Knife|Cutter/i.test(n))return b+' நிறுவனத்தின் கூர்மையான ஸ்டெயின்லெஸ் ஸ்டீல் சமையலறைக் கத்தி / காய்கறி நறுக்கும் கருவி.';
  if(/Ladle/i.test(n))return 'உணவுத் தர ஸ்டெயின்லெஸ் ஸ்டீலில் செய்யப்பட்ட உறுதியான Butterfly சமையல் மற்றும் பரிமாறும் கரண்டிகள்.';
  if(/Tawa/i.test(n))return 'தோசை, சப்பாத்தி மற்றும் ரொட்டி ஒட்டாமல் மொறுமொறுப்பாகச் சுட உதவும் கனமான நான்-ஸ்டிக் தவா.';
  if(/Sauce Pan/i.test(n))return 'பால் காய்ச்ச, தேநீர் மற்றும் சாஸ் தயாரிக்க உதவும் உறுதியான ஸ்டெயின்லெஸ் ஸ்டீல் சாஸ் பேன்.';
  if(/Spoon|Fork|Cutlery/i.test(n))return 'தினசரிப் பயன்பாடு மற்றும் விருந்து பரிமாறலுக்கு ஏற்ற பளபளப்பான Butterfly ஸ்டெயின்லெஸ் ஸ்டீல் ஸ்பூன் / கட்லரி செட்.';
  if(/Roti Maker/i.test(n))return 'மென்மையான சப்பாத்தி மற்றும் ரொட்டிகளை எளிதாகத் தயாரிக்கும் நான்-ஸ்டிக் Prestige எலக்ட்ரிக் ரொட்டி மேக்கர்.';
  if(/Fry Pan/i.test(n))return 'தாளிப்பு மற்றும் சிறிய அளவு வறுவலுக்கு ஏற்ற 12 செ.மீ Premier நான்-ஸ்டிக் ஃப்ரை பேன்.';
  if(/Uthappam|Paniyarapan/i.test(n))return 'குறைந்த எண்ணெயில் மொறுமொறுப்பான ஊத்தப்பம் மற்றும் பணியாரம் சுட உதவும் Premier நான்-ஸ்டிக் பேன்.';
  if(/Treo/i.test(n))return 'மளிகைப் பொருட்கள் மற்றும் தின்பண்டங்களைப் புத்துணர்ச்சியுடன் வைக்க காற்றுப் புகாத மூடியுடன் கூடிய Treo by Milton கண்ணாடி ஜார்.';
  if(/Jug/i.test(n))return 'பயணம் மற்றும் வீட்டுப் பயன்பாட்டிற்குக் குடிநீரை நீண்ட நேரம் குளிர்ச்சியாக வைத்திருக்கும் இன்சுலேட்டட் Milton வாட்டர் ஜக்.';
  if(/Flask/i.test(n))return 'பானங்களைப் பல மணி நேரம் சூடாகவோ குளிர்ச்சியாகவோ வைத்திருக்கும் இரட்டைச் சுவர் ஸ்டெயின்லெஸ் ஸ்டீல் Milton ஃப்ளாஸ்க்.';
  if(/Bottle/i.test(n))return 'கசியாத மூடி மற்றும் தரமான வடிவமைப்பு கொண்ட தினசரிப் பயன்பாட்டிற்கான Milton தண்ணீர் பாட்டில்.';
  if(/Hotbox/i.test(n))return 'சப்பாத்தி, சாதம் மற்றும் குழம்பை நீண்ட நேரம் சூடாக வைத்திருக்கும் ஸ்டெயின்லெஸ் ஸ்டீல் உட்புறம் கொண்ட Milton ஹாட்பாக்ஸ்.';
  if(/Lunchbox/i.test(n))return 'பள்ளி, அலுவலகம் மற்றும் பயணங்களுக்குச் சமைத்த உணவைச் சூடாகவும் சிந்தாமலும் எடுத்துச் செல்லும் Milton லஞ்ச் பாக்ஸ்.';
  return it.desc;
}

var lang='en';
try{var saved=localStorage.getItem(KEY);if(saved==='ta'||saved==='en')lang=saved}catch(e){}
var listeners=[];

LIVNEST.i18n={
  get:function(){return lang},
  set:function(l){
    if(l!=='en'&&l!=='ta')return;
    lang=l;
    try{localStorage.setItem(KEY,l)}catch(e){}
    document.documentElement.lang=l==='ta'?'ta':'en';
    listeners.forEach(function(fn){fn(l)});
  },
  toggle:function(){LIVNEST.i18n.set(lang==='en'?'ta':'en')},
  onChange:function(fn){listeners.push(fn)},
  t:function(k,vars){
    var s=(STR[lang]&&STR[lang][k])||STR.en[k]||k;
    if(vars){Object.keys(vars).forEach(function(vk){s=s.replace('{'+vk+'}',vars[vk])})}
    return s;
  },
  catName:function(ci){return lang==='ta'&&CATS_TA[ci]?CATS_TA[ci].name:LIVNEST.data.CATS[ci].name},
  catDesc:function(ci){return lang==='ta'&&CATS_TA[ci]?CATS_TA[ci].desc:LIVNEST.data.CATS[ci].desc},
  fcatName:function(fi){return lang==='ta'&&FCATS_TA[fi]?FCATS_TA[fi]:LIVNEST.data.FILTER_CATS[fi]},
  prodDesc:function(it){return lang==='ta'?descTa(it):it.desc}
};
document.documentElement.lang=lang==='ta'?'ta':'en';
})();
