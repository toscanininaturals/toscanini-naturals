const LOGO='fddbd6867fc1dac3b926308d5aa4c23a29f9405d68156a62ab8eb95e93c7e89c.jpg';
const SERUM='0187a0f77e6cc14d9abf876fe10885ce559f9787de48f2095cf3b3068cbfea42.jpg';
const SUN='d9467a9a45a4ec1d341c430ac1f7da79b37cc0830781345015660f1956411e32.jpg';
const SHAMPOO='f05bf61407d957cbf4bd9f1014e8cb1cb778da55863adb8dd8f684a5abddd134.jpg';
const SPLASH='92d73de7453b387347a9fdfb543577a7bf17b7e91d27701509cd9e67ce67ba77.jpg';
const ADMINS=['toscanininaturals@gmail.com','drasmaashanan111@gmail.com','kareememad12007925@gmail.com'];
const CATS={all:'الكل',hair:'عناية بالشعر',skin:'عناية بالبشرة',body:'عناية بالجسم',splash:'بادي سبلاش وعطور',offers:'العروض'};
const DEFAULTS=[
{id:'anti-frizz-serum',nameAr:'سيرم التساقط والهيشان',nameEn:'Anti-Frizz Hair Fall Serum',cat:'hair',price:180,oldPrice:0,img:SERUM,desc:'سيرم طبيعي للعناية بالشعر وتقليل الهيشان ودعم مظهر شعر صحي وناعم.',variants:[],offer:false,best:true},
{id:'growth-serum',nameAr:'سيرم التطويل والكثافة',nameEn:'Hair Growth Oil Serum',cat:'hair',price:190,oldPrice:0,img:SERUM,desc:'زيت وسيرم للعناية بفروة الرأس ودعم طول وكثافة الشعر ضمن روتين منتظم.',variants:[],offer:false,best:true},
{id:'anti-dandruff-shampoo',nameAr:'شامبو القشرة',nameEn:'Anti-Dandruff Shampoo',cat:'hair',price:120,oldPrice:0,img:SHAMPOO,desc:'شامبو للعناية بفروة الرأس والمساعدة على تقليل القشرة مع تنظيف لطيف.',variants:[],offer:false,best:true},
{id:'hair-cream',nameAr:'كريم مرطب للشعر',nameEn:'Hair Moisturizing Cream',cat:'hair',price:110,oldPrice:0,img:LOGO,imgClass:'contain',desc:'كريم ترطيب يومي يمنح الشعر نعومة وسهولة في التصفيف.',variants:[],offer:false,best:false},
{id:'sunblock',nameAr:'واقي الشمس SPF50',nameEn:'SunBlock SPF50',cat:'skin',price:220,oldPrice:0,img:SUN,imgClass:'crop-top',desc:'واقي شمس SPF50 للوجه والجسم، مناسب للاستخدام اليومي قبل التعرض للشمس.',variants:[],offer:true,best:true},
{id:'purity-soap',nameAr:'صابون النقاء',nameEn:'Purity Soap',cat:'skin',price:60,oldPrice:0,img:LOGO,imgClass:'contain',desc:'صابون لطيف للتنظيف اليومي والعناية بالبشرة.',variants:[],offer:false,best:false},
{id:'lip-gloss',nameAr:'ليب جلوس فراولة / خوخ',nameEn:'Lip Gloss Strawberry / Peach',cat:'skin',price:85,oldPrice:0,img:LOGO,imgClass:'contain',desc:'ليب جلوس بلمعة ناعمة ونكهات محببة.',variants:['فراولة Strawberry','خوخ Peach'],offer:false,best:true},
{id:'body-butter',nameAr:'بادي باتر',nameEn:'Body Butter',cat:'body',price:150,oldPrice:0,img:LOGO,imgClass:'contain',desc:'زبدة جسم غنية للترطيب العميق ونعومة تدوم.',variants:[],offer:false,best:true},
{id:'splash-men',nameAr:'بادي سبلاش رجالي',nameEn:'Body Splash For Men',cat:'splash',price:130,oldPrice:0,img:SPLASH,desc:'اختار عطرك المفضل من مجموعة توسكانيني الرجالية.',variants:['Laxis','Strong With You','Sauvage'],offer:true,best:true},
{id:'splash-women',nameAr:'بادي سبلاش بناتي',nameEn:'Body Splash For Women',cat:'splash',price:130,oldPrice:0,img:SPLASH,desc:'اختاري ريحتك المفضلة من مجموعة توسكانيني البناتية.',variants:['Vanilla Heaven','Victoria Secret','Velvet Sugar'],offer:true,best:true}];
const GOVS=['الفيوم','القاهرة','الجيزة','الإسكندرية','الدقهلية','الشرقية','الغربية','المنوفية','القليوبية','البحيرة','كفر الشيخ','دمياط','بورسعيد','الإسماعيلية','السويس','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','بني سويف','مطروح','شمال سيناء','جنوب سيناء','البحر الأحمر','الوادي الجديد'];
let products=[...DEFAULTS],cart=JSON.parse(localStorage.getItem('tn_cart')||'[]'),favs=JSON.parse(localStorage.getItem('tn_favs')||'[]'),activeCat='all',query='',showFavs=false,user=null,db=null,auth=null,uploadedImage='';
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),money=n=>Number(n||0).toLocaleString('ar-EG')+' جنيه';
function toast(m){const t=$('toast');t.textContent=m;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),3200)}
function driveUrl(u){if(!u)return LOGO;let m=String(u).match(/drive\.google\.com\/file\/d\/([^/]+)/)||String(u).match(/[?&]id=([^&]+)/);if(m&&String(u).includes('drive.google'))return 'https://drive.google.com/thumbnail?id='+m[1]+'&sz=w1000';return u}
try{firebase.initializeApp({apiKey:'AIzaSyDRRVpdw98SYG-FCP1LAjvMbVFsN3Lc6yY',authDomain:'toscanini-naturals.firebaseapp.com',projectId:'toscanini-naturals',storageBucket:'toscanini-naturals.firebasestorage.app',messagingSenderId:'349098507506',appId:'1:349098507506:web:15e797d4e4d8e487b6646b'});auth=firebase.auth();db=firebase.firestore()}catch(e){console.warn(e)}
function renderCats(){const icons={hair:['💆‍♀️',SERUM],skin:['🌸',SUN],body:['🧴',LOGO],splash:['🌺',SPLASH],offers:['🎁',LOGO]};$('catRow').innerHTML=Object.keys(icons).map(k=>`<button class="cat ${activeCat===k?'active':''}" data-cat="${k}"><span class="circle"><img src="${icons[k][1]}" alt="${CATS[k]}"></span>${CATS[k]}</button>`).join('');$('filters').innerHTML=Object.keys(CATS).map(k=>`<button class="filter ${activeCat===k?'active':''}" data-cat="${k}">${CATS[k]}</button>`).join('');document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{activeCat=b.dataset.cat;showFavs=false;render();document.getElementById('products').scrollIntoView({behavior:'smooth'})})}
function filtered(){return products.filter(p=>(showFavs?favs.includes(p.id):activeCat==='all'||p.cat===activeCat||(activeCat==='offers'&&p.offer))&&(!query||(p.nameAr+' '+p.nameEn+' '+p.desc).toLowerCase().includes(query)))}
function render(){renderCats();$('productsTitle').textContent=showFavs?'المفضلة':activeCat==='all'?'الأكثر مبيعاً':CATS[activeCat];const list=filtered();$('emptyMsg').classList.toggle('hidden',list.length>0);$('productGrid').innerHTML=list.map(p=>`<article class="product"><button class="fav" data-fav="${p.id}" aria-label="المفضلة">${favs.includes(p.id)?'♥':'♡'}</button>${p.offer?'<span class="badge">عرض</span>':''}<div class="pimg" data-view="${p.id}"><img class="${p.imgClass||''}" src="${esc(driveUrl(p.img))}" alt="${esc(p.nameEn)}" loading="lazy" onerror="this.src='${LOGO}';this.className='contain'"></div><div class="pbody"><span class="pcat">${CATS[p.cat]||p.cat}</span><h3>${esc(p.nameAr)}</h3><div class="pen">${esc(p.nameEn)}</div><p class="pdesc">${esc(p.desc)}</p>${p.variants&&p.variants.length?`<select class="variant" id="v-${p.id}">${p.variants.map(v=>`<option>${esc(v)}</option>`).join('')}</select>`:''}<div><span class="price">${money(p.price)}</span>${p.oldPrice>p.price?`<span class="old">${money(p.oldPrice)}</span>`:''}</div><button class="add" data-add="${p.id}">أضف إلى السلة</button></div></article>`).join('');document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>addCart(b.dataset.add));document.querySelectorAll('[data-fav]').forEach(b=>b.onclick=()=>{const id=b.dataset.fav;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];localStorage.setItem('tn_favs',JSON.stringify(favs));render()});document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>viewProduct(b.dataset.view));renderAdminProducts()}
function viewProduct(id){const p=products.find(x=>x.id===id);if(!p)return;$('productModalBox').innerHTML=`<button class="close" data-close="productModal">×</button><img src="${esc(driveUrl(p.img))}" style="width:100%;height:320px;object-fit:cover;border-radius:18px" onerror="this.src='${LOGO}'"><h2>${esc(p.nameAr)}</h2><p>${esc(p.nameEn)}</p><p>${esc(p.desc)}</p><p class="price">${money(p.price)}</p>${p.variants&&p.variants.length?`<select class="variant" id="v-${p.id}">${p.variants.map(v=>`<option>${esc(v)}</option>`).join('')}</select>`:''}<button class="cta wide" id="modalAdd">أضف إلى السلة</button>`;$('productModal').classList.remove('hidden');bindClose();$('modalAdd').onclick=()=>{addCart(id);$('productModal').classList.add('hidden')}}
function addCart(id){const p=products.find(x=>x.id===id),sel=$('v-'+id),variant=sel?sel.value:'';const key=id+'|'+variant,ex=cart.find(x=>x.key===key);if(ex)ex.qty++;else cart.push({key,id,nameAr:p.nameAr,nameEn:p.nameEn,variant,price:Number(p.price),img:p.img,qty:1});saveCart();toast('تمت الإضافة إلى السلة 🛒')}
function saveCart(){localStorage.setItem('tn_cart',JSON.stringify(cart));renderCart()}
function totals(){const sub=cart.reduce((s,x)=>s+x.price*x.qty,0);const pickup=$('cDelivery')&&$('cDelivery').value==='pickup';const gov=$('cGov')?$('cGov').value:'';const ship=!cart.length||pickup||gov==='الفيوم'?0:80;return{sub,ship,total:sub+ship}}
function renderCart(){$('cartCount').textContent=cart.reduce((s,x)=>s+x.qty,0);$('cartItems').innerHTML=cart.length?cart.map((x,i)=>`<div class="cart-item"><img src="${esc(driveUrl(x.img))}" onerror="this.src='${LOGO}'"><div><b>${esc(x.nameAr)}</b><br><small>${esc(x.variant||x.nameEn)}</small><br>${money(x.price)}</div><div class="qty"><button data-q="${i}|-1">−</button><b>${x.qty}</b><button data-q="${i}|1">+</button></div></div>`).join(''):'<p class="empty">السلة فارغة</p>';document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const[i,d]=b.dataset.q.split('|');cart[i].qty+=Number(d);if(cart[i].qty<1)cart.splice(i,1);saveCart()});const t=totals();$('cartTotals').innerHTML=`المجموع الفرعي: ${money(t.sub)}<br>التوصيل: ${t.ship===0?'مجاني':money(t.ship)}<br>الإجمالي: ${money(t.total)}`}
function orderData(){const t=totals();return{customer:{name:$('cName').value.trim(),phone:$('cPhone').value.trim(),gov:$('cGov').value,city:$('cCity').value.trim(),address:$('cAddress').value.trim(),notes:$('cNotes').value.trim(),email:user?user.email:'',uid:user?user.uid:''},items:cart,subtotal:t.sub,shipping:t.ship,total:t.total,delivery:$('cDelivery').value,payment:$('cPayment').value,status:'جديد',createdAt:new Date().toISOString()}}
function orderText(o){return `طلب جديد من Toscanini Naturals\nالاسم: ${o.customer.name}\nالموبايل: ${o.customer.phone}\nالمحافظة: ${o.customer.gov} ${o.customer.city}\nالعنوان: ${o.customer.address}\nالاستلام: ${o.delivery==='pickup'?'استلام من المكان':'توصيل'}\nالدفع: ${o.payment}\n\n${o.items.map(x=>`- ${x.nameAr} ${x.variant?'('+x.variant+')':''} × ${x.qty} = ${x.price*x.qty} جنيه`).join('\n')}\nالتوصيل: ${o.shipping} جنيه\nالإجمالي: ${o.total} جنيه\nملاحظات: ${o.customer.notes}`}
async function submitOrder(e){e.preventDefault();if(!cart.length)return toast('السلة فارغة');const o=orderData();try{if(db)await db.collection('orders').add({...o,createdAt:firebase.firestore.FieldValue.serverTimestamp()});if(db&&user)await db.collection('customers').doc(user.uid).set({name:o.customer.name,phone:o.customer.phone,email:user.email,gov:o.customer.gov,city:o.customer.city,address:o.customer.address,updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});toast('تم استلام طلبك بنجاح 🌸 سنتواصل معك للتأكيد');cart=[];saveCart();$('cartDrawer').classList.add('hidden')}catch(err){console.error(err);toast('تعذر إرسال الطلب، أرسليه واتساب من الزر الأخضر')}}
function isAdmin(){return user&&ADMINS.includes((user.email||'').toLowerCase())}

