/* ===== PRODUCT DATA: categories and the 36 products =====
   brands: which partner brands make that product line. EDIT freely: add or remove brand names to match what you really stock.
   Order of products must match the drawings in illustrations.js. */
window.LIVNEST=window.LIVNEST||{};
(function(){
var B='Butterfly',P='Prestige',R='Premier',S='Sunflame',F='Faber',M='Milton',T='Treo',U='Ultra';
var CATS=[
 {id:'cook',name:'Stoves, Chimneys & Cookers',desc:'The cooking line. Stoves for gas or induction, cookers for rice and dal, and a chimney to keep the kitchen clear.',
  items:[['Gas Stove',[B,P,S,F]],['Induction Stove',[P,B]],['Cookers',[P,B,R]],['Electric Cooker',[P,B]],['Chimney',[F,S]]]},
 {id:'prep',name:'Grinders, Juicers & Prep',desc:'For batter, chutney, juice and chopping. Mixers and grinders for daily use, with jars and knives in different sizes.',
  items:[['Mixer Grinder',[B,P,R,S]],['Wet Grinder',[B,R,U]],['Mixi Jar Varieties',[B,R,P]],['Juice Machine',[B,P]],['Knives (Different Sizes)',[P]]]},
 {id:'ware',name:'Everyday Cookware & Tawas',desc:'Tawas for dosa and chappathi, pans, kadais and steel vessels. The pieces you reach for every morning.',
  items:[['Tawas',[P,B]],['Dosa Non Stick',[P,B]],['Mini Uthappam',[P,B]],['Chappathi Maker',[P,B]],['Frypan',[P,B]],['Idly Cooker',[P,B]],['Kadai with LID',[P,B]],['SS Milk Boiler',[]],['SS Sauce PAN (Different Sizes)',[]],['SS Tope (Different Sizes)',[]]]},
 {id:'serve',name:'Serveware & South Indian Dining',desc:'Steel and copper for the table. Coffee dabara, kumcha plates, tumblers, ladles and the rest of a South Indian meal.',
  items:[['SS/Copper Coffee Dabara',[]],['SS Plates - Kumcha (Different Sizes)',[]],['SS Cutlery Set',[]],['SS Ladle (Different Sizes)',[]],['SS Revolving Condiment Set',[]],['SS Salad Bowls (Different Sizes)',[]],['Kettle',[B,P]],['Tea Filter',[]],['SS Tumbler (Different Sizes)',[]],['Mugs',[]],['Cups',[]],['Water Jug with LID',[M,T]]]},
 {id:'care',name:'Storage & Kitchen Care',desc:'Boxes and bottles to store food, and the cloths, sponges and scrubs to keep everything clean.',
  items:[['Milton and Treo Products',[M,T]],['Micro Fiber Cloth',[]],['Sponge',[]],['Scrub',[]]]}
];
var ITEMS=[];
CATS.forEach(function(c,ci){c.items.forEach(function(it){
  var name=it[0];
  ITEMS.push({id:ITEMS.length,name:name,cat:ci,brands:it[1],sizes:/different sizes/i.test(name),
    label:name.replace(/\s*\(Different Sizes\)/i,'')});
})});
LIVNEST.data={CATS:CATS,ITEMS:ITEMS};
})();
