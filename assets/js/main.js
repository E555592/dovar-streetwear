
var WHATSAPP = "201067321531";
var SHIP_FEE = 60, FREE_OVER = 2000;

var PRODUCTS = [
 {id:1, cat:"hoodies", catAr:"هوديز", name:"Shadow Oversized Hoodie", ar:"هودي أسود أوفرسايز بجيب كنغر", desc:"هودي قطن تقيل 400 جرام بقصّة أوفرسايز وكابيشون مبطّن. القطعة الأساسية في أي لوك شتوي — بيتلبس لوحده أو تحت بومبر.", price:1450, old:1750, badge:"NEW", img:"assets/img/img-22f224ae33.jpg", colors:[["أسود","#171717"],["رمادي غامق","#4a4a4a"],["زيتوني","#5a5c48"]]},
 {id:2, cat:"hoodies", catAr:"هوديز", name:"Ghost White Hoodie", ar:"هودي أوف وايت نضيف", desc:"هودي أوف وايت بخامة تقيلة وملمس ناعم من جوه. لونه بيفتح أي لوك غامق وبيليق على الكارجو والجينز.", price:1400, old:0, badge:"", img:"assets/img/img-12114d36ac.jpg", colors:[["أوف وايت","#ece7dc"],["بيج","#c9b393"],["أسود","#171717"]]},
 {id:3, cat:"hoodies", catAr:"هوديز", name:"Dune Sand Hoodie", ar:"هودي رملي بدرجة دافية", desc:"درجة رملية دافية مستوحاة من ألوان الصحرا، قصّة واسعة وجيب أمامي كبير. خامة 400 جرام تحافظ على شكلها.", price:1350, old:1600, badge:"-16%", img:"assets/img/img-bab80c1791.jpg", colors:[["رملي","#b99a6b"],["بني","#6e5136"],["أسود","#171717"]]},
 {id:4, cat:"hoodies", catAr:"هوديز", name:"Olive Armor Hoodie", ar:"هودي زيتوني بروح عسكرية", desc:"هودي زيتوني غامق بكابيشون عريض وتفاصيل خياطة قوية. معمول للي بيحب اللوك العسكري من غير مبالغة.", price:1500, old:0, badge:"NEW", img:"assets/img/img-73992f9daf.jpg", colors:[["زيتوني","#5a5c48"],["أسود","#171717"],["رمادي","#6b6b6b"]]},
 {id:5, cat:"tees", catAr:"تيشيرتات", name:"Heavy Black Tee", ar:"تيشيرت أسود قطن تقيل", desc:"تيشيرت أساسي بوزن 240 جرام وياقة متماسكة متوسعش مع الغسيل. قصّة مستقيمة تنفع لوحدها أو طبقة تحت هودي.", price:750, old:900, badge:"-17%", img:"assets/img/img-12c9576f6e.jpg", colors:[["أسود","#171717"],["أبيض","#f0ede6"],["رمادي","#7a7a7a"]]},
 {id:6, cat:"tees", catAr:"تيشيرتات", name:"Stone Grey Tee", ar:"تيشيرت رمادي أوفرسايز", desc:"تيشيرت رمادي حجري بقصّة أوفرسايز وأكمام واسعة. خامة تقيلة واقفة على الجسم بشكل مظبوط.", price:700, old:0, badge:"", img:"assets/img/img-434c3724b5.jpg", colors:[["رمادي","#8a8a8a"],["أسود","#171717"],["زيتوني","#5a5c48"]]},
 {id:7, cat:"tees", catAr:"تيشيرتات", name:"Forest Green Tee", ar:"تيشيرت أخضر غامق", desc:"أخضر غابات غامق بيدي حضور من غير صريخ. قطن 240 جرام وقصّة أوفرسايز مريحة طول اليوم.", price:720, old:0, badge:"NEW", img:"assets/img/img-7e213dafc5.jpg", colors:[["أخضر غامق","#2e5b4c"],["أسود","#171717"],["كحلي","#26314e"]]},
 {id:8, cat:"cargos", catAr:"كارجو", name:"Riot Black Cargo", ar:"كارجو أسود بجيوب جانبية", desc:"بنطلون كارجو أسود بستة جيوب وحزام قابل للتعديل عند الكاحل. قماش متين يتحمّل الحركة والمشاوير الطويلة.", price:1250, old:1500, badge:"-17%", img:"assets/img/img-35446b6442.jpg", colors:[["أسود","#171717"],["زيتوني","#5a5c48"],["رمادي غامق","#454545"]]},
 {id:9, cat:"cargos", catAr:"كارجو", name:"Utility Olive Cargo", ar:"كارجو زيتوني عملي", desc:"كارجو زيتوني بجيوب عملية واسعة وقصّة مستقيمة مريحة. بيشتغل مع أي هودي أو تيشيرت في دولابك.", price:1300, old:0, badge:"", img:"assets/img/img-6b3ec2ea08.jpg", colors:[["زيتوني","#5a5c48"],["بيج","#b3a284"],["أسود","#171717"]]},
 {id:10, cat:"jackets", catAr:"جاكيتات", name:"Olive Bomber Jacket", ar:"بومبر زيتوني مبطّن", desc:"جاكيت بومبر مبطّن بيدفي بجد، سوستة معدنية وجيب داخلي للموبايل. القطعة اللي بتقفل أي لوك شتوي.", price:2400, old:2850, badge:"-16%", img:"assets/img/img-370c9fa65e.jpg", colors:[["زيتوني","#5a5c48"],["أسود","#171717"],["كحلي","#26314e"]]},
 {id:11, cat:"jackets", catAr:"جاكيتات", name:"Night Bomber Jacket", ar:"بومبر غامق للسهرات", desc:"بومبر غامق بقصّة نظيفة وبطانة خفيفة تنفع الخريف والشتا المعتدل. بيتلبس فوق هودي أو تيشيرت.", price:2250, old:0, badge:"NEW", img:"assets/img/img-64e2b6b5a5.jpg", colors:[["أسود","#171717"],["زيتوني غامق","#3f4234"],["رمادي","#5c5c5c"]]},
 {id:12, cat:"caps", catAr:"كابات", name:"DOVAR Black Cap", ar:"كاب أسود بتطريز الشعار", desc:"كاب أسود بستة أجزاء وتطريز DOVAR على الجنب، قفل قابل للتعديل يناسب كل المقاسات.", price:650, old:800, badge:"-19%", img:"assets/img/img-9844db035e.jpg", colors:[["أسود","#171717"],["زيتوني","#5a5c48"]]}
];
var LOOK_IDS = [1, 8, 12];
var SIZES = ["S","M","L","XL","XXL"];

