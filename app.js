/* ============ EDIT BUSINESS DETAILS HERE ============ */
const BUSINESS = {
  name: "SIDDI VINAYAKA TRADERS",
  domain: "siddivinayakatraders.in",
  whatsapp: "917601047362",          // digits only, with country code
  phoneText: "+91 76010 47362",
  coords: "16.3832930,77.9275510",
  radiusKm: 20,
  areas: ["Kothakota","Wanaparthy","Pebbair","Amarchinta","Atmakur","Madanapur","Peddamandadi","Nearby NH-44 villages"]
};
/* tint = card colour, ink = text on it, cap/body = bottle drawing colours */
const PRODUCTS = [
  { id:"tata-copper-water", type:"water", name:"TATA Copper Water", short:"Water", tint:"#D9F0FB", ink:"#0B3A57", body:"#8FD3F4", cap:"#0E7AB8", sizes:[
    {code:"250ml", vol:"250 ml", pack:"24", event:true},{code:"500ml", vol:"500 ml", pack:"24", event:true},{code:"1l", vol:"1 litre", pack:"12"},{code:"2l", vol:"2 litre", pack:"9"} ]},
  { id:"coca-cola", type:"cold-drink", name:"Coca-Cola", short:"Coke", tint:"#FBDCD9", ink:"#5E0F0A", body:"#3A1B14", cap:"#D7261B", sizes:[
    {code:"250ml", vol:"250 ml", pack:"24 / 30", event:true},{code:"750ml", vol:"750 ml", pack:"24"},{code:"1.25l", vol:"1.25 litre", pack:"12"},{code:"2.25l", vol:"2.25 litre", pack:"9", event:true} ]},
  { id:"sprite", type:"cold-drink", name:"Sprite", short:"Sprite", tint:"#DDF5DF", ink:"#0E4A1C", body:"#3DBE5B", cap:"#0E8A3A", sizes:[
    {code:"250ml", vol:"250 ml", pack:"24 / 30", event:true},{code:"750ml", vol:"750 ml", pack:"24"},{code:"1.25l", vol:"1.25 litre", pack:"12"},{code:"2.25l", vol:"2.25 litre", pack:"9", event:true} ]},
  { id:"thums-up", type:"cold-drink", name:"Thums Up", short:"Thums Up", tint:"#DDE3F7", ink:"#101E57", body:"#2A1A16", cap:"#1E3FA8", sizes:[
    {code:"250ml", vol:"250 ml", pack:"24 / 30", event:true},{code:"750ml", vol:"750 ml", pack:"24"},{code:"1.25l", vol:"1.25 litre", pack:"12"},{code:"2.25l", vol:"2.25 litre", pack:"9", event:true} ]},
  { id:"maaza", type:"cold-drink", name:"Maaza", short:"Maaza", tint:"#FFE9B8", ink:"#5C3A00", body:"#FFA51F", cap:"#B85F00", sizes:[
    {code:"150ml-250ml", vol:"150 / 250 ml", pack:"30 / 24", event:true},{code:"600ml", vol:"600 ml", pack:"24"},{code:"1.2l", vol:"1.2 litre", pack:"12"},{code:"1.75l", vol:"1.75 litre", pack:"9", event:true} ]},
  { id:"limca", type:"cold-drink", name:"Limca", short:"Limca", tint:"#EDF6C4", ink:"#3B4A06", body:"#D7E86A", cap:"#557A0B", sizes:[
    {code:"250ml", vol:"250 ml", pack:"24 / 30", event:true},{code:"750ml", vol:"750 ml", pack:"24"},{code:"1.25l", vol:"1.25 litre", pack:"12"},{code:"2.25l", vol:"2.25 litre", pack:"9", event:true} ]}
];
/* Function planner: cases per 300 guests (the shop's usual wedding supply). Edit freely. */
const MIX_PER_300 = [ ["tata-copper-water","250ml",20],["tata-copper-water","500ml",10],["thums-up","250ml",12],["sprite","250ml",8],["maaza","150ml-250ml",8],["limca","250ml",4],["coca-cola","1.25l",3] ];
const RESTOCK = [ ["tata-copper-water","1l",6],["coca-cola","750ml",3],["sprite","750ml",3],["thums-up","750ml",4],["maaza","1.2l",2] ];

