/* ===== PRODUCT DATA: strictly the products stocked at LIVNEST ===== */
window.LIVNEST=window.LIVNEST||{};
(function(){
var CATS=[
  {id:'cook',name:'Cookers & Cookware',desc:'Pressure cookers, rice cookers, gaskets, kadais, tawas, fry pans, sauce pans and roti makers built for daily Indian cooking.'},
  {id:'stove',name:'Stoves, Induction & Chimneys',desc:'Glass-top and stainless steel gas stoves, energy-efficient induction and infrared cooktops, and kitchen chimneys.'},
  {id:'prep',name:'Grinders & Mixers',desc:'Conical-stone table-top wet grinders for soft idli-dosa batter and high-wattage mixer grinders for everyday prep.'},
  {id:'serve',name:'Kettles, Knives & Serveware',desc:'Electric kettles, stainless steel kitchen knives, vegetable cutters, ladles, spoons, forks and cutlery sets.'},
  {id:'store',name:'Flasks, Bottles, Hotboxes & Containers',desc:'Thermosteel vacuum flasks, water jugs, bottles, insulated hotboxes, lunch boxes and Treo glass storage containers.'}
];

/* art index maps to LIVNEST.art.ART in illustrations.js */
var RAW=[
  /* === ULTRA (Cookers, Wet Grinders, Mixers) === */
  {b:'Ultra',c:0,a:2,n:'Cooker DURA SS',s:['2 Ltr','3.5 Ltr','5.5 Ltr','8 Ltr'],imgs:['assets/products/ultra/dura-ss.jpg','assets/products/ultra/dura-ss-1.jpg','assets/products/ultra/dura-ss-2.jpg','assets/products/ultra/dura-ss-3.jpg','assets/products/ultra/dura-ss-4.jpg'],d:'Heavy-gauge food-grade 304 stainless steel pressure cooker with SCTS stepped concave thermal base for even heating on both gas and induction, whistle counter, and froth collector.'},
  {b:'Ultra',c:0,a:2,n:'Cooker DURA DIET',s:['3 Ltr','5.5 Ltr','8 Ltr'],imgs:['assets/products/ultra/dura-diet.jpg','assets/products/ultra/dura-diet-1.jpg','assets/products/ultra/dura-diet-2.jpg','assets/products/ultra/dura-diet-3.jpg','assets/products/ultra/dura-diet-4.jpg'],d:'Stainless steel pressure cooker from Elgi Ultra featuring a broader thermal base for faster fuel-efficient cooking, patented whistle counter, froth collector, and sturdy Bakelite handles.'},
  {b:'Ultra',c:0,a:2,n:'Cooker KRONO TRIPLY SS',s:['3 Ltr','5.5 Ltr'],imgs:['assets/products/ultra/krono-triply.jpg','assets/products/ultra/krono-triply-1.jpg','assets/products/ultra/krono-triply-2.jpg','assets/products/ultra/krono-triply-3.jpg','assets/products/ultra/krono-triply-4.jpg'],d:'3-layer tri-ply stainless steel pressure cooker (SS 304 inner, heavy aluminium core, SS 430 induction outer) for uniform heat distribution without hot spots, with whistle counter and froth collector.'},
  {b:'Ultra',c:0,a:2,n:'Cooker DURACOOK SS Prespan 3.5 Ltr',d:'3.5-litre stainless steel pressure pan from Ultra with a wide flat base ideal for sautéing, frying, and pressure cooking on gas or induction stoves.'},
  {b:'Ultra',c:2,a:6,n:'Wet Grinder GOLD+ 2 Ltr',imgs:['assets/products/ultra/grinder-gold.jpg','assets/products/ultra/grinder-gold-1.jpg','assets/products/ultra/grinder-gold-2.jpg'],d:'2-litre table-top wet grinder with patented conical grinding stones that prevent batter heating for better fermentation, AISI 304 stainless steel drum, and a 150W heavy-duty motor.'},
  {b:'Ultra',c:2,a:6,n:'Wet Grinder BIGG+',s:['2.5 Ltr (Standard)','2.5 Ltr (With Timer)'],imgs:['assets/products/ultra/grinder-bigg.jpg','assets/products/ultra/grinder-bigg-1.jpg','assets/products/ultra/grinder-bigg-2.jpg','assets/products/ultra/grinder-bigg-timer.jpg'],d:'2.5-litre high-capacity table-top wet grinder built for larger families, featuring conical stones, food-grade stainless steel drum, and optional auto-timer.'},
  {b:'Ultra',c:2,a:6,n:'Wet Grinder PERFECT S 2 Ltr',d:'Compact 2-litre table-top wet grinder with patented conical stones, multi-utility stainless steel drum for grinding and refrigeration, and quiet low-vibration operation.'},
  {b:'Ultra',c:2,a:6,n:'Wet Grinder PERFECT+ 2 Ltr (10 Year) Timer',d:'2-litre Ultra Perfect+ wet grinder featuring a built-in digital timer, conical grinding stones, rust-proof SS 304 drum, and long-life motor support.'},
  {b:'Ultra',c:2,a:6,n:'Wet Grinder SPK-BIGG+',imgs:['assets/products/ultra/grinder-spk-bigg.jpg','assets/products/ultra/grinder-spk-bigg-1.jpg','assets/products/ultra/grinder-spk-bigg-2.jpg','assets/products/ultra/grinder-spk-bigg-3.jpg','assets/products/ultra/grinder-spk-bigg-4.jpg','assets/products/ultra/grinder-spk-bigg-5.jpg'],d:'Large-capacity Ultra table-top wet grinder with heavy-duty motor and patented conical stones for smooth, cool grinding of idli and dosa batter.'},
  {b:'Ultra',c:2,a:6,n:'Wet Grinder MINI 1.25 Ltr',imgs:['assets/products/ultra/grinder-mini.jpg','assets/products/ultra/grinder-mini-2.jpg','assets/products/ultra/grinder-mini-3.jpg','assets/products/ultra/grinder-mini-4.jpg'],d:'Space-saving 1.25-litre wet grinder tailored for small families and compact kitchens, retaining Ultra conical stone technology and stainless steel drum.'},
  {b:'Ultra',c:2,a:5,n:'Mixi Choicepro 1000W',imgs:['assets/products/ultra/mixer-choicepro.jpg','assets/products/ultra/mixer-choicepro-1.jpg','assets/products/ultra/mixer-choicepro-2.jpg','assets/products/ultra/mixer-choicepro-3.jpg','assets/products/ultra/mixer-choicepro-4.jpg'],d:'Powerful 1000W heavy-duty mixer grinder designed for tough Indian spice, masala, and batter grinding with high-torque motor and durable stainless steel jars.'},
  {b:'Ultra',c:2,a:5,n:'Mixi APTA 550W',imgs:['assets/products/ultra/mixer-apta.jpg','assets/products/ultra/mixer-apta-1.jpg','assets/products/ultra/mixer-apta-2.jpg','assets/products/ultra/mixer-apta-3.jpg','assets/products/ultra/mixer-apta-4.jpg'],d:'Compact 550W everyday mixer grinder ideal for chutneys, dry spices, and daily blending with overload protection.'},

  /* === V-GUARD (Cooker, Induction, Mixers, Stoves) === */
  {b:'V-Guard',c:0,a:3,n:'Rice Cooker VRCD 1.8 (2CB)',imgs:['assets/products/vguard/rice-cooker.jpg'],d:'1.8-litre electric rice cooker with dual cooking bowls, automatic keep-warm mode, and cool-touch handles for effortless rice, pulao, and steamed dishes.'},
  {b:'V-Guard',c:0,a:18,n:'Cookware Set (3 Piece)',d:'3-piece everyday cookware set from V-Guard designed for versatile sautéing, frying, and boiling with durable, easy-to-clean surfaces.'},
  {b:'V-Guard',c:1,a:1,n:'Induction VIC-150 2000W Touch (V2)',imgs:['assets/products/vguard/vic-150.jpg'],d:'2000W induction cooktop with sleek feather-touch controls, preset Indian cooking menus, digital timer, and automatic voltage/pan-detection safety.'},
  {b:'V-Guard',c:1,a:1,n:'Induction VIC-10 V3 2000W Button',imgs:['assets/products/vguard/vic-10.jpg'],d:'2000W induction cooktop featuring tactile push-button controls, quick-heat power levels, and Indian menu presets for reliable daily cooking.'},
  {b:'V-Guard',c:1,a:1,n:'Induction VIC-250 V2 2000W',imgs:['assets/products/vguard/vic-250.jpg'],d:'High-efficiency 2000W induction cooktop with micro-crystal glass top, smart timer, and overheat/surge protection.'},
  {b:'V-Guard',c:1,a:1,n:'Induction VIC-07 V1 1600W',imgs:['assets/products/vguard/vic-07.jpg'],d:'Compact 1600W induction cooktop ideal for fast, energy-saving boiling, frying, and daily meals with preset cooking modes.'},
  {b:'V-Guard',c:1,a:1,n:'Induction VIC-25 V2 2000W',imgs:['assets/products/vguard/vic-25.jpg'],d:'2000W V-Guard induction cooktop with precision temperature control, digital display, and auto shut-off protection.'},
  {b:'V-Guard',c:1,a:1,n:'Infrared Cooktop VIRC04 2200W',d:'2200W electric infrared cooktop compatible with all flat-bottom cookware (stainless steel, aluminium, ceramic, and clay), featuring touch controls and surge protection.'},
  {b:'V-Guard',c:2,a:5,n:'Mixer 750W 4J GY VELOCITY DX',imgs:['assets/products/vguard/velocity-dx.jpg'],d:'750W high-performance mixer grinder with 4 jars, copper motor, and Vortex Flow technology for ultra-fine spice and batter grinding.'},
  {b:'V-Guard',c:2,a:5,n:'Mixer 750W 5J Massivo',d:'750W 5-jar mixer grinder and food processor combo for grinding, juicing, chopping, slicing, and kneading.'},
  {b:'V-Guard',c:2,a:5,n:'Mixer 750W 3J INVIDIA MG',imgs:['assets/products/vguard/invidia-mg.jpg'],d:'750W 3-jar heavy-duty mixer grinder built for smooth wet and dry grinding with overload protector and sturdy stainless steel blades.'},
  {b:'V-Guard',c:2,a:5,n:'Mixer 750W 3J VX750',imgs:['assets/products/vguard/vx750.jpg'],d:'750W 3-jar mixer grinder engineered for consistent daily grinding of chutneys, masalas, and batters.'},
  {b:'V-Guard',c:2,a:5,n:'Mixer 500W 3J MG Envy',imgs:['assets/products/vguard/mg-envy.jpg'],d:'500W 3-jar mixer grinder suited for everyday light-to-medium grinding, blending, and chutney preparation.'},
  {b:'V-Guard',c:2,a:5,n:'Mixer 600W 4J ENVY RPB',d:'600W 4-jar mixer grinder featuring blending and juicing versatility with durable jars and overload safety.'},
  {b:'V-Guard',c:2,a:5,n:'Mixer 750W 4J Celera',imgs:['assets/products/vguard/celera.jpg'],d:'750W 4-jar hybrid mixer grinder and juicer setup with purpose-driven jars for fine grinding and fresh juice extraction.'},
  {b:'V-Guard',c:1,a:0,n:'Stove Glass Top 2B STURDEE 2A',imgs:['assets/products/vguard/sturdee-2a.jpg'],d:'2-burner toughened glass-top gas stove with rugged mild-steel frame, heavy pan supports, and high-efficiency brass burners.'},
  {b:'V-Guard',c:1,a:0,n:'Stove Glass Top IDALIA',s:['2 Burner','3 Burner'],imgs:['assets/products/vguard/idalia-2b.jpg','assets/products/vguard/idalia-3b.jpg'],d:'Sleek thermally toughened glass-top gas stove with high-density brass burners for uniform blue flame and fuel savings.'},
  {b:'V-Guard',c:1,a:0,n:'Stove SS SPLENDID',s:['2 Burner (2/B)','3 Burner (3/B)'],d:'Rust-resistant stainless steel gas stove with durable brass burners, sturdy pan supports, and easy-to-clean drip trays.'},
  {b:'V-Guard',c:1,a:0,n:'Stove Glass Top 3D MATTEO',d:'3-burner designer glass-top gas stove featuring a stylish 3D finish, high thermal efficiency brass burners, and ergonomic knobs.'},
  {b:'V-Guard',c:1,a:0,n:'Stove Glass Top 3D 3/B INSIGHT',imgs:['assets/products/vguard/insight-3d.jpg','assets/products/vguard/insight-3d-1.jpg'],d:'3-burner toughened glass-top gas stove with 3D styling, even heat distribution, and spill-proof pan supports.'},

  /* === SUNFLAME (Chimneys, Stove) === */
  {b:'Sunflame',c:1,a:4,n:'Chimney CUPO BK AC GC',s:['60 cm','90 cm'],imgs:['assets/products/sunflame/cupo-60.avif','assets/products/sunflame/cupo-60-1.avif','assets/products/sunflame/cupo-60-2.avif','assets/products/sunflame/cupo-60-3.avif','assets/products/sunflame/cupo-90.avif','assets/products/sunflame/cupo-90-1.avif','assets/products/sunflame/cupo-90-2.avif','assets/products/sunflame/cupo-90-3.avif','assets/products/sunflame/cupo-90-4.avif'],d:'Wall-mounted filterless black glass kitchen chimney with thermal auto-clean, gesture/touch control, and high suction for smoke-free Indian cooking.'},
  {b:'Sunflame',c:1,a:4,n:'Chimney NOVO 60 BK',imgs:['assets/products/sunflame/novo-60.avif'],d:'60 cm compact black kitchen chimney designed for 2–3 burner stoves with strong suction, LED lamps, and easy-clean grease collection.'},
  {b:'Sunflame',c:1,a:4,n:'Chimney Genial AC GC',s:['60 cm','90 cm'],imgs:['assets/products/sunflame/genial-60.avif','assets/products/sunflame/genial-60-1.avif','assets/products/sunflame/genial-60-2.avif','assets/products/sunflame/genial-60-3.avif','assets/products/sunflame/genial-60-4.avif','assets/products/sunflame/genial-90.avif','assets/products/sunflame/genial-90-1.avif','assets/products/sunflame/genial-90-2.avif','assets/products/sunflame/genial-90-3.avif','assets/products/sunflame/genial-90-4.avif'],d:'Sunflame Genial auto-clean chimney with gesture control, sleek curved glass hood, and powerful suction to clear heavy tadka smoke.'},
  {b:'Sunflame',c:1,a:0,n:'Gas Stove SS 1B Dlx',d:'Single-burner stainless steel deluxe gas stove with high-efficiency brass burner, compact footprint, and sturdy pan support.'},

  /* === BUTTERFLY (Cookers, Grinders, Induction, Kadai, Kettle, Knives, Ladles, Mixers, Tawa, Sauce Pan, Spoons, Stoves) === */
  {b:'Butterfly',c:0,a:2,n:'Cooker SS Cute Glass Lid',s:['2 Ltr','3 Ltr','5 Ltr'],d:'Stainless steel pressure cooker with toughened glass serving lid option, induction-compatible thermal base, stay-cool handles, and gasket release safety.'},
  {b:'Butterfly',c:0,a:2,n:'Cooker SS Blueline',s:['3 Ltr','5 Ltr'],d:'Food-grade stainless steel pressure cooker from Butterfly Blueline series with thick thermal base for gas and induction cooking.'},
  {b:'Butterfly',c:0,a:2,n:'Cooker ALU Standard',s:['2 Ltr','3 Ltr','5 Ltr','7.5 Ltr'],d:'Classic heavy-gauge virgin aluminium outer-lid pressure cooker built for fast, uniform everyday cooking with precision weight valve.'},
  {b:'Butterfly',c:0,a:2,n:'Cooker ALU Standard Plus',s:['3 Ltr','5 Ltr'],d:'Upgraded virgin aluminium pressure cooker with ergonomic stay-cool handles, peel-proof safety lock, and durable gasket.'},
  {b:'Butterfly',c:0,a:2,n:'Cooker SS Curve',s:['2 Ltr','3 Ltr','5.5 Ltr'],d:'Curved-body stainless steel pressure cooker featuring easy stirring, induction-friendly base, and multi-tier safety valve system.'},
  {b:'Butterfly',c:2,a:6,n:'Wet Grinder RHINOplus 2 Ltr TTWG',d:'2-litre table-top wet grinder with shock-proof ABS body, stainless steel drum, and heavy-duty motor for smooth idli and dosa batter.'},
  {b:'Butterfly',c:2,a:6,n:'Wet Grinder PEERLESS 2 Ltr TTWG',d:'2-litre premium table-top wet grinder featuring multi-stone grinding technology, LED indicator, and attachments for coconut scraping and dough kneading.'},
  {b:'Butterfly',c:2,a:6,n:'Wet Grinder RHINO 2 Ltr TTWG',d:'Durable 2-litre table-top wet grinder with cylindrical stones, stainless steel drum, and ventilated motor for continuous grinding.'},
  {b:'Butterfly',c:2,a:6,n:'Wet Grinder BLOOM 2 Ltr TTWG',d:'2-litre compact table-top wet grinder with transparent polycarbonate lid, stainless steel drum, and uniform grinding stones.'},
  {b:'Butterfly',c:2,a:6,n:'Wet Grinder Bloom Plus 2 Ltr',d:'Upgraded 2-litre table-top wet grinder with enhanced motor torque, ergonomic body, and easy-clean stainless steel drum.'},
  {b:'Butterfly',c:1,a:1,n:'Induction Rapid+ 1700W',d:'1700W energy-efficient induction cooktop with preset Indian menus, digital timer, and automatic pan detection.'},
  {b:'Butterfly',c:1,a:1,n:'Induction Turbo Plus 1800W',d:'1800W high-speed induction cooktop with crystal glass top, power-saving modes, and overheat protection.'},
  {b:'Butterfly',c:1,a:1,n:'Induction ACE G2',d:'Sleek Butterfly induction cooktop with touch/button presets, voltage fluctuation protection, and quick heating.'},
  {b:'Butterfly',c:1,a:1,n:'Induction AMAZE V3',d:'2000W induction cooktop featuring digital LED display, preset Indian cooking modes, and auto shut-off safety.'},
  {b:'Butterfly',c:1,a:1,n:'Induction Standard',d:'Reliable everyday Butterfly induction cooktop for fast, flame-free boiling, frying, and simmering.'},
  {b:'Butterfly',c:1,a:1,n:'Induction Rhino V2',d:'Sturdy Butterfly induction cooktop engineered for heavy daily Indian cooking with multiple power levels and preset menus.'},
  {b:'Butterfly',c:0,a:16,n:'SS Kadai With Lid',s:['12"','13"','14"','15"'],d:'Heavy-gauge stainless steel deep kadai with matching lid and riveted side handles for curries, deep frying, and simmering.'},
  {b:'Butterfly',c:3,a:26,n:'Kettle',s:['0.6 Ltr','1.5 Ltr'],d:'Stainless steel electric kettle with concealed heating element, auto cut-off protection, and 360-degree swivel base for boiling water, tea, and coffee.'},
  {b:'Butterfly',c:3,a:9,n:'SS Knife',s:['Paring','Utility (BXK1005)','Santoku (BXK1004)','Slicing (BXK1003)','Chef (BXK1001)','Bread (BXK1002)'],d:'Precision-sharpened stainless steel kitchen knife with ergonomic grip handle, tailored for peeling, chopping, slicing, or bread cutting.'},
  {b:'Butterfly',c:3,a:23,n:'SS Ladle',s:['No. 1','No. 2','No. 3','No. 4','No. 5','Jalli Big','Jalli Small','Rice Server','Annakkai','5 Pcs Set','7 Pcs Set'],d:'Heavy-duty food-grade stainless steel serving and cooking ladles, perforated jalli skimmers, rice servers, and multi-piece ladle sets.'},
  {b:'Butterfly',c:2,a:5,n:'Mixer Cyclone 3J 750W',d:'750W 3-jar mixer grinder with high-speed copper motor, stainless steel jars, and overload protection for tough grinding.'},
  {b:'Butterfly',c:2,a:5,n:'Mixer Insta 3J 500W',d:'500W 3-jar compact mixer grinder designed for everyday chutney, spice, and smoothie preparation.'},
  {b:'Butterfly',c:2,a:5,n:'Mixer RHINO 500W',d:'500W Butterfly mixer grinder with shock-proof ABS body and durable stainless steel blades for daily kitchen use.'},
  {b:'Butterfly',c:2,a:5,n:'Mixer PESTLE 4J 750W',d:'750W 4-jar mixer juicer grinder offering heavy-duty wet/dry grinding plus a dedicated juicer jar with pusher.'},
  {b:'Butterfly',c:2,a:5,n:'Mixer Grand Plus 3J 750W',d:'750W 3-jar heavy-duty mixer grinder with air-cooled motor and leak-proof polycarbonate jar lids.'},
  {b:'Butterfly',c:2,a:5,n:'Mixer Corona 3J 550W',d:'550W 3-jar mixer grinder balancing energy efficiency and reliable performance for daily masalas and chutneys.'},
  {b:'Butterfly',c:0,a:10,n:'NS Tawa Kroma DX OMNI 280mm',d:'280 mm non-stick omni tawa with PFOA-free multi-layer coating and cool-touch handle for crisp dosas, rotis, and uthappams.'},
  {b:'Butterfly',c:0,a:18,n:'SS Sauce Pan',s:['18 cm','20 cm (With Lid)','11"','12"','13"','14"'],d:'Food-grade stainless steel sauce pan with sturdy heat-resistant handle for boiling milk, making tea, sauces, and gravies.'},
  {b:'Butterfly',c:3,a:22,n:'SS Spoon PRIDE (6 Pcs Set)',s:['Table Spoon','Soup Spoon','Ice Cream Spoon','Baby Spoon','Dessert Spoon','Sidedish'],d:'Mirror-finish stainless steel spoon sets from Butterfly PRIDE collection, rust-resistant and dishwasher safe for daily dining.'},
  {b:'Butterfly',c:3,a:22,n:'SS Spoon ELITE (6 Pcs Set)',s:['Coffee Set','Tea Set','Soda Spoon'],d:'Sleek stainless steel ELITE series spoon sets crafted for coffee, tea, and tall-glass beverages.'},
  {b:'Butterfly',c:3,a:22,n:'SS Fork (6 Pcs Set)',s:['Table Fork','Fruit Fork','Dessert Fork (NTC011)'],d:'Sturdy food-grade stainless steel 6-piece fork sets for dining, fruits, and desserts.'},
  {b:'Butterfly',c:3,a:22,n:'SS Cutlery Set',s:['18 Pcs','24 Pcs'],d:'Complete stainless steel dining cutlery set with matching spoons and forks for family meals and gifting.'},
  {b:'Butterfly',c:1,a:0,n:'Stove SS Ace 2B',d:'2-burner stainless steel gas stove with brass burners, spill-proof drip trays, and heavy-duty pan supports.'},
  {b:'Butterfly',c:1,a:0,n:'Stove Glass Top Trio 3B',s:['Standard','Auto Ignition'],d:'3-burner toughened glass-top gas stove with high thermal efficiency brass burners and optional piezo auto-ignition.'},
  {b:'Butterfly',c:1,a:0,n:'Stove Glass Top Radiant 3B',s:['Standard','Jumbo'],d:'3-burner toughened glass-top gas stove with wide burner spacing and heavy pan supports for large vessels.'},
  {b:'Butterfly',c:1,a:0,n:'Stove Glass Top Duo Plus 2B',d:'2-burner compact toughened glass-top gas stove with designer knobs and brass burners.'},
  {b:'Butterfly',c:1,a:0,n:'Stove SS MATCHLESS 3B',d:'3-burner stainless steel gas stove with corrosion-resistant body and high-efficiency brass burners.'},
  {b:'Butterfly',c:1,a:0,n:'Stove 2000 2B',d:'Classic 2-burner gas stove built for reliable everyday cooking and easy maintenance.'},
  {b:'Butterfly',c:1,a:0,n:'Stove SS Rhino 2B',d:'Heavy-duty 2-burner stainless steel gas stove with thick body gauge and sturdy pan supports.'},
  {b:'Butterfly',c:1,a:0,n:'Stove SS Reflection Auto Ignition 2B',d:'2-burner stainless steel gas stove with built-in auto ignition and sleek mirror-finish frame.'},
  {b:'Butterfly',c:1,a:0,n:'Stove SS Friendly Auto Ignition 3B',d:'3-burner stainless steel gas stove with convenient auto-ignition knobs and brass burners.'},

  /* === PRESTIGE (Cookers, Gaskets, Induction, Kettle, Knives, Roti Maker) === */
  {b:'Prestige',c:0,a:2,n:'Cooker SS Dlx ALPHA SVACHH',s:['3 Ltr','5.5 Ltr'],d:'Stainless steel pressure cooker with impact-bonded tri-ply Alpha base (gas + induction) and unique Svachh spillage-control lid.'},
  {b:'Prestige',c:0,a:2,n:'Cooker Alu Popular Plus Svachh',s:['3 Ltr','5 Ltr'],d:'Durable virgin aluminium outer-lid pressure cooker featuring Prestige Svachh anti-spill lid and precision weight valve.'},
  {b:'Prestige',c:0,a:2,n:'Pressure Cooker Gasket',s:['Alu Mini 3/4 Ltr (60000)','Alu Mini (60005)','Alu Junior (60001)','Alu Popular Junior (60006)','Alu Senior (60002)','SS Junior (60010)','SS Dlx Senior (60407)','SS Baby Handi 2 Ltr (60446)'],d:'Genuine Prestige food-grade rubber/nitrile sealing gaskets for aluminium and stainless steel pressure cookers, ensuring tight steam seal.'},
  {b:'Prestige',c:1,a:1,n:'Induction PIC-20 NEO 1600W',d:'1600W Prestige induction cooktop with Indian menu presets, automatic voltage regulator, and feather-touch/push controls.'},
  {b:'Prestige',c:1,a:1,n:'Induction PIC-16.0 PLUS 2000W',d:'2000W high-power Prestige induction cooktop with dual heat sensors, aerodynamic cooling, and preset Indian menus.'},
  {b:'Prestige',c:3,a:26,n:'Kettle Pkoss 1.5 Ltr',d:'1.5-litre stainless steel electric kettle with wide mouth for easy cleaning, automatic cut-off, and 360-degree swivel power base.'},
  {b:'Prestige',c:3,a:9,n:'Knife 4 Pc Set (2 Knife + 1 Peeler + Board)',d:'4-piece kitchen prep set including two stainless steel knives, a vegetable peeler, and a durable chopping board.'},
  {b:'Prestige',c:3,a:9,n:'Veg Cutter Pvc 8.0',d:'Handy Prestige manual vegetable cutter with sharp stainless steel blades for quick slicing and chopping.'},
  {b:'Prestige',c:0,a:13,n:'Roti Maker',d:'Electric non-stick roti and chapati maker with stainless steel cover, power/ready indicators, and cool-touch pressing handle.'},

  /* === PREMIER (Fry Pan, Tawa, Paniyarapan) === */
  {b:'Premier',c:0,a:14,n:'NS Fry Pan 12 cm',d:'Compact 12 cm non-stick fry pan ideal for tempering tadka, single-egg omelettes, and small portions.'},
  {b:'Premier',c:0,a:10,n:'NS Tawa Supreme',s:['280 mm (01902)','320 mm (019861)'],d:'Heavy-gauge non-stick flat tawa with even heat distribution and sturdy handle for dosas, rotis, and parathas.'},
  {b:'Premier',c:0,a:12,n:'NS Mini Uthappam 7 (280 mm)',d:'280 mm 7-cavity non-stick mini uthappam and pancake pan for making 7 uniform uthappams at once with minimal oil.'},
  {b:'Premier',c:0,a:12,n:'NS Paniyarapan Small With Handle',d:'Non-stick kuzhi paniyaram pan with ergonomic handle for preparing crispy, golden paniyarams using very little oil.'},

  /* === MILTON & TREO (Glass Containers, Flasks, Water Jugs, Bottles, Hotboxes, Lunch Boxes) === */
  {b:'Milton',brands:['Milton','Treo'],c:4,a:7,n:'Treo Woody Cube Glass Container',s:['180 ml (6 Pcs)','310 ml (3 Pcs)','310 ml (6 Pcs)','580 ml','580 ml (2 Pcs)','800 ml','1000 ml','1200 ml','1800 ml','2250 ml'],d:'Treo by Milton modular transparent glass storage container with airtight wood-finish lid, keeping dry groceries, pulses, and snacks fresh and visible.'},
  {b:'Milton',brands:['Milton','Treo'],c:4,a:7,n:'Treo Vintage Glass Container',s:['300 ml (3 Pcs)','750 ml','1000 ml','1200 ml (Wide)','1500 ml','2000 ml'],d:'Treo by Milton vintage-style clear glass jar with leak-resistant lid, ideal for pantry organization, pickles, dry fruits, and kitchen staples.'},
  {b:'Milton',brands:['Milton','Treo'],c:4,a:7,n:'Treo Cube Glass Container 580 ml',d:'580 ml Treo by Milton square glass storage container with airtight lid for compact, stackable pantry storage.'},
  {b:'Milton',c:4,a:31,n:'Flask Thermosteel',s:['300 ml','350 ml','500 ml','750 ml','1000 ml','3000 ml'],d:'Double-walled vacuum-insulated 304 stainless steel Thermosteel flask with copper coating inside to keep beverages piping hot or icy cold for up to 24 hours.'},
  {b:'Milton',c:4,a:31,n:'Flask Duo',s:['350 ml','500 ml','750 ml','1000 ml'],d:'Double-walled Thermosteel Duo flask with a threaded cap that doubles as a drinking cup, keeping drinks hot or cold all day.'},
  {b:'Milton',c:4,a:31,n:'Flask Prudent',s:['350 ml','500 ml','800 ml','1000 ml','1100 ml'],d:'Sleek stainless steel vacuum-insulated flask with leak-proof lid and durable exterior for office, school, and travel.'},
  {b:'Milton',c:4,a:31,n:'Flask SS Elfin',s:['160 ml','300 ml','500 ml','750 ml'],d:'Compact slim-profile Thermosteel flask designed to fit easily in handbags, school bags, and side pockets while retaining temperature.'},
  {b:'Milton',c:4,a:31,n:'Flask Glassy',s:['500 ml','750 ml','1000 ml'],d:'Insulated flask featuring a smooth, easy-clean interior and stylish exterior for hot or cold beverages on the go.'},
  {b:'Milton',c:4,a:31,n:'Flask Classic / Carafe',s:['1500 ml','2000 ml'],d:'Large-capacity insulated beverage carafe with easy-pour spout and handle for serving hot tea, coffee, or cold water at home and meetings.'},
  {b:'Milton',c:4,a:31,n:'Flask Stellar Water Jug',s:['3 Ltr','5 Ltr','8 Ltr'],d:'Insulated Milton Stellar water jug with sturdy carry handle and tap/pour spout to keep drinking water cool for hours during travel and events.'},
  {b:'Milton',c:4,a:31,n:'Flask Stark 900 ml',d:'900 ml vacuum-insulated stainless steel flask with rugged body for daily hydration and travel.'},
  {b:'Milton',c:4,a:31,n:'Flask Atlantis 900 ml',d:'900 ml insulated Milton flask built with food-grade stainless steel for long-lasting temperature retention.'},
  {b:'Milton',c:4,a:31,n:'Flask Apex 1000 ml',d:'1000 ml Thermosteel vacuum flask engineered to keep water, tea, or coffee hot or cold throughout the day.'},
  {b:'Milton',c:4,a:31,n:'Flask Gist 800 ml',d:'800 ml stainless steel insulated flask with leak-proof cap for everyday commuting.'},
  {b:'Milton',c:4,a:31,n:'Flask Kidzy 650 ml',d:'650 ml kid-friendly insulated flask designed for school bags with easy-sip cap and durable finish.'},
  {b:'Milton',c:4,a:31,n:'Flask LID',d:'Replacement Milton flask lid for compatible Thermosteel and insulated flasks.'},
  {b:'Milton',c:4,a:31,n:'Bottle KOOL HEXONE 600 ml',d:'600 ml insulated Kool Hexone water bottle with hexagonal grip and leak-proof cap.'},
  {b:'Milton',c:4,a:31,n:'Bottle SS TUMBLER 400 ml',d:'400 ml stainless steel insulated tumbler bottle with wide mouth for coffee, juices, or water.'},
  {b:'Milton',c:4,a:31,n:'Bottle SS GAIETY 650 ml',d:'650 ml food-grade stainless steel single-wall bottle, lightweight and rust-proof for fridge and daily carry.'},
  {b:'Milton',c:4,a:31,n:'Bottle SS SHINE 800 ml',d:'800 ml polished stainless steel water bottle with leak-proof screw cap.'},
  {b:'Milton',c:4,a:31,n:'Bottle SS AQUA',s:['500 ml','1000 ml'],d:'Classic rust-proof stainless steel Aqua bottle, leak-proof and odor-free for fridge, school, and office.'},
  {b:'Milton',c:4,a:31,n:'Bottle SS ACTIVE 750 ml',d:'750 ml sporty stainless steel water bottle designed for gym, cycling, and daily hydration.'},
  {b:'Milton',c:4,a:31,n:'Bottle SS EACTIVE 1000 ml',d:'1000 ml lightweight stainless steel bottle with secure cap for full-day hydration.'},
  {b:'Milton',c:4,a:31,n:'Bottle SS MAX 800 ml',d:'800 ml durable stainless steel water bottle with wide mouth for easy cleaning and ice cubes.'},
  {b:'Milton',c:4,a:31,n:'Bottle SS Elate 1000 ml',d:'1000 ml stainless steel Elate bottle with sleek finish and leak-proof cap.'},
  {b:'Milton',c:4,a:31,n:'Bottle COPPER AQUA 1000 ml',d:'1000 ml pure copper water bottle crafted for storing drinking water with traditional Ayurvedic benefits and leak-proof cap.'},
  {b:'Milton',c:4,a:31,n:'Bottle Kool Buddy 900 ml',d:'900 ml PU-insulated Kool Buddy water bottle with carry strap to keep water cool outdoors.'},
  {b:'Milton',c:4,a:31,n:'Bottle Kool Crony 1100 ml',d:'1100 ml insulated water bottle with flip/sip cap and ergonomic grip.'},
  {b:'Milton',c:4,a:31,n:'Bottle Kool Brook 1100 ml',d:'1100 ml insulated Kool Brook bottle built for school, sports, and outdoor travel.'},
  {b:'Milton',c:4,a:31,n:'Bottle Ace Flip 1000 ml',d:'1000 ml BPA-free water bottle with convenient one-hand flip-top cap.'},
  {b:'Milton',c:4,a:31,n:'Bottle PRISM 1000 ml',d:'1000 ml textured Prism fridge water bottle, BPA-free and break-resistant.'},
  {b:'Milton',c:4,a:31,n:'Bottle PRIVE 1000 ml',d:'1000 ml clear BPA-free fridge water bottle with tight screw cap.'},
  {b:'Milton',c:4,a:31,n:'Bottle PRIME 1000 ml',d:'1000 ml durable BPA-free everyday water bottle for refrigerator and travel.'},
  {b:'Milton',c:4,a:31,n:'Bottle RRIPPLE 1000 ml',d:'1000 ml ripple-grip BPA-free water bottle designed for easy refrigerator storage.'},
  {b:'Milton',c:4,a:31,n:'Bottle PLEASURE PET 1000 ml',d:'1000 ml food-grade PET water bottle with leak-proof cap.'},
  {b:'Milton',c:4,a:31,n:'Bottle TETRA 1000 ml (3 Pcs Set)',d:'Value pack of 3 BPA-free 1000 ml Tetra fridge water bottles with color-coded caps.'},
  {b:'Milton',c:4,a:32,n:'Hotbox Imperial',s:['1000 ml','1500 ml','2500 ml'],d:'Double-walled PU-insulated casserole with stainless steel inner bowl to keep rotis, rice, and curries hot for hours.'},
  {b:'Milton',c:4,a:32,n:'Hotbox Venice',s:['1500 ml','2500 ml'],d:'Stylish insulated casserole with stainless steel interior and easy-twist locking lid for dining table serving.'},
  {b:'Milton',c:4,a:32,n:'Hotbox Royal',s:['1000 ml','1500 ml','2000 ml','2500 ml','3500 ml'],d:'Classic Milton Royal insulated hotbox with stainless steel inner liner and sturdy side handles.'},
  {b:'Milton',c:4,a:32,n:'Hotbox Marvel',s:['1000 ml','1500 ml','2500 ml','3500 ml','Jr. Gift Set'],d:'PU-insulated Marvel casserole series with locking lid to retain food warmth and freshness.'},
  {b:'Milton',c:4,a:32,n:'Hotbox Galaxia SS Casserole',s:['1000 ml','1500 ml','2500 ml','3500 ml','5000 ml'],d:'All-stainless-steel double-walled insulated Galaxia casserole with sleek mirror finish for direct table serving.'},
  {b:'Milton',c:4,a:32,n:'Hotbox BUFFET 850',d:'850 ml compact insulated buffet hotbox ideal for side dishes, gravies, and individual servings.'},
  {b:'Milton',c:4,a:32,n:'Hotbox Crave 2500 ml',d:'2500 ml insulated casserole with modern exterior and stainless steel inner bowl.'},
  {b:'Milton',c:4,a:32,n:'Hotbox Casserole 2000',d:'2000 ml everyday insulated hotbox casserole for keeping chapatis and meals warm.'},
  {b:'Milton',c:4,a:32,n:'Hotbox ORCHID JR Gift Set (500, 1000, 1500 ml)',d:'3-piece insulated casserole gift set (500 ml, 1000 ml, 1500 ml) with stainless steel interiors.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Econa',s:['2 Container','3 Container','4 Container'],d:'Insulated soft-pouch tiffin with leak-proof stainless steel containers to keep home-cooked lunch fresh and warm.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Cubic Tiffin',s:['Small','Big'],d:'Compact square-shaped insulated tiffin box with stainless steel containers and carry pouch.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Cool Touch Rectangle',s:['600 ml','800 ml'],d:'Rectangular insulated lunch box with stainless steel inner container and clip-lock lid.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Supreme',s:['Small','Big'],d:'Everyday insulated lunch box with stainless steel containers for school and office.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Food Fun',s:['Small','Big'],d:'Lightweight, kid-friendly lunch box with secure clip locks and compact compartments.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Snak Steel',s:['Small','Medium','Big'],d:'Food-grade stainless steel snack box with airtight lid to keep snacks crisp and leak-free.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Steel Snack',s:['Small','Medium','Large'],d:'Durable stainless steel snack and tiffin box with secure side-lock lid.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Steel Pro',s:['250 ml','350 ml'],d:'Compact stainless steel container for chutneys, curds, and small snack portions.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Lunch Tasty',s:['3 Combo','4 Combo'],d:'Multi-container insulated lunch combo with washable carry jacket for full meals.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Brunch Maxx',d:'Executive insulated lunch box set with leak-proof stainless steel containers and zippered bag.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Steely Super Deluxe',d:'Premium multi-container stainless steel tiffin inside a thermal-insulated jacket.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox NewBrunch With Handle 410',d:'Insulated lunch box with built-in carry handle and stainless steel containers.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Brunch With Handle',d:'Convenient carry-handle insulated tiffin box for daily office and travel.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Steel Flat',d:'Slim flat-profile stainless steel lunch box that fits easily into laptop bags and backpacks.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Flatmate Barbie',d:'Themed slim lunch box with stainless steel inner tray and secure clip locks.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Delicious Combo',d:'Multi-box insulated lunch combo with tumbler/bottle and carry pouch.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Ribbon (3 Box)',d:'3-container insulated tiffin set with compact zippered carry bag.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Rishabh Stellar 3',d:'3-container stainless steel lunch box set for organized daily meals.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Meal Combi',d:'All-in-one meal combo tiffin with stainless steel containers for curry, rice, and roti.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Travel Mate',d:'Sturdy insulated travel tiffin box designed for long commutes and trips.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Steel Combi',d:'Stainless steel multi-container lunch box with thermal carry bag.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Small Bite',d:'Compact snack and mini-meal lunch box for kids and light eaters.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Big Bite',d:'Spacious single/multi-compartment lunch box for generous meal portions.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox Corporate',d:'Sleek office lunch box with leak-proof stainless steel containers and smart carry bag.'},
  {b:'Milton',c:4,a:32,n:'Lunchbox New Futron 3 (Electronic)',d:'Electric plug-in heated lunch box with 3 stainless steel containers that warms your meal in minutes.'}
];

var FILTER_CATS=[
  'Cooker and Cookware',
  'Stove',
  'Induction',
  'Chimney',
  'Wet Grinder',
  'Mixer Grinder',
  'Bottles',
  'Hotbox',
  'Containers',
  'Servewares'
];

function getFilterCat(n){
  if(/chimney/i.test(n))return 3;
  if(/induction|infrared/i.test(n))return 2;
  if(/stove/i.test(n))return 1;
  if(/wet grinder/i.test(n))return 4;
  if(/mixi|mixer/i.test(n))return 5;
  if(/flask|bottle/i.test(n))return 6;
  if(/hotbox/i.test(n))return 7;
  if(/container|lunchbox/i.test(n))return 8;
  if(/kettle|knife|veg cutter|ladle|spoon|fork|cutlery/i.test(n))return 9;
  return 0;
}

var ITEMS=RAW.map(function(r,idx){
  return{
    id:idx,
    name:r.n,
    label:r.n,
    brand:r.b,
    brands:r.brands||[r.b],
    cat:r.c,
    fc:getFilterCat(r.n),
    art:r.a,
    imgs:r.imgs||null,
    sizes:r.s||null,
    desc:r.d
  };
});

LIVNEST.data={CATS:CATS,FILTER_CATS:FILTER_CATS,ITEMS:ITEMS};
})();