function fmt(n){ return n.toLocaleString("en-US") + " EGP"; }
function byId(id){ for(var i=0;i<PRODUCTS.length;i++) if(PRODUCTS[i].id===id) return PRODUCTS[i]; }

/* Marquees */
(function(){
  var words1 = ["NEW DROP","DOVAR","WINTER 2026","WEAR THE STREET","CASH ON DELIVERY"];
  var words2 = ["OVERSIZED","HEAVY COTTON","HOODIES","CARGOS","BOMBERS","TEES"];
  function fill(el, words){
    var chunk = words.map(function(w){ return "<span>"+w+"<i>✦</i></span>"; }).join("");
    el.innerHTML = chunk + chunk + chunk + chunk;
  }
  fill(document.getElementById("mq1"), words1);
  fill(document.getElementById("mq2"), words2);
})();

/* Product grid */
var grid = document.getElementById("grid");
function renderGrid(filter){
  var list = PRODUCTS.filter(function(p){ return filter==="all" || p.cat===filter; });
  if(!list.length){ grid.innerHTML = '<div class="empty-grid">مفيش قطع في التصنيف ده دلوقتي — جرّب تصنيف تاني.</div>'; return; }
  grid.innerHTML = list.map(function(p,i){
    return '<article class="card" style="animation-delay:'+(i*0.06)+'s">'
      + '<div class="card-media" data-view="'+p.id+'">'
      +   (p.badge ? '<span class="badge'+(p.badge==="NEW"?" dark":"")+'">'+p.badge+'</span>' : '')
      +   '<img src="'+p.img+'" alt="'+p.ar+'" loading="lazy">'
      +   '<button class="quick" data-view="'+p.id+'">عرض سريع — مقاس ولون</button>'
      + '</div>'
      + '<div class="card-body">'
      +   '<div class="card-cat">'+p.catAr+'</div>'
      +   '<div class="card-name">'+p.name+'</div>'
      +   '<p class="card-desc">'+p.ar+'</p>'
      +   '<div class="card-foot"><div><span class="price">'+fmt(p.price)+'</span>'
      +     (p.old ? '<span class="old">'+p.old.toLocaleString("en-US")+'</span>' : '')
      +   '</div><button class="add-btn" data-add="'+p.id+'">ضيف +</button></div>'
      + '</div></article>';
  }).join("");
}
renderGrid("all");