const T = {
 en:{ tagline:"Kothakota · Wholesale beverages", navBrands:"What we sell", navHome:"Home", orderNow:"Order by the case", getQuote:"Get a quote on WhatsApp", trust:"No account needed. Rates and delivery time confirmed on WhatsApp.", supplyTitle:"What we sell", supplySub:"Packaged drinking water and five cold-drink brands, in every pack size from small function bottles to party bottles. Sold by the full case.", orderLink:"Order", whoTitle:"Who we supply", who1:"Kirana shops and supermarkets", who1s:"Restock your counter and fridge by the case.", who2:"Hotels, restaurants and cool bars", who2s:"Regular supply of water and cold drinks.", who3:"Weddings and functions", who3s:"Tell us the guest count and we suggest the quantities.", ctaTitle:"Ready to order?", ctaSub:"Build your list in a minute, or just message us what you need.", addMore:"+ Add more items", orderTitle:"Build your order", orderSub:"Add cases, then send the list on WhatsApp. We reply with rates and a delivery time.", navCatalog:"Catalogue", navPlanner:"Functions", navDelivery:"Delivery area", call:"Call",
  pillZone:"Delivering within 20 km of Kothakota", h1a:"Cold drinks and water,", h1b:"by the case.",
  lede:"Wholesale supply for shops, hotels and functions within 20 km of Kothakota. Tap the sizes you need and send the list on WhatsApp.", quickHint:"Tap any size to add one case. Tap again for more.",
  pathShop:"I run a shop or hotel", pathShopSub:"Restock by the case", pathEvent:"I'm planning a function", pathEventSub:"Tell us the guest count",
  shelfTag:"6 brands · every pack size", catTitle:"Choose your cases", catSub:"Tap Add next to any size. Mix as many brands and sizes as you need.",
  fAll:"All", fWater:"Drinking water", fCold:"Cold drinks", fEvent:"Small packs for functions",
  rates:"Rates change with season and quantity, so we share them on WhatsApp when you send your list.",
  restockT:"Shop restock · 18 cases", restockS:"6 water (1 L) and 12 mixed cold drinks. Change anything after adding.", addBundle:"Add",
  planTitle:"Planning a function?", planSub:"Slide to your guest count and we suggest a mix of small bottles. Add it, then change anything you like.",
  guestsLbl:"Guests", mixTitle:"Suggested mix", total:"Total", mixAdd:"Add this mix to my order",
  mixNote:"A starting point based on our usual wedding supply. We confirm the final quantities with you on WhatsApp.",
  howTitle:"How ordering works", how1:"Pick your cases", how1s:"Choose brands and sizes here, or use the function planner.",
  how2:"Send the list on WhatsApp", how2s:"Add your shop or function name and village. It opens ready to send.",
  how3:"We confirm and deliver", how3s:"We reply with rates and a delivery time for your area.",
  delTitle:"Where we deliver", delSub:"From our Kothakota warehouse to towns and villages within 20 km, across Wanaparthy District.",
  directions:"Directions", footAddr:"Kothakota, Wanaparthy District, Telangana", waAsk:"Ask on WhatsApp", review:"Review order",
  yourOrder:"Your order", clear:"Clear all", lName:"Shop, hotel or function name", eName:"Please add a name so we know who the order is for.",
  lType:"Ordering for", tKirana:"Kirana / retail shop", tSuper:"Supermarket", tHotel:"Hotel / restaurant", tEvent:"Wedding / function",
  lTown:"Town or village", eTown:"Please tell us where to deliver.", lNotes:"When do you need it? (optional)",
  send:"Send order on WhatsApp", copy:"Copy message", callInstead:"Call instead",
  add:"Add", caseOf:"Case of", water:"Drinking water", cold:"Cold drinks", cases:n=>n===1?"1 case":n+" cases", sizes:n=>n===1?"1 size":n+" sizes",
  inOrder:n=>(n===1?"1 case":n+" cases")+" in order", allVillages:"+ all villages within 20 km", emptyOrder:"Nothing added yet. Tap Add next to any size.",
  added:"Added to your order", cleared:"Order cleared", copied:"Message copied", copyFail:"Could not copy on this device", opening:"Opening WhatsApp…",
  repeat:n=>"Repeat my last order ("+(n===1?"1 case":n+" cases")+")", repeated:"Last order added", less:"Remove one case of", more:"Add one case of", qty:"Cases of" },
 te:{ tagline:"కొత్తకోట · హోల్‌సేల్ పానీయాలు", navBrands:"మా ఉత్పత్తులు", navHome:"హోమ్", orderNow:"కేసుల లెక్కన ఆర్డర్ చేయండి", getQuote:"వాట్సాప్‌లో రేట్లు అడగండి", trust:"అకౌంట్ అవసరం లేదు. రేట్లు, డెలివరీ సమయం వాట్సాప్‌లో ఖరారు చేస్తాం.", supplyTitle:"మేము అమ్మేవి", supplySub:"ప్యాకేజ్డ్ తాగునీరు మరియు ఐదు కూల్ డ్రింక్ బ్రాండ్లు — ఫంక్షన్ల చిన్న బాటిళ్ల నుండి పెద్ద పార్టీ బాటిళ్ల వరకు అన్ని సైజులు. పూర్తి కేసుల లెక్కన అమ్ముతాం.", orderLink:"ఆర్డర్", whoTitle:"మేము ఎవరికి సరఫరా చేస్తాం", who1:"కిరాణా షాపులు, సూపర్‌మార్కెట్లు", who1s:"మీ కౌంటర్, ఫ్రిజ్ కోసం కేసుల లెక్కన స్టాక్.", who2:"హోటళ్లు, రెస్టారెంట్లు, కూల్ బార్లు", who2s:"నీళ్లు, కూల్ డ్రింక్స్ క్రమం తప్పని సరఫరా.", who3:"పెళ్లిళ్లు, ఫంక్షన్లు", who3s:"అతిథుల సంఖ్య చెప్పండి, ఎంత కావాలో మేము సూచిస్తాం.", ctaTitle:"ఆర్డర్ చేయడానికి సిద్ధమా?", ctaSub:"ఒక్క నిమిషంలో లిస్ట్ తయారు చేయండి, లేదా మీకు కావలసినది మెసేజ్ చేయండి.", addMore:"+ మరిన్ని జోడించండి", orderTitle:"మీ ఆర్డర్ తయారు చేయండి", orderSub:"కేసులు జోడించి, లిస్ట్‌ను వాట్సాప్‌లో పంపండి. రేట్లు, డెలివరీ సమయం మేము తెలియజేస్తాం.", navCatalog:"కేటలాగ్", navPlanner:"ఫంక్షన్లు", navDelivery:"డెలివరీ ప్రాంతం", call:"కాల్",
  pillZone:"కొత్తకోట చుట్టూ 20 కి.మీ. లోపు డెలివరీ", h1a:"కూల్ డ్రింక్స్, తాగునీరు", h1b:"కేసుల లెక్కన.",
  lede:"కొత్తకోట చుట్టూ 20 కి.మీ. లోపు షాపులు, హోటళ్లు, ఫంక్షన్లకు హోల్‌సేల్ సరఫరా. కావలసిన సైజులు నొక్కి, లిస్ట్‌ను వాట్సాప్‌లో పంపండి.", quickHint:"ఒక కేసు జోడించడానికి సైజు నొక్కండి. ఇంకా కావాలంటే మళ్లీ నొక్కండి.",
  pathShop:"నాకు షాపు లేదా హోటల్ ఉంది", pathShopSub:"కేసుల లెక్కన స్టాక్ తీసుకోండి", pathEvent:"ఫంక్షన్ ఏర్పాటు చేస్తున్నాను", pathEventSub:"అతిథుల సంఖ్య చెప్పండి",
  shelfTag:"6 బ్రాండ్లు · అన్ని సైజులు", catTitle:"కేసులు ఎంచుకోండి", catSub:"కావలసిన సైజు పక్కన ‘జోడించు’ నొక్కండి. ఎన్ని బ్రాండ్లు, సైజులైనా కలిపి తీసుకోవచ్చు.",
  fAll:"అన్నీ", fWater:"తాగునీరు", fCold:"కూల్ డ్రింక్స్", fEvent:"ఫంక్షన్లకు చిన్న ప్యాక్‌లు",
  rates:"సీజన్, పరిమాణాన్ని బట్టి రేట్లు మారుతాయి. మీరు లిస్ట్ పంపగానే వాట్సాప్‌లో రేట్లు చెబుతాం.",
  restockT:"షాపు స్టాక్ · 18 కేసులు", restockS:"6 నీళ్ల కేసులు (1 లీ.), 12 కూల్ డ్రింక్ కేసులు. జోడించాక మార్చుకోవచ్చు.", addBundle:"జోడించు",
  planTitle:"ఫంక్షన్ ఉందా?", planSub:"అతిథుల సంఖ్యకు స్లైడ్ చేయండి, చిన్న బాటిళ్ల మిక్స్ మేము సూచిస్తాం. జోడించాక మీకు నచ్చినట్టు మార్చుకోండి.",
  guestsLbl:"అతిథులు", mixTitle:"సూచించిన మిక్స్", total:"మొత్తం", mixAdd:"ఈ మిక్స్‌ను ఆర్డర్‌లో జోడించు",
  mixNote:"మా సాధారణ పెళ్లి సరఫరా ఆధారంగా ఇది ఒక అంచనా. చివరి పరిమాణాలు వాట్సాప్‌లో మీతో ఖరారు చేస్తాం.",
  howTitle:"ఆర్డర్ ఎలా చేయాలి", how1:"కేసులు ఎంచుకోండి", how1s:"ఇక్కడ బ్రాండ్లు, సైజులు ఎంచుకోండి లేదా ఫంక్షన్ ప్లానర్ వాడండి.",
  how2:"వాట్సాప్‌లో లిస్ట్ పంపండి", how2s:"మీ షాపు లేదా ఫంక్షన్ పేరు, ఊరు రాయండి. మెసేజ్ సిద్ధంగా తెరుచుకుంటుంది.",
  how3:"మేము ఖరారు చేసి డెలివరీ చేస్తాం", how3s:"రేట్లు, మీ ప్రాంతానికి డెలివరీ సమయం తెలియజేస్తాం.",
  delTitle:"మేము ఎక్కడ డెలివరీ చేస్తాం", delSub:"కొత్తకోట గోదాం నుండి వనపర్తి జిల్లాలో 20 కి.మీ. లోపు పట్టణాలు, గ్రామాలకు.",
  directions:"దారి చూపు", footAddr:"కొత్తకోట, వనపర్తి జిల్లా, తెలంగాణ", waAsk:"వాట్సాప్‌లో అడగండి", review:"ఆర్డర్ చూడండి",
  yourOrder:"మీ ఆర్డర్", clear:"అన్నీ తీసివేయి", lName:"షాపు, హోటల్ లేదా ఫంక్షన్ పేరు", eName:"ఆర్డర్ ఎవరిదో తెలియడానికి పేరు రాయండి.",
  lType:"ఎవరి కోసం", tKirana:"కిరాణా / రిటైల్ షాపు", tSuper:"సూపర్‌మార్కెట్", tHotel:"హోటల్ / రెస్టారెంట్", tEvent:"పెళ్లి / ఫంక్షన్",
  lTown:"ఊరు లేదా గ్రామం", eTown:"ఎక్కడికి డెలివరీ చేయాలో చెప్పండి.", lNotes:"ఎప్పటికి కావాలి? (ఐచ్ఛికం)",
  send:"వాట్సాప్‌లో ఆర్డర్ పంపండి", copy:"మెసేజ్ కాపీ చేయి", callInstead:"కాల్ చేయండి",
  add:"జోడించు", caseOf:"కేసుకు", water:"తాగునీరు", cold:"కూల్ డ్రింక్స్", cases:n=>n+" కేసులు", sizes:n=>n+" సైజులు",
  inOrder:n=>"ఆర్డర్‌లో "+n+" కేసులు", allVillages:"+ 20 కి.మీ. లోపు అన్ని గ్రామాలు", emptyOrder:"ఇంకా ఏమీ జోడించలేదు. కావలసిన సైజు పక్కన ‘జోడించు’ నొక్కండి.",
  added:"ఆర్డర్‌లో జోడించాం", cleared:"ఆర్డర్ ఖాళీ చేశాం", copied:"మెసేజ్ కాపీ అయింది", copyFail:"ఈ ఫోన్‌లో కాపీ కాలేదు", opening:"వాట్సాప్ తెరుచుకుంటోంది…",
  repeat:n=>"నా చివరి ఆర్డర్ మళ్లీ ("+n+" కేసులు)", repeated:"చివరి ఆర్డర్ జోడించాం", less:"ఒక కేసు తగ్గించు:", more:"ఒక కేసు పెంచు:", qty:"కేసులు:" }
};

const $ = id => document.getElementById(id);
const store = { get(k,d){ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} } };
let lang = store.get("svt.lang", null) || ((navigator.language||"").toLowerCase().startsWith("te") ? "te" : "en");
let filter = "all";
const cart = store.get("svt.cart", {});            // "productId::sizeCode" -> qty
const t = k => (T[lang][k] !== undefined ? T[lang][k] : T.en[k]);
const key = (p,s) => p+"::"+s;
const find = k => { const [pid,code]=k.split("::"); const p=PRODUCTS.find(x=>x.id===pid); const s=p&&p.sizes.find(x=>x.code===code); return p&&s?{p,s}:null; };
Object.keys(cart).forEach(k => { if(!find(k) || !(cart[k]>0)) delete cart[k]; });
const totalCases = () => Object.values(cart).reduce((a,b)=>a+b,0);

function bottle(p, cls){
  return '<svg class="bt '+(cls||'')+'" viewBox="0 0 40 110" aria-hidden="true"><rect x="14" y="0" width="12" height="9" rx="2.500" fill="'+p.cap+'"/><path d="M15 9h10v9c0 5 7 8 7 17v66a7 7 0 0 1-7 7H15a7 7 0 0 1-7-7V35c0-9 7-12 7-17z" fill="'+p.body+'"/><rect x="8" y="50" width="24" height="26" fill="#fff" opacity=".9"/><rect x="8" y="50" width="24" height="5" fill="'+p.cap+'"/><path d="M12 38v58" stroke="#fff" stroke-opacity=".35" stroke-width="2.500" stroke-linecap="round"/></svg>';
}
const I_PLUS='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const I_MINUS='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>';

function control(k, fresh){
  const q = cart[k]||0, f = find(k), label = f.p.name+" "+f.s.vol;
  if(!q) return '<button type="button" class="add" data-add="'+k+'" aria-label="'+t("add")+' '+label+'">'+I_PLUS+t("add")+'</button>';
  return '<div class="step'+(fresh?' new':'')+'"><button type="button" data-dec="'+k+'" aria-label="'+t("less")+' '+label+'">'+I_MINUS+'</button><input type="number" inputmode="numeric" min="0" max="999" value="'+q+'" data-qty="'+k+'" aria-label="'+t("qty")+' '+label+'"><button type="button" data-inc="'+k+'" aria-label="'+t("more")+' '+label+'">'+I_PLUS+'</button></div>';
}
function rowHtml(p, s){
  const k = key(p.id, s.code);
  return '<li class="row"><div class="nm"><b>'+s.vol+'</b><small>'+t("caseOf")+' '+s.pack+'</small></div><span data-ctl="'+k+'">'+control(k)+'</span></li>';
}
function renderGrid(){
  if(!$("grid")) return;
  const list = PRODUCTS.filter(p => filter==="all" ? true : filter==="event" ? p.sizes.some(s=>s.event) : p.type===filter);
  $("grid").innerHTML = list.map(p => {
    const sizes = filter==="event" ? p.sizes.filter(s=>s.event) : p.sizes;
    return '<article class="prod" data-prod="'+p.id+'" style="--tint:'+p.tint+';--tint-ink:'+p.ink+';--cap:'+p.cap+'"><div class="prod-top"><span class="got"></span><div><small>'+(p.type==="water"?t("water"):t("cold"))+'</small><h3>'+p.name+'</h3></div>'+bottle(p)+'</div><ul class="rows">'+sizes.map(s=>rowHtml(p,s)).join("")+'</ul></article>';
  }).join("");
  PRODUCTS.forEach(p => badge(p.id));
}
function badge(pid){
  const el = document.querySelector('.prod[data-prod="'+pid+'"]'); if(!el) return;
  const n = Object.keys(cart).filter(k=>k.startsWith(pid+"::")).reduce((a,k)=>a+cart[k],0);
  el.classList.toggle("has", n>0); el.querySelector(".got").textContent = n>0 ? t("inOrder")(n) : "";
}
function renderItems(){
  const ks = Object.keys(cart);
  $("items").innerHTML = ks.length ? ks.map(k => { const f=find(k); return '<li class="row"><div class="nm"><b>'+f.p.name+' · '+f.s.vol+'</b><small>'+t("caseOf")+' '+f.s.pack+'</small></div><span data-ctl="'+k+'">'+control(k)+'</span></li>'; }).join("") : '<li class="empty">'+t("emptyOrder")+'</li>';
  $("clearBtn").hidden = !ks.length;
}
function renderBar(bump){
  const n = totalCases(), lines = Object.keys(cart).length;
  $("bar").classList.toggle("show", n>0); document.body.classList.toggle("has-cart", n>0);
  $("barCount").textContent = t("cases")(n); $("barSub").textContent = t("sizes")(lines)+" · WhatsApp "+BUSINESS.phoneText;
  if(bump){ const b=$("barCount"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
}
function setQty(k, q, opts){
  opts = opts||{}; if(!find(k)) return;
  q = Math.max(0, Math.min(999, parseInt(q,10)||0)); const was = cart[k]||0;
  if(q) cart[k]=q; else delete cart[k];
  store.set("svt.cart", cart);
  document.querySelectorAll('[data-ctl="'+CSS.escape(k)+'"]').forEach(el => {
    const inp = el.querySelector("input");
    if(inp && q && was){ if(document.activeElement!==inp || opts.force) inp.value=q; }
    else el.innerHTML = control(k, !was && q>0);
  });
  if(!q && $("sheet").open) renderItems();
  document.querySelectorAll('[data-quick="'+CSS.escape(k)+'"]').forEach(el => { el.classList.toggle("on", q>0); el.querySelector(".n").textContent = q||""; });
  badge(k.split("::")[0]); renderBar(q!==was && !opts.quiet);
}
function addMany(list, msg){ list.forEach(([p,s,n]) => setQty(key(p,s), (cart[key(p,s)]||0)+n, {quiet:true, force:true})); renderBar(true); toast(msg||t("added")); }

/* function planner */
function mixFor(g){ return MIX_PER_300.map(([p,s,n]) => [p,s,Math.max(1, Math.round(n*g/300))]); }
function renderMix(){
  if(!$("guests")) return;
  const g = +$("guests").value, mix = mixFor(g), r=$("guests");
  $("guestsOut").textContent = g; r.style.setProperty("--p", ((g-r.min)/(r.max-r.min)*100)+"%");
  $("mixList").innerHTML = mix.map(([p,s,n]) => { const f=find(key(p,s)); return '<li><span>'+f.p.name+' · '+f.s.vol+'</span><b>'+t("cases")(n)+'</b></li>'; }).join("");
  $("mixTotal").textContent = t("cases")(mix.reduce((a,m)=>a+m[2],0));
}

/* marketing page: what we sell */
function shortVol(v){ return v.replace(" litre"," L"); }
function renderBrands(){
  if($("bgrid")) $("bgrid").innerHTML = PRODUCTS.map(p => '<a class="bcard" href="order.html#catalog" style="--tint:'+p.tint+';--tint-ink:'+p.ink+'"><div><small>'+(p.type==="water"?t("water"):t("cold"))+'</small><h3>'+p.name+'</h3></div><div class="sz">'+p.sizes.map(s=>'<span>'+shortVol(s.vol)+'</span>').join("")+'</div><span class="ord">'+t("orderLink")+' <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>'+bottle(p)+'</a>').join("");
  if($("brandline")) $("brandline").innerHTML = PRODUCTS.map(p=>'<span>'+p.name+'</span>').join("");
}
const on = (id, ev, fn) => { const el=$(id); if(el) el.addEventListener(ev, fn); };

/* hero: the whole catalogue as one tappable case (hatke) or supply list (classy) */
function capTxt(v){ v=v.split(" / ").pop(); return v.indexOf("litre")>0 ? ["<b>"+v.replace(" litre","")+"</b><i>L</i>"] : ["<b>"+v.replace(" ml","")+"</b><i>ml</i>"]; }
function qBtn(p, s, cls, inner, i){
  const k=key(p.id,s.code), q=cart[k]||0;
  return '<button type="button" class="q '+cls+(q?' on':'')+'" data-quick="'+k+'" style="--cap:'+p.cap+';--i:'+i+'" aria-label="'+t("more")+' '+p.name+' '+s.vol+'">'+inner+'<span class="n">'+(q||"")+'</span></button>';
}
function renderHero(){
  const m=$("matrix"); if(!m) return;
  if(document.documentElement.dataset.look==="classy"){
    m.innerHTML = '<div class="ledger">'+PRODUCTS.map(p => '<div class="lrow"><div class="lname"><b>'+p.name+'</b><small>'+(p.type==="water"?t("water"):t("cold"))+'</small></div><div class="lsz">'+p.sizes.map((s,i)=>qBtn(p,s,"sz",shortVol(s.vol.split(" / ").pop()),i)).join("")+'</div></div>').join("")+'</div>';
  } else {
    let cells=""; for(let r=0;r<4;r++) PRODUCTS.forEach((p,c) => { cells += qBtn(p,p.sizes[r],"cap",'<span class="c">'+capTxt(p.sizes[r].vol)+'</span>', r*6+c); });
    m.innerHTML = '<div class="crate"><div class="crate-h">'+PRODUCTS.map(p=>'<span>'+p.short+'</span>').join("")+'</div><div class="crate-b">'+cells+'</div></div>';
  }
}

/* language */
function applyLang(){
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(el => { const v=t(el.dataset.t); if(typeof v==="string") el.textContent=v; });
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang===lang)));
  renderBrands(); renderHero();
  document.querySelectorAll("[data-look-set]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lookSet===document.documentElement.dataset.look)));
  if($("towns")) $("towns").innerHTML = BUSINESS.areas.map((a,i)=>'<span'+(i===0?' class="hub"':'')+'>'+a+'</span>').join("")+'<span>'+t("allVillages")+'</span>';
  renderGrid(); renderItems(); renderBar(false); renderMix(); renderRepeat();
}