/* Product-only images, client admin, responsive polish v5 */
const IMG2={'growth-serum':'327566609f45bc6198e6fd60ceff097d9abbd4a5af947f0cb37495154d4177e6.jpg','lip-gloss':'904ca1ae336baabe93b131ceca294901cce673b0360bfa59fe6296e41d819419.jpg','splash-women':'8399765f64069959d293014bfb4011d3acde1e3d9c539d213651cc389bbf7ae4.jpg','splash-men':'4e710ce8cbcdd15e38b9286cce0f1d71cf40ead13f929d2f9695887350a0192a.jpg','sunblock':LOGO};
DEFAULTS.forEach(p=>{if(IMG2[p.id]){p.img=IMG2[p.id];p.imgClass=p.id==='sunblock'?'contain':''}});
products=products.map(p=>IMG2[p.id]?{...p,img:IMG2[p.id],imgClass:p.id==='sunblock'?'contain':''}:p);
renderCats=function(){const icons={hair:SERUM,skin:'904ca1ae336baabe93b131ceca294901cce673b0360bfa59fe6296e41d819419.jpg',body:LOGO,splash:'e468308533c2d5cd63237130c121affb3880b71cc7d1f619d1c1767c8fbf5066.jpg',offers:'93f51eabe9cab7f3380634dde41f389cc222ea7e97df681db3d98e216746abdb.jpg'};$('catRow').innerHTML=Object.keys(icons).map(k=>`<button class="cat ${activeCat===k?'active':''}" data-cat="${k}"><span class="circle"><img src="${icons[k]}" alt="${CATS[k]}"></span>${CATS[k]}</button>`).join('');$('filters').innerHTML=Object.keys(CATS).map(k=>`<button class="filter ${activeCat===k?'active':''}" data-cat="${k}">${CATS[k]}</button>`).join('');document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{activeCat=b.dataset.cat;showFavs=false;render();document.getElementById('products').scrollIntoView({behavior:'smooth'})})};
(function(){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&family=Almarai:wght@400;700;800&display=swap';document.head.appendChild(l);const s=document.createElement('style');s.textContent=`body{font-family:'Tajawal','Almarai','Cairo',system-ui,sans-serif}h1,h2,h3,.cta,.add{font-family:'Almarai','Cairo',sans-serif}.brand{height:92px;overflow:hidden;display:flex;align-items:center}.brand .logo{height:158px;width:230px;max-width:54vw;object-fit:contain}.pimg{aspect-ratio:4/5}.pimg img{object-position:center}.grid{gap:20px}@media(max-width:1024px){.grid{grid-template-columns:repeat(3,1fr)}}@media(max-width:800px){.grid{grid-template-columns:repeat(2,1fr);gap:12px}.brand{height:78px}.brand .logo{height:138px;width:198px}.hero{min-height:320px}.cat .circle{width:70px;height:70px}}@media(max-width:430px){.hero{grid-template-columns:1.05fr .95fr;margin:10px}.hero-text{padding:22px 14px}.hero h1{font-size:29px}.hero p{font-size:14px}.cta{padding:11px 22px;font-size:15px}.topbar{font-size:11px}.mainnav{font-size:13px;gap:13px}.pdesc{display:none}.price{font-size:18px}.wa-float{bottom:84px;padding:11px 15px;font-size:14px}}@media(min-width:801px){.bottomnav{display:none}body{padding-bottom:0}.wa-float{bottom:24px}}`;document.head.appendChild(s)})();
async function loadProducts(){if(!db)return;try{const s=await db.collection('products').get();if(!s.empty){products=s.docs.map(d=>({id:d.id,...d.data()}));render()}}catch(e){console.warn(e)}}
function renderAdminProducts(){const el=$('adminProducts');if(!el||!isAdmin())return;el.innerHTML=products.map(p=>`<div class="admin-row"><b>${esc(p.nameAr)}</b> — ${money(p.price)}<br><small>${esc(p.nameEn)} • ${CATS[p.cat]||p.cat}</small><br><button data-edit="${p.id}">تعديل</button><button data-del="${p.id}">حذف</button></div>`).join('');el.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>editProduct(b.dataset.edit));el.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(confirm('حذف المنتج؟')){await db.collection('products').doc(b.dataset.del).delete();await loadProducts();toast('تم الحذف')}})}
function editProduct(id){const p=products.find(x=>x.id===id);$('pId').value=p.id;$('pNameAr').value=p.nameAr;$('pNameEn').value=p.nameEn;$('pCat').value=p.cat;$('pPrice').value=p.price;$('pOldPrice').value=p.oldPrice||'';$('pDesc').value=p.desc||'';$('pVariants').value=(p.variants||[]).join(', ');$('pImage').value=p.img&&!p.img.startsWith('data:')?p.img:'';uploadedImage=p.img&&p.img.startsWith('data:')?p.img:'';$('pOffer').checked=!!p.offer;$('pBest').checked=!!p.best;showPreview(driveUrl(p.img));window.scrollTo({top:$('admin').offsetTop,behavior:'smooth'})}
function showPreview(src){const i=$('pPreview');i.src=src;i.classList.remove('hidden')}
async function loadAdminData(){if(!isAdmin()||!db)return;try{const o=await db.collection('orders').orderBy('createdAt','desc').limit(50).get();$('adminOrders').innerHTML=o.empty?'لا توجد طلبات بعد.':o.docs.map(d=>{const x=d.data();return `<div class="admin-row"><b>${esc(x.customer?.name||'')}</b> — ${esc(x.customer?.phone||'')}<br>${esc(x.customer?.gov||'')} ${esc(x.customer?.city||'')} ${esc(x.customer?.address||'')}<br>${(x.items||[]).map(i=>esc(i.nameAr)+' '+esc(i.variant||'')+' × '+i.qty).join('، ')}<br><b>الإجمالي ${money(x.total)}</b> • ${esc(x.payment||'')} • ${esc(x.status||'')}<br><a target="_blank" href="https://wa.me/2${esc(x.customer?.phone||'')}">واتساب العميل</a></div>`}).join('');const c=await db.collection('customers').limit(100).get();$('adminCustomers').innerHTML=c.empty?'لا يوجد عملاء مسجلون بعد.':c.docs.map(d=>{const x=d.data();return `<div class="admin-row"><b>${esc(x.name||'')}</b><br>${esc(x.email||'')} ${esc(x.phone||'')}<br>${esc(x.gov||'')} ${esc(x.city||'')}</div>`}).join('')}catch(e){$('adminOrders').textContent='تعذر تحميل الطلبات: '+e.message}}
function bindClose(){document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).classList.add('hidden'))}
function init(){$('cGov').innerHTML='<option value="">المحافظة</option>'+GOVS.map(g=>`<option>${g}</option>`).join('');render();renderCart();bindClose();loadProducts();
$('cartBtn').onclick=$('cartBtn2').onclick=()=>{renderCart();$('cartDrawer').classList.remove('hidden')};
$('accountBtn').onclick=$('accountBtn2').onclick=()=>$('accountDrawer').classList.remove('hidden');
$('searchBtn').onclick=()=>{$('searchBar').classList.remove('hidden');$('searchInput').focus()};$('searchClose').onclick=()=>{$('searchBar').classList.add('hidden');query='';$('searchInput').value='';render()};$('searchInput').oninput=e=>{query=e.target.value.trim().toLowerCase();render()};
$('menuBtn').onclick=()=>$('mainNav').scrollIntoView({behavior:'smooth'});$('showAll').onclick=()=>{activeCat='all';showFavs=false;render()};$('favBtn').onclick=()=>{showFavs=true;render();document.getElementById('products').scrollIntoView({behavior:'smooth'})};
$('cGov').onchange=renderCart;$('cDelivery').onchange=renderCart;$('checkoutForm').onsubmit=submitOrder;
$('waOrder').onclick=()=>{if(!cart.length)return toast('السلة فارغة');window.open('https://wa.me/201122617227?text='+encodeURIComponent(orderText(orderData())),'_blank')};
$('googleBtn').onclick=async()=>{try{await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider())}catch(e){toast('تعذر تسجيل الدخول: '+e.message)}};
$('signOutBtn').onclick=()=>auth.signOut();
if(auth)auth.onAuthStateChanged(async u=>{user=u;$('googleBtn').classList.toggle('hidden',!!u);$('signOutBtn').classList.toggle('hidden',!u);$('adminLink').classList.toggle('hidden',!isAdmin());$('admin').classList.toggle('hidden',!isAdmin());if(u){$('userInfo').innerHTML=`مرحباً <b>${esc(u.displayName||'')}</b><br>${esc(u.email||'')}${isAdmin()?' • أدمن':''}`;$('cName').value=u.displayName||'';if(db)db.collection('customers').doc(u.uid).set({name:u.displayName||'',email:u.email||'',photo:u.photoURL||'',updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).catch(()=>{});if(isAdmin()){renderAdminProducts();loadAdminData()}}else $('userInfo').textContent='سجلي دخولك بحساب جوجل لحفظ بياناتك ومتابعة طلباتك.'});
$('pImage').oninput=e=>{uploadedImage='';if(e.target.value)showPreview(driveUrl(e.target.value))};
$('pFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const img=new Image(),url=URL.createObjectURL(f);img.onload=()=>{const scale=Math.min(1,900/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);c.getContext('2d').drawImage(img,0,0,c.width,c.height);uploadedImage=c.toDataURL('image/jpeg',.82);showPreview(uploadedImage);toast('تم ضغط الصورة وإضافتها للمعاينة')};img.src=url};
$('productForm').onsubmit=async e=>{e.preventDefault();if(!isAdmin())return toast('الأدمن فقط');const id=$('pId').value||$('pNameEn').value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||('p'+Date.now());const data={nameAr:$('pNameAr').value.trim(),nameEn:$('pNameEn').value.trim(),cat:$('pCat').value,price:Number($('pPrice').value),oldPrice:Number($('pOldPrice').value||0),desc:$('pDesc').value.trim(),variants:$('pVariants').value.split(',').map(s=>s.trim()).filter(Boolean),img:uploadedImage||driveUrl($('pImage').value.trim()||LOGO),offer:$('pOffer').checked,best:$('pBest').checked,updatedAt:firebase.firestore.FieldValue.serverTimestamp()};try{await db.collection('products').doc(id).set(data,{merge:true});toast('تم حفظ المنتج');e.target.reset();$('pId').value='';uploadedImage='';$('pPreview').classList.add('hidden');await loadProducts()}catch(err){toast('تعذر الحفظ: '+err.message)}};

/* Hamburger menu + admin visibility v7 */
setTimeout(()=>{const s=document.createElement('style');s.textContent=`.side-menu{position:fixed;inset:0;z-index:90;background:rgba(11,30,58,.5)}.side-box{background:#fff;width:min(86vw,340px);height:100%;padding:22px;overflow:auto;box-shadow:0 0 40px rgba(0,0,0,.25)}.side-box img{width:170px;height:92px;object-fit:contain;display:block;margin:auto}.side-box a,.side-box button{display:block;width:100%;text-align:right;background:#fff5f8;border:0;border-radius:14px;padding:14px 16px;margin:9px 0;font-weight:900;color:#10294d;font-size:17px}.side-box h3{color:#c65d82;margin:20px 0 6px}.admin{max-width:100vw;overflow:hidden}.admin-grid{min-width:0}.admin-row{overflow-wrap:anywhere}@media(max-width:800px){.admin{margin-inline:10px;padding:20px 14px}.admin h2{font-size:26px}}`;document.head.appendChild(s);const m=document.createElement('div');m.className='side-menu hidden';m.id='sideMenu';m.innerHTML=`<div class="side-box"><button id="sideClose" style="width:44px;text-align:center">×</button><img src="${LOGO}" alt="Toscanini Naturals"><a href="#home">الرئيسية</a><a href="#products">المنتجات / الأكثر مبيعاً</a><h3>الفئات</h3><button data-side-cat="hair">عناية بالشعر</button><button data-side-cat="skin">عناية بالبشرة</button><button data-side-cat="body">عناية بالجسم</button><button data-side-cat="splash">بادي سبلاش وعطور</button><button data-side-cat="offers">العروض</button><h3>الموقع</h3><a href="#offers">عروض لفترة محدودة</a><a href="#about">عن توسكانيني</a><a href="#contact">تواصل معنا</a><button id="sideAccount">حسابي / تسجيل الدخول</button><button id="sideCart">السلة</button><button id="sideFav">المفضلة</button><a href="https://wa.me/201122617227" target="_blank">واتساب 01122617227</a><a href="https://instagram.com/toscanini.128" target="_blank">إنستجرام</a><a href="https://facebook.com/share/1EFQkjqw6S/" target="_blank">فيسبوك</a><a href="#admin" id="sideAdmin">لوحة التحكم (الأدمن)</a></div>`;document.body.appendChild(m);const close=()=>m.classList.add('hidden');$('menuBtn').onclick=()=>m.classList.remove('hidden');m.onclick=e=>{if(e.target===m)close()};document.getElementById('sideClose').onclick=close;m.querySelectorAll('a').forEach(a=>a.onclick=()=>{close();if(a.getAttribute('href')==='#admin'&&isAdmin()){$('admin').classList.remove('hidden');loadAdminData()}});m.querySelectorAll('[data-side-cat]').forEach(b=>b.onclick=()=>{activeCat=b.dataset.sideCat;showFavs=false;render();close();document.getElementById('products').scrollIntoView({behavior:'smooth'})});document.getElementById('sideAccount').onclick=()=>{close();$('accountDrawer').classList.remove('hidden')};document.getElementById('sideCart').onclick=()=>{close();renderCart();$('cartDrawer').classList.remove('hidden')};document.getElementById('sideFav').onclick=()=>{close();showFavs=true;render();document.getElementById('products').scrollIntoView({behavior:'smooth'})};const al=$('adminLink');if(al)al.onclick=()=>{if(isAdmin()){$('admin').classList.remove('hidden');loadAdminData()}};setInterval(()=>{if(isAdmin()&&location.hash!=='#admin')$('admin').classList.add('hidden')},1500)});
$('seedBtn').onclick=async()=>{if(!isAdmin())return;for(const p of DEFAULTS){const{id,...data}=p;await db.collection('products').doc(id).set(data,{merge:true})}toast('تم نشر المنتجات الافتراضية');loadProducts()};
if(location.hash==='#admin'&&!isAdmin())toast('لوحة التحكم للأدمن فقط، سجلي دخولك بجوجل أولاً');}
document.addEventListener('DOMContentLoaded',init);

ADMINS.push('toscanininaturals@gmail.com');

/* v8 professional SVG icons (no emoji), fly-to-cart, professional toast */
(function(){
const P={
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4-4"/>',
cart:'<path d="M3 4h2l2.5 11h10.6L20.5 8H7"/><circle cx="9.5" cy="20" r="1.6"/><circle cx="17.5" cy="20" r="1.6"/>',
bag:'<path d="M5 8h14l-1.2 12H6.2L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
leaf:'<path d="M5 19C5 10.5 11 4.5 20 4c.5 9-4.5 15-13 15"/><path d="M5 19c2.8-5.8 6.8-9.3 11-11"/>',
shield:'<path d="M12 3l7 2.8V11c0 4.9-3 8.3-7 10-4-1.7-7-5.1-7-10V5.8L12 3Z"/><path d="m9 11.8 2.1 2.1 4-4.2"/>',
sparkles:'<path d="M11 4l1.6 4.9L17.5 10.5l-4.9 1.6L11 17l-1.6-4.9L4.5 10.5l4.9-1.6L11 4Z"/><path d="M18.6 15.2l.8 2.3 2.3.8-2.3.8-.8 2.3-.8-2.3-2.3-.8 2.3-.8.8-2.3Z"/>',
star:'<path d="m12 3.8 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8L12 3.8Z"/>',
truck:'<path d="M3 7h11v9H3zM14 10h3.6L21 13.4V16h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
message:'<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L4 20.5l1.6-4.2A8.5 8.5 0 1 1 21 11.5Z"/><circle cx="8.5" cy="11.5" r="1" fill="currentColor" stroke="none"/><circle cx="12.5" cy="11.5" r="1" fill="currentColor" stroke="none"/><circle cx="16.5" cy="11.5" r="1" fill="currentColor" stroke="none"/>',
heart:'<path d="M12 20.5S4 15.6 4 9.9A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.9c0 5.7-8 10.6-8 10.6Z"/>',
home:'<path d="m4 11 8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.4-3.4 4.2-5 7.5-5s6.1 1.6 7.5 5"/>',
phone:'<path d="M5 4h4l1.5 4.5L8 10.5a12 12 0 0 0 5.5 5.5l2-2.5L20 15v4a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 6.2 2 2 0 0 1 5 4Z"/>',
camera:'<path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13.5" r="3.5"/>',
pencil:'<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1Z"/><path d="m14.5 6.5 3 3"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/><path d="M10 11v5M14 11v5"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
check:'<path d="m4.5 12.5 5 5L19.5 7"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',
lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
mail:'<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
pin:'<path d="M12 21s-6.5-5.4-6.5-10.4A6.5 6.5 0 0 1 12 4a6.5 6.5 0 0 1 6.5 6.6C18.5 15.6 12 21 12 21Z"/><circle cx="12" cy="10.5" r="2.3"/>',
tag:'<path d="M4 4h7l9 9-7 7-9-9V4Z"/><circle cx="8" cy="8" r="1.6"/>',
package:'<path d="M12 3 20 7v10l-8 4-8-4V7l8-4Z"/><path d="m4 7 8 4 8-4M12 11v10"/>',
clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
flower:'<circle cx="12" cy="12" r="2.4"/><path d="M12 9.6C10 7 10.5 4 12 3c1.5 1 2 4 0 6.6ZM14.4 12c2.6-2 5.6-1.5 6.6 0-1 1.5-4 2-6.6 0ZM12 14.4c2 2.6 1.5 5.6 0 6.6-1.5-1-2-4 0-6.6ZM9.6 12C7 14 4 13.5 3 12c1-1.5 4-2 6.6 0Z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M18.5 5.5l-1.4 1.4M6.9 17.1l-1.4 1.4"/>',
droplet:'<path d="M12 3.5s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11Z"/>',
card:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
alert:'<path d="M12 4 21 20H3L12 4Z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.3" r=".9" fill="currentColor" stroke="none"/>'
};
const MAP={'☰':'menu','⌕':'search','🔍':'search','🔎':'search','🛒':'cart','🛍':'bag','🌿':'leaf','🍃':'leaf','🌱':'leaf','🛡':'shield','✨':'sparkles','⭐':'star','🌟':'star','🚚':'truck','💬':'message','🗨':'message','♡':'heart','♥':'heart','❤':'heart','🤍':'heart','💗':'heart','💖':'heart','🏠':'home','⌂':'home','👤':'user','👩':'user','👨':'user','🧕':'user','📞':'phone','☎':'phone','📱':'phone','📷':'camera','📸':'camera','✏':'pencil','🖊':'pencil','🗑':'trash','➕':'plus','✅':'check','✔':'check','✓':'check','🎉':'check','❌':'x','✖':'x','🔒':'lock','🔐':'lock','✉':'mail','📧':'mail','📍':'pin','🏷':'tag','📦':'package','🎁':'package','🕐':'clock','⏰':'clock','🌸':'flower','🌺':'flower','🌷':'flower','☀':'sun','💧':'droplet','💳':'card','💵':'card','💰':'card','👁':'eye','⚠':'alert','🔥':'sparkles','👑':'sparkles','💄':'sparkles','🧴':'droplet','💇':'sparkles','🛁':'droplet'};
const keys=Object.keys(MAP).sort((a,b)=>b.length-a.length);
const pat=keys.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
const reTest=new RegExp('(?:'+pat+')');
const reSplit=new RegExp('((?:'+pat+')\\uFE0F?)','g');
function svg(n){return '<svg class="tn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(P[n]||P.sparkles)+'</svg>';}
window.tnSvg=svg;
let busy=false;
function replaceIcons(){
 if(busy||!document.body)return;busy=true;
 try{
  document.querySelectorAll('[placeholder]').forEach(el=>{if(reTest.test(el.placeholder))el.placeholder=el.placeholder.replace(reSplit,'').trim();});
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(n){
   if(!n.nodeValue||!reTest.test(n.nodeValue))return NodeFilter.FILTER_REJECT;
   const p=n.parentElement;
   if(!p||p.closest('script,style,textarea,input,select,option,.tn-icon'))return NodeFilter.FILTER_REJECT;
   return NodeFilter.FILTER_ACCEPT;}});
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(n=>{
   const parts=n.nodeValue.split(reSplit);if(parts.length<2||!n.parentNode)return;
   const frag=document.createDocumentFragment();
   parts.forEach(part=>{
    const key=part.replace(/\uFE0F/g,'');
    if(MAP[key]){const s=document.createElement('span');s.innerHTML=svg(MAP[key]);frag.appendChild(s.firstChild);}
    else if(part)frag.appendChild(document.createTextNode(part.replace(/\uFE0F/g,'')));
   });
   n.parentNode.replaceChild(frag,n);
  });
 }finally{busy=false;}
}
replaceIcons();
setTimeout(replaceIcons,400);setTimeout(replaceIcons,1400);
let timer=null;
new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(replaceIcons,70);}).observe(document.body,{childList:true,subtree:true,characterData:true});
/* Professional toast with SVG check */
const oldToast=window.toast;
window.toast=function(m){
 const t=document.getElementById('toast')||document.querySelector('.toast');
 if(!t){if(oldToast)oldToast(m);return;}
 const clean=String(m||'').replace(reSplit,'').replace(/^\s+/,'').replace(/&/g,'&amp;').replace(/</g,'&lt;');
 t.innerHTML='<span class="tn-toast-icon">'+svg('check')+'</span><span>'+clean+'</span>';
 t.classList.remove('hidden');
 t.style.animation='none';void t.offsetWidth;t.style.animation='';
 clearTimeout(window.__tnToastTimer);
 window.__tnToastTimer=setTimeout(()=>t.classList.add('hidden'),3400);
};
/* Fly product image to cart + cart bounce */
function cartEl(){return document.getElementById('cartBtn')||document.querySelector('.header [aria-label="السلة"]')||document.querySelector('[onclick*="openCart"]');}
function bounceCart(){
 const c=cartEl();if(!c)return;
 c.classList.remove('tn-cart-bounce');void c.offsetWidth;c.classList.add('tn-cart-bounce');
 const badge=document.getElementById('cartCount')||c.querySelector('span');
 if(badge){badge.classList.remove('tn-badge-pulse');void badge.offsetWidth;badge.classList.add('tn-badge-pulse');}
 setTimeout(()=>{c.classList.remove('tn-cart-bounce');if(badge)badge.classList.remove('tn-badge-pulse');},650);
}
function flyToCart(btn){
 const cart=cartEl();
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){bounceCart();return;}
 const scope=btn.closest('article,.product,.drawer-box,.modal-box')||btn.parentElement;
 let img=scope?scope.querySelector('img'):null;
 if(!img||img.closest('.brand'))img=document.querySelector('.pimg img,.product img');
 if(!img||!cart){bounceCart();return;}
 const r=img.getBoundingClientRect(),c=cart.getBoundingClientRect();
 if(r.width<12||r.bottom<0||r.top>innerHeight){bounceCart();return;}
 const clone=img.cloneNode(true);
 clone.className='tn-fly';clone.removeAttribute('id');clone.alt='';
 clone.style.left=r.left+'px';clone.style.top=r.top+'px';
 clone.style.width=r.width+'px';clone.style.height=r.height+'px';clone.style.margin='0';
 document.body.appendChild(clone);
 const dx=(c.left+c.width/2)-(r.left+r.width/2);
 const dy=(c.top+c.height/2)-(r.top+r.height/2);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  clone.style.transition='transform .8s cubic-bezier(.22,.9,.28,1),opacity .8s ease,border-radius .8s ease';
  clone.style.transform='translate('+dx+'px,'+dy+'px) scale(.06) rotate(10deg)';
  clone.style.opacity='.2';clone.style.borderRadius='50%';
 }));
 setTimeout(()=>{clone.remove();bounceCart();},840);
}
document.addEventListener('click',e=>{
 const btn=e.target.closest?e.target.closest('button'):null;if(!btn)return;
 const oc=btn.getAttribute('onclick')||'';
 if(/addCart|addToCart/.test(oc)||/أضف إلى السلة|أضيفي إلى السلة|Add to cart/i.test(btn.textContent))flyToCart(btn);
},true);
})();

/* v9 professional search: customer overlay + admin panel/customers search */
(function(){
function norm(s){return String(s==null?'':s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\s+/g,' ').trim();}
function toks(q){return norm(q).split(' ').filter(Boolean);}
function textMatch(text,q){const t=norm(text),compact=t.replace(/[\s-]/g,'');return toks(q).every(w=>t.includes(w)||compact.includes(w.replace(/[\s-]/g,'')));}
function catLabel(p){try{const c=CATS[p.cat];return typeof c==='string'?c:(c&&c.ar)||p.cat||'';}catch(e){return p.cat||'';}}
function prodText(p){const base=[p.nameAr,p.nameEn,p.desc,catLabel(p),p.cat,p.price,(p.variants||[]).map(v=>typeof v==='string'?v:(v&&v.name)||'').join(' ')].join(' ');const A={vanilla:'فانيلا فانيليا',strawberry:'فراولة',peach:'خوخ',velvet:'فيلفت',sauvage:'سوفاج',strong:'سترونج',laxis:'لاكسيس',victoria:'فيكتوريا',secret:'سيكريت',sugar:'شوجر',serum:'سيروم',shampoo:'شامبو',splash:'سبلاش',sunblock:'صن بلوك',gloss:'جلوس',butter:'باتر زبدة',soap:'صابون',cream:'كريم',hair:'شعر',skin:'بشرة',body:'جسم',men:'رجالي',women:'بناتي حريمي',growth:'تطويل',dandruff:'قشرة',purity:'نقاء',frizz:'هيشان',fall:'تساقط'};const low=base.toLowerCase();let extra='';Object.keys(A).forEach(k=>{if(low.includes(k))extra+=' '+A[k];});return base+extra;}
function score(p,q){const n=norm(q),ar=norm(p.nameAr),en=norm(p.nameEn);let s=0;
 if(ar===n||en===n)s+=120; if(ar.startsWith(n))s+=70; if(en.startsWith(n))s+=60;
 if(ar.includes(n))s+=50; if(en.includes(n))s+=45; if(norm(catLabel(p)).includes(n))s+=25;
 toks(q).forEach(w=>{if(ar.includes(w))s+=12;if(en.includes(w))s+=10;});
 if(p.best)s+=6; if(p.offer)s+=4; return s;}
function searchProducts(q){const n=norm(q);if(!n)return[];return products.filter(p=>textMatch(prodText(p),n)).sort((a,b)=>score(b,n)-score(a,n));}
/* Grid search: Arabic-normalized, searches all categories, ranked */
try{const origFiltered=filtered;
 filtered=function(){const q=norm(query);if(!q)return origFiltered();return searchProducts(q);};
}catch(e){}
function rerender(){try{if(typeof render==='function')render();}catch(e){}}
function icon(n){return window.tnSvg?window.tnSvg(n):'';}
function hl(text,q){let out=esc(text);toks(q).forEach(w=>{if(w.length<2)return;try{out=out.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi'),'<mark>$1</mark>');}catch(e){}});return out;}
function resultRow(p,q){
 const img=(typeof driveUrl==='function'?driveUrl(p.img):p.img)||'';
 const id=String(p.id).replace(/'/g,"\\'");
 return '<div class="tn-result" data-id="'+esc(p.id)+'" role="button" tabindex="0">'
 +'<img src="'+esc(img)+'" alt="" loading="lazy">'
 +'<span class="tn-result-main"><span class="tn-result-name">'+hl(p.nameAr||'',q)+'</span>'
 +'<span class="tn-result-sub">'+hl(p.nameEn||'',q)+'</span>'
 +'<span class="tn-result-cat">'+esc(catLabel(p))+'</span></span>'
 +'<span class="tn-result-price">'+esc(money(p.price))+'</span>'
 +'<button type="button" class="tn-result-add" data-add="1" aria-label="أضف إلى السلة" title="أضف إلى السلة" onclick="addCart(\''+id+'\')">'+icon('plus')+'</button></div>';}
const POPULAR=['سيرم','شامبو','بادي سبلاش','واقي الشمس','ليب جلوس','بادي باتر'];
function recent(){try{return JSON.parse(localStorage.getItem('tn_recent_searches')||'[]');}catch(e){return[];}}
function saveRecent(q){q=String(q||'').trim();if(q.length<2)return;let r=recent().filter(x=>norm(x)!==norm(q));r.unshift(q);try{localStorage.setItem('tn_recent_searches',JSON.stringify(r.slice(0,5)));}catch(e){}}
let activeIdx=-1,currentList=[];
function setupCustomer(){
 const bar=document.getElementById('searchBar'),input=document.getElementById('searchInput'),close=document.getElementById('searchClose');
 if(!bar||!input||bar.dataset.tnSearch)return;bar.dataset.tnSearch='1';
 const backdrop=document.createElement('div');backdrop.id='tnSearchBackdrop';document.body.appendChild(backdrop);
 const row=document.createElement('div');row.className='tn-search-row';
 const field=document.createElement('div');field.className='tn-search-field';
 field.innerHTML=icon('search');
 input.placeholder='ابحثي عن منتج... سيرم، شامبو، بادي سبلاش';
 input.setAttribute('autocomplete','off');input.setAttribute('enterkeyhint','search');
 const clear=document.createElement('button');clear.type='button';clear.className='tn-search-clear';clear.textContent='×';clear.setAttribute('aria-label','مسح البحث');
 field.appendChild(input);field.appendChild(clear);
 row.appendChild(field);if(close)row.appendChild(close);
 const panel=document.createElement('div');panel.id='tnSearchPanel';
 bar.innerHTML='';bar.appendChild(row);bar.appendChild(panel);
 function open(){bar.classList.remove('hidden');backdrop.classList.add('show');renderPanel();setTimeout(()=>input.focus(),60);}
 function shut(){bar.classList.add('hidden');backdrop.classList.remove('show');activeIdx=-1;}
 function viewAll(){saveRecent(input.value);shut();rerender();const t=document.getElementById('products');if(t)t.scrollIntoView({behavior:'smooth',block:'start'});}
 function openProduct(id){saveRecent(input.value);shut();if(typeof viewProduct==='function')viewProduct(id);}
 function chips(list,icn){return '<div class="tn-chips">'+list.map(c=>'<button type="button" class="tn-chip" data-chip="'+esc(c)+'">'+(icn?icon(icn):'')+esc(c)+'</button>').join('')+'</div>';}
 function renderPanel(){
  activeIdx=-1;const q=input.value.trim();clear.classList.toggle('show',!!q);
  if(!q){currentList=[];let h='';const r=recent();
   if(r.length)h+='<div class="tn-search-head"><span>عمليات بحث سابقة</span><button type="button" class="tn-recent-clear" data-clear-recent="1">مسح الكل</button></div>'+chips(r,'clock');
   h+='<div class="tn-search-head"><span>بحث شائع</span></div>'+chips(POPULAR,'search');
   const best=products.filter(p=>p.best).slice(0,4);const feat=best.length?best:products.slice(0,4);
   if(feat.length){currentList=feat;h+='<div class="tn-search-head"><span>منتجات مميزة</span></div>'+feat.map(p=>resultRow(p,'')).join('');}
   panel.innerHTML=h;return;}
  const list=searchProducts(q);currentList=list.slice(0,6);
  if(!list.length){panel.innerHTML='<div class="tn-search-empty">'+icon('search')+'لا توجد نتائج مطابقة لـ «'+esc(q)+'»<br>جرّبي كلمة أخرى أو تصفحي الأقسام</div>'
   +'<div class="tn-search-head"><span>اقتراحات</span></div>'+chips(POPULAR,'search');return;}
  panel.innerHTML='<div class="tn-search-head"><span>نتائج البحث</span><span class="tn-search-count">'+list.length+' منتج</span></div>'
   +currentList.map(p=>resultRow(p,q)).join('')
   +(list.length>1?'<button type="button" class="tn-search-all" data-view-all="1">عرض كل النتائج ('+list.length+')</button>':'');
 }
 input.oninput=function(){query=input.value.trim();rerender();renderPanel();};
 input.addEventListener('keydown',e=>{
  const rows=panel.querySelectorAll('.tn-result');
  if(e.key==='Escape'){shut();}
  else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!rows.length)return;
   activeIdx=e.key==='ArrowDown'?Math.min(activeIdx+1,rows.length-1):Math.max(activeIdx-1,0);
   rows.forEach((r,i)=>r.classList.toggle('active',i===activeIdx));
   if(rows[activeIdx])rows[activeIdx].scrollIntoView({block:'nearest'});}
  else if(e.key==='Enter'){e.preventDefault();
   if(activeIdx>=0&&currentList[activeIdx])openProduct(currentList[activeIdx].id);else viewAll();}
 });
 clear.addEventListener('click',()=>{input.value='';query='';rerender();renderPanel();input.focus();});
 backdrop.addEventListener('click',shut);
 document.addEventListener('click',e=>{
  if(e.target.closest&&e.target.closest('#searchBtn,#searchBtn2')){e.preventDefault();open();}
  if(e.target.closest&&e.target.closest('#searchClose'))shut();
 });
 panel.addEventListener('click',e=>{
  const chip=e.target.closest('[data-chip]');
  if(chip){input.value=chip.dataset.chip;query=input.value;rerender();renderPanel();input.focus();return;}
  if(e.target.closest('[data-clear-recent]')){try{localStorage.removeItem('tn_recent_searches');}catch(err){}renderPanel();return;}
  if(e.target.closest('[data-view-all]')){viewAll();return;}
  if(e.target.closest('[data-add]'))return;
  const rowEl=e.target.closest('.tn-result');
  if(rowEl)openProduct(rowEl.dataset.id);
 });
 setTimeout(()=>{if(!bar.classList.contains('hidden'))renderPanel();},1600);
}
/* Admin search: global + per-section (products / orders / customers) */
function setupAdmin(){
 const admin=document.getElementById('admin');
 if(!admin||admin.dataset.tnSearch)return;
 const defs=[
  {id:'adminProducts',name:'المنتجات',ph:'ابحث في المنتجات: الاسم، الفئة أو السعر...'},
  {id:'adminOrders',name:'الطلبات',ph:'ابحث في الطلبات: اسم العميل، الموبايل أو الحالة...'},
  {id:'adminCustomers',name:'العملاء',ph:'ابحث في العملاء: الاسم، الإيميل، الموبايل أو المحافظة...'}
 ];
 const sections=[];
 defs.forEach(d=>{
  const box=document.getElementById(d.id);if(!box)return;
  const wrap=document.createElement('div');wrap.className='tn-admin-search';
  wrap.innerHTML=icon('search')+'<input type="search" placeholder="'+d.ph+'" aria-label="بحث '+d.name+'" autocomplete="off">'
   +'<span class="tn-admin-count"></span><button type="button" class="tn-admin-clear" aria-label="مسح البحث">×</button>';
  const no=document.createElement('div');no.className='tn-admin-noresult';
  no.innerHTML=icon('search')+'لا توجد نتائج مطابقة في '+d.name;
  box.parentNode.insertBefore(wrap,box);box.parentNode.insertBefore(no,box);
  const sec={def:d,box:box,input:wrap.querySelector('input'),count:wrap.querySelector('.tn-admin-count'),clear:wrap.querySelector('.tn-admin-clear'),no:no,visible:0,total:0};
  sections.push(sec);
  sec.input.addEventListener('input',()=>apply(sec));
  sec.clear.addEventListener('click',()=>{sec.input.value='';apply(sec);sec.input.focus();});
  let t=null;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(()=>apply(sec),80);}).observe(box,{childList:true});
 });
 if(!sections.length)return;admin.dataset.tnSearch='1';
 const global=document.createElement('div');global.className='tn-admin-global';
 global.innerHTML='<h3>البحث في لوحة التحكم</h3><p>ابحث مرة واحدة في المنتجات والطلبات والعملاء معاً، أو استخدم بحث كل قسم على حدة.</p>'
  +'<div class="tn-admin-search">'+icon('search')+'<input type="search" placeholder="اسم منتج، عميل، رقم موبايل، إيميل..." aria-label="البحث في لوحة التحكم" autocomplete="off">'
  +'<button type="button" class="tn-admin-clear" aria-label="مسح البحث">×</button></div>'
  +'<p id="tnAdminSummary" style="margin:12px 0 0"></p>';
 const grid=admin.querySelector('.admin-grid');
 if(grid)admin.insertBefore(global,grid);else admin.appendChild(global);
 const gInput=global.querySelector('input'),gClear=global.querySelector('.tn-admin-clear'),summary=global.querySelector('#tnAdminSummary');
 function apply(sec){
  const q=sec.input.value.trim();
  const items=Array.prototype.slice.call(sec.box.children);
  const real=items.filter(el=>!/لا توجد|لا يوجد/.test(el.textContent));
  let visible=0;
  items.forEach(el=>{
   if(!q){el.style.display='';return;}
   const clone=el.cloneNode(true);
   clone.querySelectorAll('button,select,input,textarea').forEach(n=>n.remove());
   const ok=textMatch(clone.textContent,q);
   el.style.display=ok?'':'none';if(ok&&real.indexOf(el)>-1)visible++;
  });
  if(!q)visible=real.length;
  sec.visible=visible;sec.total=real.length;
  sec.count.textContent=q?visible+' من '+real.length:real.length+' عنصر';
  sec.clear.classList.toggle('show',!!q);
  sec.no.classList.toggle('show',!!q&&visible===0&&real.length>0);
  if(summary)summary.textContent='النتائج الآن: '+sections.map(s=>s.def.name+' '+s.visible+' من '+s.total).join('  •  ');
 }
 gInput.addEventListener('input',()=>{gClear.classList.toggle('show',!!gInput.value);sections.forEach(s=>{s.input.value=gInput.value;apply(s);});});
 gClear.addEventListener('click',()=>{gInput.value='';gClear.classList.remove('show');sections.forEach(s=>{s.input.value='';apply(s);});gInput.focus();});
 sections.forEach(apply);
 setTimeout(()=>sections.forEach(apply),1800);
}
function setupAll(){setupCustomer();setupAdmin();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(setupAll,90));
else setTimeout(setupAll,90);
})();

/* v10 admin dashboard stats + v11 WhatsApp-only checkout (no Firestore orders) */
(function(){
function icon(n){return window.tnSvg?window.tnSvg(n):'';}
function fmt(n){return Number(n||0).toLocaleString('ar-EG');}
function toDate(v){if(!v)return null;if(v.toDate)return v.toDate();const d=new Date(v);return isNaN(d)?null:d;}
function sameDay(d){if(!d)return false;const n=new Date();return d.getFullYear()===n.getFullYear()&&d.getMonth()===n.getMonth()&&d.getDate()===n.getDate();}
function countUp(el,target,suffix){
 if(!el)return;const start=performance.now(),dur=750;
 function step(t){const p=Math.min((t-start)/dur,1),e=1-Math.pow(1-p,3);
  el.innerHTML=fmt(Math.round(target*e))+(suffix?' <small>'+suffix+'</small>':'');
  if(p<1)requestAnimationFrame(step);}
 requestAnimationFrame(step);}
let statsLoaded=false,statsBusy=false;
function setupStats(){
 const admin=document.getElementById('admin');
 if(!admin||document.getElementById('tnStats'))return;
 const wrap=document.createElement('div');wrap.className='tn-stats';wrap.id='tnStats';
 wrap.innerHTML='<div class="tn-stats-head"><div><h3>نظرة عامة على المتجر</h3><p id="tnStatsUpdated">جارٍ تحميل البيانات...</p></div>'
 +'<button type="button" id="tnStatsRefresh">'+icon('sparkles')+'تحديث البيانات</button></div>'
 +'<div class="tn-stats-grid">'
 +'<div class="tn-stat orders"><div class="tn-stat-icon">'+icon('package')+'</div><div class="tn-stat-label">إجمالي الطلبات</div><div class="tn-stat-value" id="tnStatOrders">—</div><div class="tn-stat-sub" id="tnStatOrdersSub">الطلبات الجديدة تصل عبر واتساب</div></div>'
 +'<div class="tn-stat revenue"><div class="tn-stat-icon">'+icon('card')+'</div><div class="tn-stat-label">إجمالي الإيرادات</div><div class="tn-stat-value" id="tnStatRevenue">—</div><div class="tn-stat-sub" id="tnStatRevenueSub">متوسط قيمة الطلب: —</div><div class="tn-bars" id="tnRevenueBars"></div><div class="tn-bars-label">إيرادات آخر ٧ أيام</div></div>'
 +'<div class="tn-stat customers"><div class="tn-stat-icon">'+icon('user')+'</div><div class="tn-stat-label">العملاء</div><div class="tn-stat-value" id="tnStatCustomers">—</div><div class="tn-stat-sub" id="tnStatCustomersSub">حسابات مسجلة بجوجل</div></div>'
 +'<div class="tn-stat products"><div class="tn-stat-icon">'+icon('bag')+'</div><div class="tn-stat-label">المنتجات</div><div class="tn-stat-value" id="tnStatProducts">—</div><div class="tn-stat-sub" id="tnStatProductsSub">—</div></div>'
 +'</div>';
 const anchor=admin.querySelector('.tn-admin-global')||admin.querySelector('.admin-grid');
 if(anchor)admin.insertBefore(wrap,anchor);else admin.appendChild(wrap);
 document.getElementById('tnStatsRefresh').addEventListener('click',()=>{loadStats(true);try{if(typeof loadAdminData==='function')loadAdminData();}catch(e){}});
 const ordersBox=document.getElementById('adminOrders');
 if(ordersBox&&!document.getElementById('tnOrdersNote')){
  const note=document.createElement('div');note.id='tnOrdersNote';note.className='tn-wa-note';
  note.innerHTML=icon('message')+'<span>الطلبات الجديدة تصل عبر واتساب فقط ولا تُحفظ في قاعدة البيانات. القائمة بالأسفل للطلبات المسجلة سابقاً على الموقع إن وُجدت.</span>';
  ordersBox.parentNode.insertBefore(note,ordersBox);}
}
async function loadStats(force){
 if(statsBusy)return;
 try{if(typeof isAdmin!=='function'||!isAdmin()||!db)return;}catch(e){return;}
 if(statsLoaded&&!force)return;
 statsBusy=true;
 const btn=document.getElementById('tnStatsRefresh');if(btn)btn.classList.add('loading');
 try{
  const [oSnap,cSnap]=await Promise.all([db.collection('orders').get(),db.collection('customers').get()]);
  const orders=oSnap.docs.map(d=>Object.assign({id:d.id},d.data()));
  const customers=cSnap.docs.map(d=>Object.assign({id:d.id},d.data()));
  const valid=orders.filter(o=>!/cancel|ملغ/.test(String(o.status||'')));
  const revenue=valid.reduce((s,o)=>s+(Number(o.total)||0),0);
  const newCount=orders.filter(o=>/^(new|جديد)$/.test(String(o.status||'new').trim())).length;
  const todayOrders=orders.filter(o=>sameDay(toDate(o.createdAt))).length;
  const todayRevenue=valid.filter(o=>sameDay(toDate(o.createdAt))).reduce((s,o)=>s+(Number(o.total)||0),0);
  const aov=valid.length?Math.round(revenue/valid.length):0;
  const newCustomers=customers.filter(c=>sameDay(toDate(c.createdAt))).length;
  const offers=products.filter(p=>p.offer).length,best=products.filter(p=>p.best).length;
  countUp(document.getElementById('tnStatOrders'),orders.length);
  countUp(document.getElementById('tnStatRevenue'),revenue,'جنيه');
  countUp(document.getElementById('tnStatCustomers'),customers.length);
  countUp(document.getElementById('tnStatProducts'),products.length);
  document.getElementById('tnStatOrdersSub').innerHTML='<b>'+fmt(newCount)+'</b> طلب جديد • <b>'+fmt(todayOrders)+'</b> اليوم<br>الطلبات الجديدة تصل عبر واتساب';
  document.getElementById('tnStatRevenueSub').innerHTML='متوسط قيمة الطلب: <b>'+fmt(aov)+' جنيه</b> • اليوم: <b>'+fmt(todayRevenue)+' جنيه</b>';
  document.getElementById('tnStatCustomersSub').innerHTML='حسابات مسجلة بجوجل'+(newCustomers?' • <b>'+fmt(newCustomers)+'</b> جديد اليوم':'');
  document.getElementById('tnStatProductsSub').innerHTML='<b>'+fmt(offers)+'</b> في العروض • <b>'+fmt(best)+'</b> الأكثر مبيعاً';
  const days=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);
   const sum=valid.filter(o=>{const od=toDate(o.createdAt);return od&&od.getFullYear()===d.getFullYear()&&od.getMonth()===d.getMonth()&&od.getDate()===d.getDate();}).reduce((s,o)=>s+(Number(o.total)||0),0);
   days.push({d:d,sum:sum});}
  const max=Math.max.apply(null,days.map(x=>x.sum).concat([1]));
  document.getElementById('tnRevenueBars').innerHTML=days.map((x,i)=>'<i class="'+(i===6?'today':'')+'" style="height:'+Math.max(10,Math.round(x.sum/max*100))+'%" title="'+x.d.toLocaleDateString('ar-EG')+': '+fmt(x.sum)+' جنيه"></i>').join('');
  document.getElementById('tnStatsUpdated').textContent='آخر تحديث: '+new Date().toLocaleTimeString('ar-EG',{hour:'numeric',minute:'2-digit'});
  statsLoaded=true;
 }catch(e){
  const u=document.getElementById('tnStatsUpdated');if(u)u.textContent='تعذّر تحميل البيانات، جرّبي تحديث البيانات';
 }finally{statsBusy=false;if(btn)btn.classList.remove('loading');}
}
/* WhatsApp-only checkout */
function val(id){const el=document.getElementById(id);return el?String(el.value||'').trim():'';}
function waMessage(){
 const o=(typeof orderData==='function')?orderData():{};
 const c=o.customer||{};
 const t=(typeof totals==='function')?totals():{sub:0,ship:0,total:0};
 const items=(o.items&&o.items.length?o.items:cart).map(it=>{
  const qty=Number(it.qty||it.quantity||1),price=Number(it.price||0);
  const name=it.nameAr||it.name||'منتج';
  return '• '+name+(it.variant?' ('+it.variant+')':'')+' × '+qty+' = '+fmt(price*qty)+' جنيه';});
 const pickup=val('cDelivery')==='pickup';
 const lines=['*طلب جديد من Toscanini Naturals*','----------------','*المنتجات:*'].concat(items).concat([
  '----------------',
  'المجموع الفرعي: '+fmt(t.sub)+' جنيه',
  pickup?'الاستلام: من المكان (Pickup)':('الشحن: '+(t.ship?fmt(t.ship)+' جنيه':'مجاني داخل الفيوم')),
  '*الإجمالي: '+fmt(t.total)+' جنيه*',
  'طريقة الدفع: '+(o.payment||val('cPayment')||'عند الاستلام'),
  '----------------',
  'الاسم: '+(c.name||val('cName')),
  'الموبايل: '+(c.phone||val('cPhone'))]);
 if(!pickup){lines.push('المحافظة: '+(c.gov||val('cGov')));
  if(c.city||val('cCity'))lines.push('المدينة / المنطقة: '+(c.city||val('cCity')));
  if(c.address||val('cAddress'))lines.push('العنوان: '+(c.address||val('cAddress')));}
 const notes=o.notes||val('cNotes');if(notes)lines.push('ملاحظات: '+notes);
 return lines.join('\n');}
function sendWhatsAppOrder(e){
 if(e)e.preventDefault();
 if(!cart.length){toast('السلة فارغة');return;}
 const name=val('cName'),phone=val('cPhone').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
 const pickup=val('cDelivery')==='pickup';
 function bad(id,msg){toast(msg);const el=document.getElementById(id);if(el){el.focus();el.scrollIntoView({behavior:'smooth',block:'center'});}}
 if(name.length<2)return bad('cName','من فضلك اكتبي الاسم');
 if(phone.replace(/\D/g,'').length<10)return bad('cPhone','من فضلك اكتبي رقم موبايل صحيح');
 if(!pickup&&!val('cGov'))return bad('cGov','من فضلك اختاري المحافظة');
 if(!pickup&&val('cAddress').length<5)return bad('cAddress','من فضلك اكتبي العنوان بالتفصيل');
 const details={name:name,phone:val('cPhone'),gov:val('cGov'),city:val('cCity'),address:val('cAddress')};
 try{localStorage.setItem('tn_customer_details',JSON.stringify(details));}catch(err){}
 /* Keep Google customer data saved (optional sign-in); orders are NOT written to Firestore */
 try{if(user&&db){db.collection('customers').doc(user.uid).set(Object.assign({},details,{email:user.email||'',name:details.name||user.displayName||'',updatedAt:new Date()}),{merge:true}).catch(()=>{});}}catch(err){}
 const url='https://wa.me/201122617227?text='+encodeURIComponent(waMessage());
 window.open(url,'_blank');
 cart=[];try{saveCart();}catch(err){try{localStorage.setItem('tn_cart','[]');}catch(e2){}}
 try{renderCart();}catch(err){}
 const drawer=document.getElementById('cartDrawer');if(drawer)drawer.classList.add('hidden');
 document.querySelectorAll('.drawer.open,.overlay.show').forEach(el=>el.classList.remove('open','show'));
 toast('تم تجهيز طلبك، أكملي الإرسال في واتساب لتأكيد الطلب');}
function setupCheckout(){
 const form=document.getElementById('checkoutForm');
 if(!form||form.dataset.tnWa)return;form.dataset.tnWa='1';
 form.onsubmit=sendWhatsAppOrder;
 const wa=document.getElementById('waOrder');
 if(wa){wa.onclick=sendWhatsAppOrder;wa.style.display='none';}
 const submit=form.querySelector('button[type="submit"],input[type="submit"],button.btn,button');
 if(submit&&submit!==wa){
  submit.classList.add('tn-wa-order');
  submit.innerHTML=icon('message')+'إرسال الطلب عبر واتساب';
  if(!document.getElementById('tnWaNote')){
   const note=document.createElement('div');note.id='tnWaNote';note.className='tn-wa-note';
   note.innerHTML=icon('message')+'<span>عند الضغط على الزر سيُفتح واتساب برسالة جاهزة فيها منتجاتك وبياناتك، اضغطي إرسال لتأكيد الطلب. تسجيل الدخول بجوجل اختياري لحفظ بياناتك لطلبات أسرع.</span>';
   submit.parentNode.insertBefore(note,submit);}}
 try{const saved=JSON.parse(localStorage.getItem('tn_customer_details')||'null');
  if(saved){[['cName','name'],['cPhone','phone'],['cGov','gov'],['cCity','city'],['cAddress','address']].forEach(pair=>{
   const el=document.getElementById(pair[0]);if(el&&!el.value&&saved[pair[1]])el.value=saved[pair[1]];});
   try{renderCart();}catch(e){}}}catch(e){}
}
function setupAll(){setupStats();setupCheckout();loadStats(false);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(setupAll,160));
else setTimeout(setupAll,160);
setInterval(()=>{setupStats();setupCheckout();loadStats(false);},2500);
setInterval(()=>loadStats(true),90000);
})();

/* v12 discount % badge + admin quick offer toggle */
(function(){
function nums(text){const latin=String(text||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
 const m=latin.match(/([0-9]+(?:\.[0-9]+)?)\s*جنيه/g)||[];
 return m.map(x=>parseFloat(x));}
function enhanceCards(){
 document.querySelectorAll('article.product,article').forEach(card=>{
  if(card.querySelector('.tn-discount'))return;
  const p=nums(card.textContent);
  if(p.length>=2&&p[1]>p[0]&&p[0]>0){
   const pct=Math.round((1-p[0]/p[1])*100);
   if(pct>0){const b=document.createElement('span');b.className='tn-discount';
    b.textContent='خصم '+pct.toLocaleString('ar-EG')+'٪';card.appendChild(b);}}});}
function enhanceAdmin(){
 const box=document.getElementById('adminProducts');if(!box)return;
 Array.prototype.forEach.call(box.children,row=>{
  if(row.querySelector('.tn-offer-toggle'))return;
  const edit=row.querySelector('button[onclick*="editProduct"]');
  if(!edit)return;
  const m=(edit.getAttribute('onclick')||'').match(/editProduct\('([^']+)'\)/);
  if(!m)return;const id=m[1];
  const prod=(typeof products!=='undefined'?products:[]).find(x=>x.id===id);
  const on=!!(prod&&prod.offer);
  const btn=document.createElement('button');btn.type='button';
  btn.className='tn-offer-toggle'+(on?'':' off');
  btn.textContent=on?'في العروض: إيقاف':'تفعيل في العروض';
  btn.addEventListener('click',async()=>{
   btn.disabled=true;btn.textContent='جارٍ الحفظ...';
   try{await db.collection('products').doc(id).update({offer:!on});
    toast(!on?'تم تفعيل المنتج في العروض':'تم إيقاف المنتج من العروض');
    try{if(typeof loadAdminData==='function')await loadAdminData();}catch(e){}
    try{if(typeof loadProducts==='function')await loadProducts();}catch(e){}
    try{render();}catch(e){}
   }catch(e){toast('تعذّر تحديث العرض، تأكدي من تسجيل الدخول كأدمن');btn.disabled=false;btn.textContent=on?'في العروض: إيقاف':'تفعيل في العروض';}});
  edit.parentNode.insertBefore(btn,edit);});}
function enhance(){enhanceCards();enhanceAdmin();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(enhance,300));
else setTimeout(enhance,300);
let t=null;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(enhance,120);}).observe(document.body,{childList:true,subtree:true});
})();

/* v12.1 offer toggle by product name matching */
(function(){
function enhanceAdmin2(){
 const box=document.getElementById('adminProducts');if(!box)return;
 Array.prototype.forEach.call(box.children,row=>{
  if(row.querySelector('.tn-offer-toggle'))return;
  const btns=row.querySelectorAll('button');
  let edit=null;btns.forEach(b=>{if(b.textContent.trim()==='تعديل')edit=b;});
  if(!edit)return;
  const prod=(typeof products!=='undefined'?products:[]).find(p=>row.textContent.includes(p.nameEn)||row.textContent.includes(p.nameAr));
  if(!prod)return;const on=!!prod.offer;
  const btn=document.createElement('button');btn.type='button';
  btn.className='tn-offer-toggle'+(on?'':' off');
  btn.textContent=on?'في العروض: إيقاف':'تفعيل في العروض';
  btn.addEventListener('click',async()=>{btn.disabled=true;btn.textContent='جارٍ الحفظ...';
   try{await db.collection('products').doc(prod.id).update({offer:!on});
    toast(!on?'تم تفعيل المنتج في العروض':'تم إيقاف المنتج من العروض');
    try{if(typeof loadProducts==='function')await loadProducts();}catch(e){}
    try{if(typeof renderAdminProducts==='function')renderAdminProducts();}catch(e){}
    try{render();}catch(e){}
   }catch(e){toast('تعذّر تحديث العرض، تأكدي من تسجيل الدخول كأدمن');btn.disabled=false;btn.textContent=on?'في العروض: إيقاف':'تفعيل في العروض';}});
  edit.parentNode.insertBefore(btn,edit);});}
setInterval(enhanceAdmin2,1500);setTimeout(enhanceAdmin2,600);
})();

/* v13 professional delete confirmation (replaces native confirm) */
(function(){
document.addEventListener('click',e=>{
 const btn=e.target.closest?e.target.closest('#adminProducts button'):null;
 if(!btn||btn.textContent.trim()!=='حذف')return;
 const row=btn.parentNode;
 const prod=(typeof products!=='undefined'?products:[]).find(p=>row.textContent.includes(p.nameEn)||row.textContent.includes(p.nameAr));
 if(!prod)return;
 e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
 const old=document.getElementById('tnDeleteModal');if(old)old.remove();
 const modal=document.createElement('div');modal.id='tnDeleteModal';
 modal.style.cssText='position:fixed;inset:0;z-index:300;background:rgba(11,30,58,.45);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:20px';
 modal.innerHTML='<div style="background:#fff;border-radius:24px;max-width:420px;width:100%;padding:28px;text-align:center;box-shadow:0 28px 70px rgba(11,30,58,.35);font-family:inherit">'
 +'<h3 style="margin:0 0 10px;color:#10294d;font-size:22px">حذف المنتج؟</h3>'
 +'<p style="color:#43536b;font-weight:700;line-height:1.8;margin:0 0 22px">سيتم حذف «'+prod.nameAr+'» نهائياً من المتجر. لا يمكن التراجع عن هذا الإجراء.</p>'
 +'<div style="display:flex;gap:10px;justify-content:center">'
 +'<button type="button" id="tnDeleteYes" style="background:linear-gradient(135deg,#e08bab,#c65d82);color:#fff;border:0;border-radius:999px;padding:12px 28px;font-family:inherit;font-weight:900;cursor:pointer">نعم، احذفي</button>'
 +'<button type="button" id="tnDeleteNo" style="background:#fdeef4;color:#10294d;border:1.5px solid #f4c6d7;border-radius:999px;padding:12px 28px;font-family:inherit;font-weight:900;cursor:pointer">إلغاء</button></div></div>';
 document.body.appendChild(modal);
 modal.addEventListener('click',ev=>{if(ev.target===modal)modal.remove();});
 document.getElementById('tnDeleteNo').addEventListener('click',()=>modal.remove());
 document.getElementById('tnDeleteYes').addEventListener('click',async ev=>{
  ev.target.disabled=true;ev.target.textContent='جارٍ الحذف...';
  try{await db.collection('products').doc(prod.id).delete();modal.remove();toast('تم حذف المنتج');
   try{if(typeof loadProducts==='function')await loadProducts();}catch(err){}
   try{if(typeof renderAdminProducts==='function')renderAdminProducts();}catch(err){}
   try{render();}catch(err){}
  }catch(err){modal.remove();toast('تعذّر حذف المنتج، تأكدي من تسجيل الدخول كأدمن');}});
},true);
})();

/* v19 Arabic English toggle full RTL LTR */
(function(){const D=[
['توصيل لجميع محافظات مصر','Delivery across Egypt'],['مجاني داخل الفيوم','Free inside Fayoum'],['الشحن ٨٠ جنيه','Shipping 80 EGP'],['منتجات طبيعية للعناية بالشعر والبشرة والجسم','Natural hair, skin and body care'],['جمالك يبدأ من الطبيعة','Your beauty starts with nature'],['تسوقي الآن','Shop now'],['مكونات طبيعية','Natural ingredients'],['بدون مواد ضارة','No harmful ingredients'],['نتائج ملحوظة','Visible results'],
['الرئيسية','Home'],['المنتجات','Products'],['عن توسكانيني','About Toscanini'],['العروض','Offers'],['تواصل معنا','Contact us'],['حسابي','My account'],['لوحة التحكم','Dashboard'],['المفضلة','Favorites'],['السلة','Cart'],
['عناية بالشعر','Hair care'],['عناية بالبشرة','Skin care'],['عناية بالجسم','Body care'],['بادي سبلاش وعطور','Body splash & perfumes'],['كل المنتجات','All products'],['الكل','All'],['الأكثر مبيعاً','Best sellers'],['الأكثر مبيعا','Best sellers'],['الأكثر مبيعًا','Best sellers'],
['شحن سريع','Fast delivery'],['منتجات آمنة','Safe products'],['دعم واتساب','WhatsApp support'],['اطلبي عبر واتساب','Order via WhatsApp'],['سياسة الخصوصية','Privacy policy'],
['سيرم التساقط والهيشان','Anti-Frizz Hair Fall Serum'],['سيرم التطويل والكثافة','Hair Growth Oil Serum'],['شامبو القشرة','Anti-Dandruff Shampoo'],['كريم مرطب للشعر','Hair Moisturizing Cream'],['واقي الشمس','SunBlock'],['صابون النقاء','Purity Soap'],['ليب جلوس فراولة / خوخ','Lip Gloss Strawberry / Peach'],['بادي باتر','Body Butter'],['بادي سبلاش رجالي','Body Splash For Men'],['بادي سبلاش بناتي','Body Splash For Women'],['فراولة','Strawberry'],['خوخ','Peach'],
['أضف إلى السلة','Add to cart'],['أضيفي إلى السلة','Add to cart'],['خصم','Discount'],['عرض','Offer'],['جنيه','EGP'],['لا توجد منتجات','No products found'],
['عروض خاصة','Special offers'],['تسوقي العروض','Shop offers'],['اكتشفي العروض','Discover offers'],
['ابحثي عن منتج','Search for a product'],['ابحث عن منتج','Search for a product'],['عمليات بحث شائعة','Popular searches'],['أحدث عمليات البحث','Recent searches'],['عرض كل النتائج','View all results'],['منتجات مميزة','Featured products'],['مسح الكل','Clear all'],['مسح','Clear'],['بحث','Search'],
['سلة التسوق','Shopping cart'],['السلة فارغة','Your cart is empty'],['إتمام الطلب','Checkout'],['إرسال الطلب عبر واتساب','Send order via WhatsApp'],['الاسم بالكامل','Full name'],['رقم الموبايل','Mobile number'],['المحافظة','Governorate'],['المدينة','City'],['العنوان بالتفصيل','Full address'],['العنوان','Address'],['ملاحظات','Notes'],['طريقة الدفع','Payment method'],['الدفع عند الاستلام','Cash on delivery'],['فودافون كاش','Vodafone Cash'],['إنستاباي','InstaPay'],['انستاباي','InstaPay'],['توصيل','Delivery'],['استلام من المحل','Store pickup'],['استلام','Pickup'],['المجموع الفرعي','Subtotal'],['الشحن','Shipping'],['الإجمالي','Total'],['مجاني','Free'],['اختاري المحافظة','Choose governorate'],['اختر المحافظة','Choose governorate'],
['الفيوم','Fayoum'],['القاهرة','Cairo'],['الجيزة','Giza'],['الإسكندرية','Alexandria'],['الدقهلية','Dakahlia'],['البحر الأحمر','Red Sea'],['البحيرة','Beheira'],['الغربية','Gharbia'],['الإسماعيلية','Ismailia'],['المنوفية','Menofia'],['المنيا','Minya'],['القليوبية','Qalyubia'],['الوادي الجديد','New Valley'],['السويس','Suez'],['أسوان','Aswan'],['أسيوط','Assiut'],['بني سويف','Beni Suef'],['بورسعيد','Port Said'],['دمياط','Damietta'],['الشرقية','Sharqia'],['جنوب سيناء','South Sinai'],['كفر الشيخ','Kafr El Sheikh'],['مطروح','Matrouh'],['الأقصر','Luxor'],['قنا','Qena'],['شمال سيناء','North Sinai'],['سوهاج','Sohag'],
['تسجيل الدخول بجوجل','Sign in with Google'],['تسجيل الدخول','Sign in'],['تسجيل الخروج','Sign out'],['مرحباً','Welcome'],['مرحبا','Welcome'],['طلباتي','My orders'],['زائرة','Guest'],['اختياري','Optional'],
['إجمالي الطلبات','Total orders'],['إجمالي الإيرادات','Total revenue'],['العملاء','Customers'],['إضافة منتج','Add product'],['تعديل المنتج','Edit product'],['حذف المنتج','Delete product'],['تعديل','Edit'],['حذف','Delete'],['حفظ','Save'],['إلغاء','Cancel'],['البحث في لوحة التحكم','Search dashboard'],['تفعيل في العروض','Enable on offers'],['في العروض','On offers'],['إيقاف','Off'],['تحديث','Refresh'],['آخر تحديث','Last updated'],['الاسم بالعربي','Arabic name'],['الاسم بالإنجليزي','English name'],['السعر القديم','Old price'],['السعر','Price'],['الوصف','Description'],['الصورة','Image'],['التصنيف','Category'],['جديد اليوم','New today'],['متوسط قيمة الطلب','Average order value'],
['إغلاق','Close'],['رجوع','Back'],['متابعة التسوق','Continue shopping'],['تمت الإضافة إلى السلة','Added to cart'],['تم الحفظ','Saved'],['جارٍ التحميل','Loading'],['جاري التحميل','Loading']
,['توصيل لكل مصر','Delivery across Egypt'],['التوصيل مجاني داخل الفيوم','Free delivery inside Fayoum'],['تسوقي حسب الفئة','Shop by category'],['عرض الكل','View all'],['عروض توسكانيني','Toscanini offers'],['العروض الحالية','Current offers'],['عن توسكانيني نيتشرالز','About Toscanini Naturals'],['شحن سريع لكل مصر','Fast delivery across Egypt'],['لكل مصر','across Egypt'],['يرد عليك','replies to you'],['سيروم الشعر الطبيعي','Natural hair serum'],['اكتشفي قسم العروض','Discover the offers section'],['منتجات عناية مختارة','selected care products'],['للشعر والبشرة والجسم','for hair, skin and body'],['جمالك يبدأ','Your beauty starts'],['من الطبيعة','with nature'],['سيروم الشعر الطبيعي ومنتجات عناية مختارة بعناية للشعر والبشرة والجسم.','Natural hair serum and carefully selected care products for hair, skin and body.'],['سيرم طبيعي للعناية بالشعر وتقليل الهيشان ودعم مظهر شعر صحي وناعم.','A natural serum for hair care, reducing frizz and supporting healthy, soft-looking hair.'],['زيت وسيرم للعناية بفروة الرأس ودعم طول وكثافة الشعر ضمن روتين منتظم.','Oil and serum for scalp care, supporting hair length and density with a regular routine.'],['شامبو للعناية بفروة الرأس والمساعدة على تقليل القشرة مع تنظيف لطيف.','Shampoo for scalp care that helps reduce dandruff with gentle cleansing.'],['كريم ترطيب يومي يمنح الشعر نعومة وسهولة في التصفيف.','Daily moisturizing cream that gives hair softness and easy styling.'],['واقي شمس SPF50 للوجه والجسم، مناسب للاستخدام اليومي قبل التعرض للشمس.','SPF50 sunscreen for face and body, suitable for daily use before sun exposure.'],['صابون لطيف للتنظيف اليومي والعناية بالبشرة.','Gentle soap for daily cleansing and skin care.'],['ليب جلوس بلمعة ناعمة ونكهات محببة.','Lip gloss with a soft shine and lovely flavors.'],['زبدة جسم غنية للترطيب العميق ونعومة تدوم.','Rich body butter for deep moisture and lasting softness.'],['اختار عطرك المفضل من مجموعة توسكانيني الرجالية.','Choose your favorite scent from the Toscanini men collection.'],['اختاري ريحتك المفضلة من مجموعة توسكانيني البناتية.','Choose your favorite scent from the Toscanini women collection.'],['عناية لطيفة','Gentle care'],['اختيار بعناية','Carefully selected'],['عروض لفترة محدودة','Limited-time offers'],['تابعي قسم العروض، واطلبي بسهولة عبر الموقع أو واتساب.','Follow the offers section and order easily through the site or WhatsApp.'],['علامة عناية طبيعية تقدم منتجات','is a natural care brand offering products'],['والبادي سبلاش، بتصميم نظيف','and body splash, with a clean design'],['متاح الاستلام من المكان','Pickup available from our location'],['الدفع: عند الاستلام','Payment: cash on delivery'],['واتساب','WhatsApp'],['إنستجرام','Instagram'],['فيسبوك','Facebook'],['التوصيل','Delivery']].sort((a,b)=>b[0].length-a[0].length);
const dig=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const tr=s=>{let o=s;for(const[a,b]of D){if(o.includes(a))o=o.split(a).join(b)}return dig(o)};
let lang='ar';try{lang=localStorage.getItem('tn_lang')||'ar'}catch(e){}const orig=new WeakMap(),oattr=new WeakMap();let busy=false;
function walk(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())ns.push(w.currentNode);return ns}
function apply(){busy=true;const en=lang==='en';document.documentElement.lang=en?'en':'ar';document.documentElement.dir=en?'ltr':'rtl';document.title=en?'Toscanini Naturals | Natural Hair, Skin & Body Care in Egypt':document.title;
walk(document.body).forEach(n=>{if(n.parentElement&&n.parentElement.closest('.lang-btn'))return;if(!orig.has(n))orig.set(n,n.nodeValue);const o=orig.get(n);const v=en?tr(o):o;if(n.nodeValue!==v)n.nodeValue=v});
document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el=>{if(!oattr.has(el))oattr.set(el,{p:el.getAttribute('placeholder'),t:el.getAttribute('title'),a:el.getAttribute('aria-label')});const o=oattr.get(el);[['placeholder',o.p],['title',o.t],['aria-label',o.a]].forEach(([k,v])=>{if(v!=null)el.setAttribute(k,en?tr(v):v)})});
const b=document.querySelector('.lang-btn');const bl=en?'عربي':'EN';if(b&&b.textContent!==bl)b.textContent=bl;busy=false}
function init(){const host=document.querySelector('.head-actions')||document.querySelector('.header');if(host&&!document.querySelector('.lang-btn')){const b=document.createElement('button');b.className='lang-btn';b.type='button';b.setAttribute('aria-label','Language / اللغة');b.textContent=lang==='en'?'عربي':'EN';b.onclick=()=>{lang=lang==='en'?'ar':'en';try{localStorage.setItem('tn_lang',lang)}catch(e){}apply()};host.prepend(b)}apply();
let deb;new MutationObserver(ms=>{if(busy||lang!=='en')return;const has=ms.some(m=>[...m.addedNodes].some(n=>n.nodeType===1&&/[\u0600-\u06FF]/.test(n.textContent||'')));if(!has)return;clearTimeout(deb);deb=setTimeout(apply,120)}).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();

/* v23 admin hero image manager */
(function(){let pending='';const heroImg=()=>document.querySelector('.hero-img img');
async function loadHero(){try{if(!db)return;const s=await db.collection('settings').doc('site').get();const d=s.exists?s.data():null;if(d&&d.heroImage&&heroImg())heroImg().src=driveUrl(d.heroImage);const p=document.getElementById('heroPreview');if(p&&d&&d.heroImage)p.src=driveUrl(d.heroImage)}catch(e){}}
function build(){const admin=document.getElementById('admin');if(!admin||document.getElementById('heroManager'))return;const box=document.createElement('div');box.id='heroManager';box.style.cssText='background:#f7f1e3;border:1px solid rgba(19,44,74,.25);border-radius:20px;padding:18px;margin:18px 0';
box.innerHTML='<h3 style="color:#132c4a;margin:0 0 6px">صورة الواجهة الرئيسية</h3><p style="margin:0 0 12px;color:#5f7f92">غيّري صورة الهيرو من هنا: ارفعي صورة أو الصقي رابط صورة / Google Drive ثم اضغطي حفظ.</p><img id="heroPreview" alt="Hero preview" style="width:100%;max-height:260px;object-fit:cover;border-radius:16px;background:#fff"><input id="heroUrl" type="url" placeholder="رابط الصورة أو Google Drive" style="width:100%;margin:12px 0;padding:13px;border-radius:12px;border:1px solid #aebfca;box-sizing:border-box"><input id="heroFile" type="file" accept="image/*" style="width:100%;margin:0 0 12px"><div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" id="heroSave" class="btn">حفظ صورة الواجهة</button><button type="button" id="heroReset" class="btn" style="background:#5f7f92!important">استعادة الصورة الافتراضية</button></div>';
const grid=admin.querySelector('.admin-grid');if(grid)admin.insertBefore(box,grid);else admin.appendChild(box);
const prev=document.getElementById('heroPreview');if(heroImg())prev.src=heroImg().src;
document.getElementById('heroUrl').addEventListener('input',e=>{pending=e.target.value.trim();if(pending)prev.src=driveUrl(pending)});
document.getElementById('heroFile').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const sc=Math.min(1,1400/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);pending=c.toDataURL('image/jpeg',.82);prev.src=pending;toast('تم ضغط الصورة، اضغطي حفظ')};im.src=r.result};r.readAsDataURL(f)});
document.getElementById('heroSave').onclick=async()=>{const v=pending||document.getElementById('heroUrl').value.trim();if(!v)return toast('اختاري صورة أو الصقي رابط أولاً');if(!db||!user)return toast('سجلي الدخول كأدمن أولاً');try{await db.collection('settings').doc('site').set({heroImage:v,updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});if(heroImg())heroImg().src=driveUrl(v);toast('تم تحديث صورة الواجهة')}catch(e){toast('تعذر الحفظ: '+(e.message||e))}};
document.getElementById('heroReset').onclick=async()=>{if(!db||!user)return toast('سجلي الدخول كأدمن أولاً');try{await db.collection('settings').doc('site').set({heroImage:'',updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});pending='';document.getElementById('heroUrl').value='';if(heroImg())heroImg().src=SERUM;prev.src=SERUM;toast('تمت استعادة الصورة الافتراضية')}catch(e){toast('تعذر الحفظ: '+(e.message||e))}};
loadHero()}
function init(){build();loadHero()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();setTimeout(init,1500)})();

/* v27 hero cache sync + service worker auto update */
(function(){async function syncHero(){try{if(!db)return;const s=await db.collection('settings').doc('site').get();const d=s.exists?s.data():null;const img=document.getElementById('heroImg')||document.querySelector('.hero-img img');if(d&&d.heroImage){const u=driveUrl(d.heroImage);try{localStorage.setItem('tn_hero',u)}catch(e){}if(img&&img.src!==u)img.src=u}else{try{localStorage.removeItem('tn_hero')}catch(e){}}}catch(e){}}
setTimeout(syncHero,800);
if('serviceWorker' in navigator){let refreshing=false;const hadController=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!hadController||refreshing)return;refreshing=true;try{if(sessionStorage.getItem('tn_sw_reload'))return;sessionStorage.setItem('tn_sw_reload','1')}catch(e){}location.reload()});window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').then(r=>{r.update();}).catch(()=>{})})}})();

/* v32 visible admin link + sign-in gate + professional dashboard */
(function(){function goAdmin(e){if(e)e.preventDefault();const a=document.getElementById('admin');if(a){a.classList.remove('hidden');a.style.display='';a.scrollIntoView({behavior:'smooth'})}history.replaceState(null,'','#admin');gate()}
function link(parent,label){if(!parent||parent.querySelector('.admin-nav-link'))return;const a=document.createElement('a');a.href='#admin';a.className='admin-nav-link';a.textContent=label;a.onclick=goAdmin;parent.appendChild(a)}
function gate(){const admin=document.getElementById('admin');if(!admin)return;let g=document.getElementById('adminGate');if(!g){g=document.createElement('div');g.id='adminGate';g.className='admin-gate';admin.prepend(g)}
const em=user&&user.email?user.email.toLowerCase():'';const ok=em&&ADMINS.includes(em);
if(ok){g.innerHTML='<div class="admin-gate-in"><b>لوحة تحكم توسكانيني</b><span>مسجلة الدخول كأدمن: '+em+'</span></div>';admin.classList.remove('hidden')}
else if(em){g.innerHTML='<div class="admin-gate-in"><b>لوحة التحكم</b><span>الحساب الحالي ('+em+') ليس أدمن. سجلي الخروج ثم ادخلي بحساب المتجر.</span><button type="button" class="btn" id="adminSwitch">تسجيل الخروج وتبديل الحساب</button></div>';const b=document.getElementById('adminSwitch');if(b)b.onclick=async()=>{try{await auth.signOut()}catch(e){}signIn()}}
else{g.innerHTML='<div class="admin-gate-in"><b>لوحة تحكم توسكانيني</b><span>سجلي الدخول بجوجل بحساب المتجر لفتح لوحة التحكم.</span><button type="button" class="btn" id="adminSignIn">تسجيل الدخول بجوجل</button></div>';const b=document.getElementById('adminSignIn');if(b)b.onclick=signIn}}
async function signIn(){try{await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider())}catch(e){const gb=document.getElementById('googleBtn');if(gb)gb.click();else toast('تعذر تسجيل الدخول: '+(e.message||e))}setTimeout(gate,600)}
function init(){link(document.querySelector('.mainnav'),'لوحة التحكم');link(document.querySelector('.side-menu'),'لوحة التحكم');const f=document.querySelector('footer');link(f,'لوحة التحكم');gate();if(location.hash==='#admin')goAdmin();if(auth)auth.onAuthStateChanged(()=>setTimeout(gate,300))}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();setTimeout(init,1200)})();

/* v33 admin section always visible, content admin-only */
(function(){function enforce(){const a=document.getElementById('admin');if(!a)return;a.classList.remove('hidden');a.style.display='';const em=user&&user.email?user.email.toLowerCase():'';const ok=em&&ADMINS.includes(em);a.querySelectorAll('.admin-grid,#heroManager,.admin-stats,.admin-search').forEach(el=>{el.style.display=ok?'':'none'})}enforce();if(auth)auth.onAuthStateChanged(()=>setTimeout(enforce,200))})();

/* v34 easy professional product add/edit: live preview + discount + clear */
(function(){function build(){const admin=document.getElementById('admin');if(!admin||document.getElementById('prodPreview'))return;const forms=[...admin.querySelectorAll('form')];const form=forms.find(f=>f.textContent.includes('حفظ المنتج'))||forms[0];if(!form)return;form.classList.add('prod-form');
const wrap=document.createElement('div');wrap.className='prod-editor';wrap.innerHTML='<div class="prod-preview" id="prodPreview"><div class="pp-badge" id="ppBadge" style="display:none">عرض</div><img id="ppImg" alt="معاينة المنتج"><div class="pp-cat" id="ppCat">عناية بالشعر</div><h4 id="ppName">اسم المنتج</h4><div class="pp-en" id="ppEn">Product name</div><p id="ppDesc">وصف المنتج يظهر هنا أثناء الكتابة.</p><div class="pp-price"><b id="ppPrice">٠ جنيه</b><s id="ppOld"></s><span id="ppDisc"></span></div><button type="button" class="btn pp-add">أضف إلى السلة</button></div><div class="prod-tools"><button type="button" id="prodClear">منتج جديد / مسح النموذج</button><span id="prodHint">املئي الحقول وستظهر المعاينة مباشرة كما سيراها العميل.</span></div>';
form.parentNode.insertBefore(wrap,form);
const fields=[...form.querySelectorAll('input,select,textarea')];const byLabel=t=>fields.find(f=>{const l=f.closest('label')||form.querySelector('label[for="'+f.id+'"]');return (l&&l.textContent.includes(t))||(f.placeholder||'').includes(t)});
const nameAr=byLabel('الاسم بالعربية')||fields[0],nameEn=byLabel('الاسم بالإنجليزية')||fields[1],cat=fields.find(f=>f.tagName==='SELECT'),price=byLabel('السعر (جنيه)')||fields.find(f=>f.type==='number'),old=byLabel('قبل الخصم'),desc=byLabel('الوصف'),imgUrl=fields.find(f=>f.type==='url')||byLabel('رابط صورة'),file=fields.find(f=>f.type==='file'),offer=fields.find(f=>f.type==='checkbox');
let fileImg='';const arNum=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function upd(){const p=parseFloat(price&&price.value)||0,o=parseFloat(old&&old.value)||0;document.getElementById('ppName').textContent=(nameAr&&nameAr.value)||'اسم المنتج';document.getElementById('ppEn').textContent=(nameEn&&nameEn.value)||'Product name';document.getElementById('ppDesc').textContent=(desc&&desc.value)||'وصف المنتج يظهر هنا أثناء الكتابة.';document.getElementById('ppCat').textContent=cat?cat.options[cat.selectedIndex].text:'';document.getElementById('ppPrice').textContent=arNum(p)+' جنيه';document.getElementById('ppOld').textContent=o>p?arNum(o)+' جنيه':'';const disc=o>p?Math.round((1-p/o)*100):0;document.getElementById('ppDisc').textContent=disc?'خصم '+arNum(disc)+'٪':'';document.getElementById('ppBadge').style.display=(offer&&offer.checked)||disc?'':'none';const src=fileImg||(imgUrl&&imgUrl.value?driveUrl(imgUrl.value.trim()):LOGO);const im=document.getElementById('ppImg');if(im.src!==src)im.src=src;const hint=document.getElementById('prodHint');hint.textContent=disc?'خصم محسوب تلقائياً: '+arNum(disc)+'٪ — سيظهر على بطاقة المنتج.':'املئي الحقول وستظهر المعاينة مباشرة كما سيراها العميل.'}
form.addEventListener('input',upd);form.addEventListener('change',upd);
if(file)file.addEventListener('change',()=>{const f=file.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{fileImg=r.result;upd()};r.readAsDataURL(f)});
document.getElementById('prodClear').onclick=()=>{form.reset();fileImg='';const hid=form.querySelector('input[type=hidden]');if(hid)hid.value='';upd();toast('جاهز لإضافة منتج جديد');if(nameAr)nameAr.focus()};
setInterval(upd,1500);upd()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();setTimeout(build,1200)})();

/* v36 dashboard hidden unless admin signed in */
(function(){function apply(){const a=document.getElementById('admin');if(!a)return;const em=user&&user.email?user.email.toLowerCase():'';const ok=em&&ADMINS.includes(em);a.style.display=ok?'':'none';a.classList.toggle('hidden',!ok);const g=document.getElementById('adminGate');if(g)g.style.display=ok?'':'none';document.querySelectorAll('.admin-nav-link').forEach(l=>{l.style.display=ok?'':'none'})}apply();if(auth)auth.onAuthStateChanged(()=>setTimeout(apply,200))})();

/* v40 admin category images */
(function(){const CATS2=[['hair','عناية بالشعر'],['skin','عناية بالبشرة'],['body','عناية بالجسم'],['splash','بادي سبلاش وعطور'],['offers','العروض']];let pending={};
function apply(map){if(!map)return;document.querySelectorAll('.cat').forEach((b,i)=>{const key=b.dataset.cat||b.getAttribute('data-cat')||(CATS2[i]&&CATS2[i][0]);const img=b.querySelector('img');if(key&&map[key]&&img)img.src=driveUrl(map[key])});CATS2.forEach(([k])=>{const p=document.getElementById('catPrev-'+k);if(p&&map[k])p.src=driveUrl(map[k])})}
try{apply(JSON.parse(localStorage.getItem('tn_cats')||'null'))}catch(e){}
async function load(){try{if(!db)return;const s=await db.collection('settings').doc('site').get();const d=s.exists?s.data():null;if(d&&d.categoryImages){apply(d.categoryImages);try{localStorage.setItem('tn_cats',JSON.stringify(d.categoryImages))}catch(e){}pending={...d.categoryImages}}}catch(e){}}
function build(){const admin=document.getElementById('admin');if(!admin||document.getElementById('catManager'))return;const box=document.createElement('div');box.id='catManager';box.style.cssText='background:rgba(255,255,255,.82);border:1px solid rgba(168,191,202,.7);border-radius:22px;padding:20px;margin:18px 0';
box.innerHTML='<h3 style="color:#132c4a;margin:0 0 6px">صور الفئات</h3><p style="margin:0 0 14px;color:#5f7f92">اختاري صورة لكل فئة: ارفعي صورة أو الصقي رابط صورة / Google Drive ثم احفظي.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px">'+CATS2.map(([k,label])=>'<div style="background:#f7f1e3;border:1px solid rgba(168,191,202,.7);border-radius:18px;padding:14px;text-align:center"><img id="catPrev-'+k+'" alt="'+label+'" style="width:96px;height:96px;object-fit:cover;border-radius:50%;background:#fff;border:3px solid #aebfca"><div style="font-weight:900;color:#132c4a;margin:10px 0">'+label+'</div><input type="url" id="catUrl-'+k+'" placeholder="رابط الصورة أو Drive" style="width:100%;box-sizing:border-box;margin-bottom:8px"><input type="file" id="catFile-'+k+'" accept="image/*" style="width:100%"></div>').join('')+'</div><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button type="button" id="catSave" class="btn">حفظ صور الفئات</button><button type="button" id="catReset" class="btn" style="background:#5f7f92!important">استعادة الصور الافتراضية</button></div>';
const grid=admin.querySelector('.admin-grid');if(grid)admin.insertBefore(box,grid);else admin.appendChild(box);
const cur=[...document.querySelectorAll('.cat img')];CATS2.forEach(([k],i)=>{const p=document.getElementById('catPrev-'+k);if(p&&cur[i])p.src=cur[i].src;
const url=document.getElementById('catUrl-'+k);url.addEventListener('input',()=>{pending[k]=url.value.trim();if(pending[k])p.src=driveUrl(pending[k])});
const file=document.getElementById('catFile-'+k);file.addEventListener('change',()=>{const f=file.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const sc=Math.min(1,700/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);pending[k]=c.toDataURL('image/jpeg',.82);p.src=pending[k];toast('تم ضغط الصورة، اضغطي حفظ')};im.src=r.result};r.readAsDataURL(f)})});
document.getElementById('catSave').onclick=async()=>{if(!db||!user)return toast('سجلي الدخول كأدمن أولاً');const clean={};Object.entries(pending).forEach(([k,v])=>{if(v)clean[k]=v});if(!Object.keys(clean).length)return toast('اختاري صورة واحدة على الأقل');try{await db.collection('settings').doc('site').set({categoryImages:clean,updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});apply(clean);try{localStorage.setItem('tn_cats',JSON.stringify(clean))}catch(e){}toast('تم تحديث صور الفئات')}catch(e){toast('تعذر الحفظ: '+(e.message||e))}};
document.getElementById('catReset').onclick=async()=>{if(!db||!user)return toast('سجلي الدخول كأدمن أولاً');try{await db.collection('settings').doc('site').set({categoryImages:{},updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});try{localStorage.removeItem('tn_cats')}catch(e){}toast('تمت الاستعادة، حدثي الصفحة')}catch(e){toast('تعذر الحفظ: '+(e.message||e))}};
load()}
function init(){try{apply(JSON.parse(localStorage.getItem('tn_cats')||'null'))}catch(e){}build();load()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();setTimeout(init,1200)})();