function setFilter(f){
  document.querySelectorAll(".filter").forEach(function(b){ b.classList.toggle("active", b.dataset.filter===f); });
  renderGrid(f);
}
document.getElementById("filters").addEventListener("click", function(e){
  var b = e.target.closest("[data-filter]"); if(b) setFilter(b.dataset.filter);
});
document.querySelectorAll(".cat").forEach(function(c){
  c.addEventListener("click", function(){
    setFilter(c.dataset.cat);
    document.getElementById("shop").scrollIntoView({behavior:"smooth"});
  });
});

/* Shop the look */
(function(){
  var box = document.getElementById("lookPieces"), sum = 0;
  box.innerHTML = LOOK_IDS.map(function(id){
    var p = byId(id); sum += p.price;
    return '<div class="piece"><img src="'+p.img+'" alt="'+p.ar+'">'
      + '<div class="p-info"><div class="p-name">'+p.name+'</div>'
      + '<div class="p-ar">'+p.ar+'</div>'
      + '<div class="p-price">'+fmt(p.price)+'</div></div>'
      + '<button class="piece-add" data-add="'+p.id+'" aria-label="ضيف '+p.ar+' للسلة">+</button></div>';
  }).join("");
  document.getElementById("lookSum").textContent = fmt(sum);
})();

/* ---------- Cart ---------- */
var cart = [];
var overlay = document.getElementById("overlay");
var drawer = document.getElementById("drawer");
var modal = document.getElementById("modal");
var toastTimer = null;

function toast(msg){
  var t = document.getElementById("toast");
  document.getElementById("toastText").textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 2600);
}
function defaultSize(p){ return p.cat === "caps" ? "مقاس واحد" : "M"; }
function addToCart(id, size, color, qty){
  var p = byId(id);
  size = size || defaultSize(p);
  color = color || p.colors[0][0];
  qty = qty || 1;
  var found = null;
  cart.forEach(function(it){ if(it.id===id && it.size===size && it.color===color) found = it; });
  if(found) found.qty += qty;
  else cart.push({id:id, size:size, color:color, qty:qty});
  renderCart(true);
  toast("اتضافت للسلة: " + p.ar + " (" + size + ")");
}
function cartTotals(){
  var sub = 0, count = 0;
  cart.forEach(function(it){ sub += byId(it.id).price * it.qty; count += it.qty; });
  var ship = sub === 0 ? 0 : (sub >= FREE_OVER ? 0 : SHIP_FEE);
  return {sub:sub, ship:ship, grand:sub + ship, count:count};
}
function renderCart(pop){
  var t = cartTotals();
  var cc = document.getElementById("cartCount");
  cc.textContent = t.count;
  if(pop){ cc.classList.remove("pop"); void cc.offsetWidth; cc.classList.add("pop"); }
  document.getElementById("drawerCount").textContent = "(" + t.count + ")";
  var box = document.getElementById("cartItems");
  if(!cart.length){
    box.innerHTML = '<div class="cart-empty"><span class="display">EMPTY</span>'
      + '<p>سلتك فاضية لسه.<br>الدروب الجديد مستنيك في المتجر.</p>'
      + '<button class="btn btn-red" style="margin-top:20px" id="emptyShop">ابدأ التسوق</button></div>';
    var es = document.getElementById("emptyShop");
    if(es) es.addEventListener("click", function(){
      closeAll();
      document.getElementById("shop").scrollIntoView({behavior:"smooth"});
    });
  } else {
    box.innerHTML = cart.map(function(it, i){
      var p = byId(it.id);
      return '<div class="cart-item"><img src="'+p.img+'" alt="'+p.ar+'">'
        + '<div class="ci-info"><div class="ci-name">'+p.name+'</div>'
        + '<div class="ci-meta">'+p.ar+'<br>المقاس: '+it.size+' — اللون: '+it.color+'</div>'
        + '<div class="ci-row"><div class="qty">'
        +   '<button data-dec="'+i+'" aria-label="تقليل">−</button><b>'+it.qty+'</b>'
        +   '<button data-inc="'+i+'" aria-label="زيادة">+</button></div>'
        + '<span class="ci-price">'+fmt(p.price * it.qty)+'</span></div>'
        + '<button class="ci-remove" data-remove="'+i+'">حذف من السلة</button>'
        + '</div></div>';
    }).join("");
  }
  document.getElementById("subTotal").textContent = fmt(t.sub);
  document.getElementById("shipCost").textContent = t.sub === 0 ? "—" : (t.ship === 0 ? "مجاني" : fmt(t.ship));
  document.getElementById("grandTotal").textContent = fmt(t.grand);
  document.getElementById("coSub").textContent = fmt(t.sub);
  document.getElementById("coShip").textContent = t.sub === 0 ? "—" : (t.ship === 0 ? "مجاني" : fmt(t.ship));
  document.getElementById("coGrand").textContent = fmt(t.grand);
  var msg = document.getElementById("shipMsg");
  if(t.sub === 0) msg.textContent = "الشحن مجاني لأي طلب فوق " + fmt(FREE_OVER);
  else if(t.ship === 0) msg.textContent = "مبروك — الشحن مجاني على طلبك";
  else msg.textContent = "ضيف منتجات بـ " + fmt(FREE_OVER - t.sub) + " كمان والشحن يبقى مجاني";
  document.getElementById("shipBar").style.width = Math.min(100, t.sub / FREE_OVER * 100) + "%";
  document.getElementById("goCheckout").disabled = !cart.length;
  document.getElementById("goCheckout").style.opacity = cart.length ? "1" : ".45";
}
renderCart(false);