/* order message */
const buyer = store.get("svt.buyer", {});
function message(){
  const name=$("bName").value.trim(), town=$("bTown").value.trim(), notes=$("bNotes").value.trim(), ks=Object.keys(cart);
  const lines = ks.map((k,i)=>{ const f=find(k); return (i+1)+". "+f.p.name+" — "+f.s.vol+" (case of "+f.s.pack+"): *"+cart[k]+" "+(cart[k]===1?"case":"cases")+"*"; }).join("\n");
  return "Hello *"+BUSINESS.name+"* (Kothakota),\nWholesale order from "+BUSINESS.domain+":\n\n*Name:* "+name+"\n*Ordering for:* "+$("bType").value+"\n*Delivery to:* "+town+"\n"+(notes?"*Needed by:* "+notes+"\n":"")+"\n*Order ("+totalCases()+" cases):*\n"+lines+"\n\nPlease share rates and delivery time.";
}
function validate(){
  const okN=!!$("bName").value.trim(), okT=!!$("bTown").value.trim();
  $("fName").classList.toggle("bad",!okN); $("fTown").classList.toggle("bad",!okT);
  if(!okN) $("bName").focus(); else if(!okT) $("bTown").focus();
  return okN && okT && totalCases()>0;
}
function saveBuyer(){ store.set("svt.buyer", {name:$("bName").value.trim(), type:$("bType").value, town:$("bTown").value.trim()}); }
function renderRepeat(){ if(!$("repeat")) return; const last=store.get("svt.last", null), n=last?Object.values(last).reduce((a,b)=>a+b,0):0; $("repeat").classList.toggle("show", n>0 && totalCases()===0); if(n) $("repeatTxt").textContent=t("repeat")(n); }
let toastT; function toast(m){ const el=$("toast"); el.textContent=m; el.classList.add("show"); clearTimeout(toastT); toastT=setTimeout(()=>el.classList.remove("show"),2200); }
const wa = text => window.open("https://wa.me/"+BUSINESS.whatsapp+"?text="+encodeURIComponent(text), "_blank", "noopener,noreferrer");

/* events */
document.addEventListener("click", e => {
  const qk=e.target.closest("[data-quick]"), lk=e.target.closest("[data-look-set]");
  if(qk){ setQty(qk.dataset.quick, (cart[qk.dataset.quick]||0)+1, {force:true}); return; }
  if(lk){ document.documentElement.dataset.look=lk.dataset.lookSet; store.set("svt.look", lk.dataset.lookSet); applyLang(); return; }
  const a=e.target.closest("[data-add]"), i=e.target.closest("[data-inc]"), d=e.target.closest("[data-dec]"), c=e.target.closest("[data-f]"), l=e.target.closest("[data-lang]");
  if(a){ setQty(a.dataset.add, 1); const n=document.querySelector('[data-ctl="'+CSS.escape(a.dataset.add)+'"] [data-inc]'); if(n) n.focus({preventScroll:true}); }
  else if(i) setQty(i.dataset.inc, (cart[i.dataset.inc]||0)+1, {force:true});
  else if(d) setQty(d.dataset.dec, (cart[d.dataset.dec]||0)-1, {force:true});
  else if(c){ filter=c.dataset.f; document.querySelectorAll("[data-f]").forEach(b=>b.setAttribute("aria-pressed", String(b===c))); renderGrid(); }
  else if(l){ lang=l.dataset.lang; store.set("svt.lang", lang); applyLang(); }
});
document.addEventListener("change", e => { const q=e.target.closest("[data-qty]"); if(q) setQty(q.dataset.qty, q.value, {force:true}); });
document.addEventListener("focusin", e => { if(e.target.matches("[data-qty]")) e.target.select(); });
on("guests","input", renderMix);
on("mixAdd","click", () => { addMany(mixFor(+$("guests").value)); if(!$("bType").dataset.touched) $("bType").value="Wedding / Event Organizer"; });
on("restockBtn","click", () => addMany(RESTOCK));
on("repeatBtn","click", () => { const last=store.get("svt.last", {}); addMany(Object.keys(last).filter(find).map(k=>{ const [p,s]=k.split("::"); return [p,s,last[k]]; }), t("repeated")); renderRepeat(); });
$("barBtn").addEventListener("click", () => { renderItems(); $("sheet").showModal(); });
$("sheetX").addEventListener("click", () => $("sheet").close());
$("sheet").addEventListener("click", e => { if(e.target===$("sheet")) $("sheet").close(); });
$("clearBtn").addEventListener("click", () => { Object.keys(cart).forEach(k=>setQty(k,0,{quiet:true})); renderItems(); $("sheet").close(); toast(t("cleared")); renderRepeat(); });
$("bType").addEventListener("change", () => { $("bType").dataset.touched="1"; });
["bName","bTown"].forEach(id => $(id).addEventListener("input", () => $(id).closest(".f").classList.remove("bad")));
$("sendBtn").addEventListener("click", () => { if(!validate()) return; saveBuyer(); store.set("svt.last", Object.assign({}, cart)); wa(message()); toast(t("opening")); });
$("copyBtn").addEventListener("click", async () => { if(!validate()) return; try{ await navigator.clipboard.writeText(message()); toast(t("copied")); }catch(err){ toast(t("copyFail")); } });
document.querySelectorAll("[data-wa]").forEach(b => b.addEventListener("click", () => wa("Hello *"+BUSINESS.name+"* (Kothakota),\nI would like wholesale rates for drinking water and cold drinks.\n• Shop / function name:\n• Town / village:\n• Brands, sizes and cases needed:")));
$("addMore").addEventListener("click", e => { if($("grid")){ e.preventDefault(); $("sheet").close(); $("catalog").scrollIntoView(); } });

/* init */
document.querySelectorAll("[data-tel]").forEach(a => a.href="tel:+"+BUSINESS.whatsapp);
document.querySelectorAll("[data-phone]").forEach(s => s.textContent=BUSINESS.phoneText);
document.querySelectorAll("[data-maps]").forEach(a => a.href="https://www.google.com/maps?q="+BUSINESS.coords);
$("townList").innerHTML = BUSINESS.areas.slice(0,7).map(a=>'<option value="'+a+'">').join("");
if($("shelf")) $("shelf").insertAdjacentHTML("beforeend", [0,1,2,3,4,5,0].map(i=>bottle(PRODUCTS[i])).join(""));
$("yr").textContent = new Date().getFullYear();
if(buyer.name) $("bName").value=buyer.name; if(buyer.town) $("bTown").value=buyer.town; if(buyer.type){ $("bType").value=buyer.type; $("bType").dataset.touched="1"; }
applyLang();