document.getElementById("cartItems").addEventListener("click", function(e){
  var inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), rem = e.target.closest("[data-remove]");
  if(inc) cart[+inc.dataset.inc].qty++;
  else if(dec){ var i = +dec.dataset.dec; cart[i].qty--; if(cart[i].qty < 1) cart.splice(i,1); }
  else if(rem) cart.splice(+rem.dataset.remove, 1);
  else return;
  renderCart(false);
});

/* Drawer + modal open/close */
function openDrawer(){
  document.getElementById("toast").classList.remove("show");
  showCartView();
  drawer.classList.add("open"); overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeAll(){
  drawer.classList.remove("open"); modal.classList.remove("open"); overlay.classList.remove("open");
  document.body.style.overflow = "";
}
document.getElementById("openCart").addEventListener("click", openDrawer);
document.getElementById("closeDrawer").addEventListener("click", closeAll);
document.getElementById("closeModal").addEventListener("click", closeAll);
overlay.addEventListener("click", closeAll);
document.addEventListener("keydown", function(e){ if(e.key === "Escape") closeAll(); });

function showCartView(){
  document.getElementById("cartView").hidden = false;
  document.getElementById("cartFoot").hidden = false;
  document.getElementById("checkoutView").hidden = true;
  document.getElementById("drawerTitle").innerHTML = 'سلة التسوق <span id="drawerCount">(' + cartTotals().count + ')</span>';
}
document.getElementById("goCheckout").addEventListener("click", function(){
  if(!cart.length) return;
  document.getElementById("cartView").hidden = true;
  document.getElementById("cartFoot").hidden = true;
  document.getElementById("checkoutView").hidden = false;
  document.getElementById("drawerTitle").textContent = "بيانات التوصيل";
  renderCart(false);
});
document.getElementById("backToCart").addEventListener("click", showCartView);

/* Quick view */
var mState = {id:null, size:null, color:null, qty:1};
function openModal(id){
  document.getElementById("toast").classList.remove("show");
  var p = byId(id);
  mState = {id:id, size:defaultSize(p), color:p.colors[0][0], qty:1};
  document.getElementById("mImg").src = p.img;
  document.getElementById("mImg").alt = p.ar;
  document.getElementById("mCat").textContent = p.catAr + " — DOVAR";
  document.getElementById("mName").textContent = p.name;
  document.getElementById("mDesc").textContent = p.desc;
  document.getElementById("mPrice").textContent = fmt(p.price);
  document.getElementById("mOld").textContent = p.old ? p.old.toLocaleString("en-US") + " EGP" : "";
  document.getElementById("mQty").textContent = "1";
  var sizes = p.cat === "caps" ? ["مقاس واحد"] : SIZES;
  document.getElementById("mSizes").innerHTML = sizes.map(function(s){
    return '<button class="size'+(s===mState.size?" active":"")+'" data-size="'+s+'">'+s+'</button>';
  }).join("");
  document.getElementById("mColors").innerHTML = p.colors.map(function(c){
    return '<button class="swatch'+(c[0]===mState.color?" active":"")+'" data-color="'+c[0]+'" aria-label="لون '+c[0]+'"><i style="background:'+c[1]+'"></i></button>';
  }).join("");
  document.getElementById("mColorName").textContent = "— " + mState.color;
  modal.classList.add("open"); overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}
document.getElementById("mSizes").addEventListener("click", function(e){
  var b = e.target.closest("[data-size]"); if(!b) return;
  mState.size = b.dataset.size;
  this.querySelectorAll(".size").forEach(function(x){ x.classList.toggle("active", x === b); });
});
document.getElementById("mColors").addEventListener("click", function(e){
  var b = e.target.closest("[data-color]"); if(!b) return;
  mState.color = b.dataset.color;
  document.getElementById("mColorName").textContent = "— " + mState.color;
  this.querySelectorAll(".swatch").forEach(function(x){ x.classList.toggle("active", x === b); });
});
document.getElementById("mPlus").addEventListener("click", function(){
  mState.qty = Math.min(10, mState.qty + 1);
  document.getElementById("mQty").textContent = mState.qty;
});
document.getElementById("mMinus").addEventListener("click", function(){
  mState.qty = Math.max(1, mState.qty - 1);
  document.getElementById("mQty").textContent = mState.qty;
});
document.getElementById("mAdd").addEventListener("click", function(){
  addToCart(mState.id, mState.size, mState.color, mState.qty);
  closeAll();
  setTimeout(openDrawer, 180);
});

/* Global add / view buttons */
document.addEventListener("click", function(e){
  var add = e.target.closest("[data-add]");
  if(add){ addToCart(+add.dataset.add); return; }
  var view = e.target.closest("[data-view]");
  if(view) openModal(+view.dataset.view);
});
document.getElementById("addLook").addEventListener("click", function(){
  LOOK_IDS.forEach(function(id){
    var p = byId(id), size = defaultSize(p), color = p.colors[0][0], found = null;
    cart.forEach(function(it){ if(it.id===id && it.size===size && it.color===color) found = it; });
    if(found) found.qty++; else cart.push({id:id, size:size, color:color, qty:1});
  });
  renderCart(true);
  toast("اللوك الكامل اتضاف للسلة");
  setTimeout(openDrawer, 350);
});

/* Checkout -> WhatsApp */
document.getElementById("checkoutForm").addEventListener("submit", function(e){
  e.preventDefault();
  if(!cart.length) return;
  var name = document.getElementById("inName").value.trim();
  var phone = document.getElementById("inPhone").value.replace(/[\s-]/g, "");
  var city = document.getElementById("inCity").value.trim();
  var address = document.getElementById("inAddress").value.trim();
  var notes = document.getElementById("inNotes").value.trim();
  var ok = true;
  function check(id, valid){
    document.getElementById(id).classList.toggle("invalid", !valid);
    if(!valid) ok = false;
  }
  check("f-name", name.length >= 2);
  check("f-phone", /^01[0125][0-9]{8}$/.test(phone));
  check("f-city", city.length >= 2);
  check("f-address", address.length >= 5);
  if(!ok){ toast("راجع البيانات المظللة بالأحمر"); return; }
  var t = cartTotals();
  var lines = ["طلب جديد من متجر DOVAR — دوفار", "——————————"];
  cart.forEach(function(it, i){
    var p = byId(it.id);
    lines.push((i+1) + ". " + p.name + " (" + p.ar + ")");
    lines.push("   المقاس: " + it.size + " | اللون: " + it.color + " | الكمية: " + it.qty);
    lines.push("   السعر: " + fmt(p.price * it.qty));
  });
  lines.push("——————————");
  lines.push("المجموع الفرعي: " + fmt(t.sub));
  lines.push("الشحن: " + (t.ship === 0 ? "مجاني" : fmt(t.ship)));
  lines.push("الإجمالي عند الاستلام: " + fmt(t.grand));
  lines.push("——————————");
  lines.push("الاسم: " + name);
  lines.push("الموبايل: " + phone);
  lines.push("المحافظة / المدينة: " + city);
  lines.push("العنوان: " + address);
  if(notes) lines.push("ملاحظات: " + notes);
  lines.push("طريقة الدفع: كاش عند الاستلام");
  var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n"));
  window.open(url, "_blank");
  toast("اتفتح واتساب — ابعت الرسالة عشان تأكد طلبك");
});

/* Scroll reveal */
var io = new IntersectionObserver(function(entries){
  entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
}, {threshold:.05, rootMargin:"0px 0px 160px 0px"});
document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });

