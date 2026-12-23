const $ = selector => document.querySelector(selector);
const products = [
  {id:'mouse', category:'Игровая мышь', name:'Logitech G Pro X3<br>Superstrike', price:109990, specs:{'Подключение':'Беспроводное','Тип сенсора':'Оптический'}},
  {id:'headset', category:'Гарнитура', name:'Logitech G<br>Pro X3 Lightspeed', price:89990, specs:{'Подключение':'Беспроводное'}},
  {id:'monitor', category:'Монитор', name:'BenQ Zowie<br>400 Гц', price:409990, specs:{'Тип матрицы':'TN'}},
  {id:'mic', category:'Микрофон', name:'HyperX<br>QuadCast 2', price:89990, specs:{'Подключение':'Проводное'}},
  {id:'keyboard', ext:'webp', category:'Клавиатура', name:'Logitech G<br>TKL RGB', price:99990, specs:{'Подключение':'Проводное','Подсветка':'RGB','Формат':'Без цифрового блока'}},
  {id:'pad', ext:'webp', category:'Коврик для мыши', name:'BenQ ZOWIE<br>Red', price:19990, color:'Красный', specs:{'Края':'Прошитые','Форма':'Прямоугольная'}},
  {id:'gpu', ext:'webp', category:'Видеокарта', name:'NVIDIA GeForce<br>RTX 4090', price:999990, color:'Чёрный с серебристым', specs:{'Серия':'GeForce RTX 40','Интерфейс':'PCI Express'}},
  {id:'ps5', ext:'webp', category:'Игровая консоль', name:'Sony<br>PlayStation 5 Pro', price:850990, color:'Бело-чёрный', specs:{'Платформа':'PlayStation 5','Геймпад':'DualSense'}}
];
const money = n => n.toLocaleString('ru-RU') + ' ₸';
const photo = p => '<img src="images/'+p.id+'.'+(p.ext||'png')+'" alt="'+title(p).replace('<br>',' ')+'">';
const line = (key,value) => '<div class="line"><span>'+key+'</span><b>'+value+'</b></div>';
// Русские строки служат ключами. Далее идут казахский и английский переводы.
const translations = {
 'Язык':['Тіл','Language'],
 'Каталог':['Каталог','Catalog'],
 'Доставка':['Жеткізу','Delivery'],
 'Контакты':['Байланыс','Contact'],
 'Корзина':['Себет','Cart'],
 'Меню':['Мәзір','Menu'],
 'Закрыть':['Жабу','Close'],
 'LOGITECH　 /　 ИГРОВЫЕ МЫШИ':['LOGITECH　 /　 ОЙЫН ТІНТУІРЛЕРІ','LOGITECH　 /　 GAMING MICE'],
 'Смотреть товар　→':['Тауарды көру　→','View product　→'],
 'Категории товаров':['Тауар санаттары','Product categories'],
 'Все товары':['Барлығы','All products'],
 'Мыши':['Тінтуірлер','Mice'],
 'Гарнитуры':['Гарнитуралар','Headsets'],
 'Мониторы':['Мониторлар','Monitors'],
 'Микрофоны':['Микрофондар','Microphones'],
 'Клавиатуры':['Пернетақталар','Keyboards'],
 'Коврики':['Кілемшелер','Mouse pads'],
 'Видеокарты':['Бейнекарталар','Graphics cards'],
 'Консоли':['Консольдер','Consoles'],
 'Игровая мышь':['Ойын тінтуірі','Gaming mouse'],
 'Гарнитура':['Гарнитура','Headset'],
 'Монитор':['Монитор','Monitor'],
 'Микрофон':['Микрофон','Microphone'],
 'Клавиатура':['Пернетақта','Keyboard'],
 'Коврик для мыши':['Тінтуір кілемшесі','Mouse pad'],
 'Видеокарта':['Бейнекарта','Graphics card'],
 'Игровая консоль':['Ойын консолі','Game console'],
 'В наличии':['Қоймада бар','In stock'],
 'Цвет':['Түсі','Color'],
 'Чёрный':['Қара','Black'],
 'Красный':['Қызыл','Red'],
 'Чёрный с серебристым':['Қара және күміс түсті','Black and silver'],
 'Бело-чёрный':['Ақ және қара','White and black'],
 'Подключение':['Қосылым','Connection'],
 'Беспроводное':['Сымсыз','Wireless'],
 'Проводное':['Сымды','Wired'],
 'Тип сенсора':['Сенсор түрі','Sensor type'],
 'Оптический':['Оптикалық','Optical'],
 'Тип матрицы':['Матрица түрі','Panel type'],
 'Подсветка':['Жарықтандыру','Lighting'],
 'Формат':['Пішімі','Layout'],
 'Без цифрового блока':['Сандық блогы жоқ','Tenkeyless'],
 'Края':['Жиектері','Edges'],
 'Прошитые':['Тігілген','Stitched'],
 'Форма':['Пішіні','Shape'],
 'Прямоугольная':['Тік төртбұрыш','Rectangular'],
 'Серия':['Сериясы','Series'],
 'Интерфейс':['Интерфейс','Interface'],
 'Платформа':['Платформа','Platform'],
 'Геймпад':['Геймпад','Controller'],
 'Назад в каталог':['Каталогқа оралу','Back to catalog'],
 'В корзину':['Себетке қосу','Add to cart'],
 'В корзине':['Себетте','In cart'],
 'Купить сейчас':['Қазір сатып алу','Buy now'],
 'Самовывоз в Астане бесплатно':['Астанада өзіңіз тегін алып кете аласыз','Free pickup in Astana'],
 'Корзина пуста':['Себет бос','Your cart is empty'],
 'Перейти в каталог':['Каталогқа өту','Browse products'],
 'Убрать':['Алып тастау','Remove'],
 'Увеличить количество':['Санын көбейту','Increase quantity'],
 'Уменьшить количество':['Санын азайту','Decrease quantity'],
 'Итого':['Барлығы','Total'],
 'Самовывоз в Астане':['Астанада өзіңіз алып кету','Pickup in Astana'],
 'Оформить заказ':['Тапсырыс беру','Checkout'],
 'Оформление заказа':['Тапсырысты рәсімдеу','Checkout'],
 'Вернуться к товару':['Тауарға оралу','Back to product'],
 'Вернуться в корзину':['Себетке оралу','Back to cart'],
 'Контактные данные':['Байланыс деректері','Contact details'],
 'Имя и фамилия':['Аты-жөніңіз','Full name'],
 'Введите имя и фамилию':['Аты-жөніңізді енгізіңіз','Enter your full name'],
 'Номер телефона':['Телефон нөмірі','Phone number'],
 'Введите номер телефона':['Телефон нөмірін енгізіңіз','Enter your phone number'],
 'Электронная почта':['Электрондық пошта','Email address'],
 'Введите адрес электронной почты':['Электрондық пошта мекенжайын енгізіңіз','Enter your email address'],
 'Учебная форма. Используйте вымышленные данные.':['Бұл оқу үлгісі. Ойдан шығарылған деректерді енгізіңіз.','Demo form. Please use fictional details.'],
 'Ваш заказ':['Тапсырысыңыз','Your order'],
 'Подтвердить заказ':['Тапсырысты растау','Confirm order'],
 'Оплата при получении':['Тауарды алған кезде төлеу','Pay on pickup'],
 'Астана　 /　 hello@cherny.example':['Астана　 /　 hello@cherny.example','Astana　 /　 hello@cherny.example'],
 'Доступен бесплатный самовывоз в Астане. Курьерской доставки пока нет.':['Астанада тапсырысты өзіңіз тегін алып кете аласыз. Курьерлік жеткізу әзірге жоқ.','Free pickup in Astana. Courier delivery is currently unavailable.'],
 'Астана, Казахстан. Учебный адрес — hello@cherny.example':['Астана, Қазақстан. Үлгі мекенжайы — hello@cherny.example','Astana, Kazakhstan. Demo address — hello@cherny.example'],
 'Данные проверены':['Деректер тексерілді','Details verified'],
 'Это учебный магазин. Данные не отправлены, заказ не создан.':['Бұл оқу дүкені. Деректер жіберілген жоқ, тапсырыс жасалмады.','This is a demo store. No data was sent and no order was placed.']
};
function read(key,fallback){
  try{return JSON.parse(localStorage.getItem('cherny.'+key)) ?? fallback}
  catch{return fallback}
}
function save(key,value){
  try{localStorage.setItem('cherny.'+key,JSON.stringify(value))}catch{}
}
let lang=read('lang','ru');
if(!['ru','kk','en'].includes(lang)) lang='ru';
const t = key => lang==='ru' ? key : translations[key]?.[lang==='kk'?0:1] ?? key;
const title = p => lang==='en'?p.name.replace('Гц','Hz'):p.name;
const fields = [...document.querySelectorAll('[data-i]')].map(el=>[el,el.textContent]);
function translate(){
  document.documentElement.lang=lang;
  $('#lang').value=lang;
  $('#lang').setAttribute('aria-label',t('Язык'));
  $('#filter').setAttribute('aria-label',t('Категории товаров'));
  $('input[name=customer]').placeholder=t('Введите имя и фамилию');
  fields.forEach(([el,key])=>el.textContent=t(key));
  document.querySelectorAll('small').forEach(el=>el.textContent=t(el.dataset.error||''));
}
let category='';
const cart={};
const stored=read('cart',{});
for(const {id} of products){
  if(Number.isInteger(stored[id]) && stored[id]>0) cart[id]=Math.min(99,stored[id]);
}
const contents=()=>products.filter(p=>cart[p.id]).map(p=>({p,n:cart[p.id]}));
const total=rows=>rows.reduce((s,{p,n})=>s+p.price*n,0);
function count(n){
  if(lang==='kk')return n+' тауар';
  if(lang==='en')return n+(n===1?' item':' items');
  return n+' '+(n%100>=11 && n%100<=14?'товаров':n%10===1?'товар':[2,3,4].includes(n%10)?'товара':'товаров');
}
function badge(){
  $('#qty').textContent=contents().reduce((s,row)=>s+row.n,0);
}
function catalog(){
  const items=products.filter(p=>!category||p.id===category);
  $('#count').textContent=count(items.length);
  document.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.category===category));
  $('#cards').innerHTML=items.map(p=>`
    <article class="card">
      <a href="#product/${p.id}">${photo(p)}<span>${t(p.category)}</span><h3>${title(p)}</h3></a>
      <div class="buyline"><b>${money(p.price)}</b>${addButton(p)}</div>
    </article>`).join('');
}
function addButton(p){
  return cart[p.id] ? `<a class="added" href="#cart">${t('В корзине')} · ${cart[p.id]}</a>`:
    `<button class="add" data-add="${p.id}" aria-label="${t('В корзину')} — ${title(p).replace('<br>',' ')}">${t('В корзину')}</button>`;
}
$('#filter').onclick=e=>{
  const b=e.target.closest('button');
  if(b){category=b.dataset.category;catalog()}
};
function toggleMenu(open){
  $('#nav').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',open);
  $('#menu').textContent=open?t('Закрыть')+' ×':t('Меню')+' ☰';
}
$('#menu').onclick=()=>toggleMenu(!$('#nav').classList.contains('open'));
$('#nav').onclick=()=>toggleMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
const back=(path,key)=>`<a class="back" href="#${path}">←　${t(key)}</a>`;
function detail(p){
  const rows=Object.entries(p.specs).map(([k,v])=>line(t(k),t(v))).join('');
  $('#product').innerHTML=back('catalog','Назад в каталог')+`
    <div class="grid detail">${photo(p)}<div class="description">
    <strong>${t('В наличии').toUpperCase()}　 /　 ${t(p.category).toUpperCase()}</strong>
    <h1>${p.id==='mouse'?p.name.replace('Pro X3<br>Superstrike','PRO X3<br>SUPERSTRIKE'):title(p)}</h1>
    <b class="price">${money(p.price)}</b>
    ${line(t('Цвет'),t(p.color||'Чёрный'))+rows}
    <div class="purchase">${addButton(p)}<a class="cta" href="#order/${p.id}">${t('Купить сейчас')} →</a></div>
    <span>${t('Самовывоз в Астане бесплатно')}</span></div></div>`;
}
function drawCart(rows){
  const list=rows.map(({p,n})=>`
    <article class="cartrow" data-id="${p.id}">
      <a href="#product/${p.id}">${photo(p)}<div><h3>${title(p)}</h3><span>${money(p.price)} × ${n}</span></div></a>
      <div class="step"><button data-action="minus" aria-label="${t('Уменьшить количество')}" ${n===1?'disabled':''}>−</button><b>${n}</b><button data-action="plus" aria-label="${t('Увеличить количество')}" ${n===99?'disabled':''}>+</button></div>
      <div class="subtotal"><b>${money(p.price*n)}</b><button data-action="remove">${t('Убрать')}</button></div>
    </article>`).join('');
  $('#cart').innerHTML=back('catalog','Назад в каталог')+`<h1>${t('Корзина')}</h1>`+
    (rows.length?`<div class="cartgrid"><div>${list}</div><aside class="panel"><h2>${t('Ваш заказ')}</h2>
    ${line(count(Number($('#qty').textContent)),money(total(rows)))}${line(t('Самовывоз в Астане'),money(0))}
    <div class="grand" aria-live="polite">${line(t('Итого'),money(total(rows)))}</div>
    <a class="cta" href="#order/cart">${t('Оформить заказ')} →</a></aside></div>`:
    `<div class="empty panel"><h2>${t('Корзина пуста')}</h2><a class="cta" href="#catalog">${t('Перейти в каталог')} →</a></div>`);
}
function checkout(rows,fromCart){
  $('#return').href=fromCart?'#cart':'#product/'+rows[0].p.id;
  $('#return').textContent='←　'+t(fromCart?'Вернуться в корзину':'Вернуться к товару');
  $('#summary').innerHTML=rows.map(({p,n})=>`<div class="chosen">${photo(p)}<div><b>${title(p)}</b><br>${t(p.color||'Чёрный')}<br>${n} × ${money(p.price)}</div></div>`).join('')+
    line(t('Самовывоз в Астане'),money(0))+line(t('Итого'),money(total(rows)));
}
function render(scroll=true){
  const [route,id]=location.hash.slice(1).split('/');
  const p=products.find(item=>item.id===id);
  const rows=contents();
  let page='home';
  if(route==='product'&&p)page='product';
  if(route==='cart')page='cart';
  if(route==='order'&&(p||id==='cart'))page=p||rows.length?'order':'cart';
  document.querySelectorAll('main section').forEach(s=>s.hidden=s.id!==page);
  badge();catalog();toggleMenu(false);
  if(page==='cart')drawCart(rows);
  if(page==='product')detail(p);
  if(page==='order')checkout(p?[{p,n:1}]:rows,!p);
  document.title=(page==='product'?title(p).replace('<br>',' '):t({home:'Каталог',cart:'Корзина',order:'Оформление заказа'}[page]))+' — CHERNY MARKET';
  if(scroll){
    if(route==='catalog')$('#catalog').scrollIntoView();
    else window.scrollTo(0,0);
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-add],[data-action]');
  if(!b)return;
  const id=b.dataset.add||b.closest('[data-id]').dataset.id;
  const action=b.dataset.action;
  if(action==='remove')delete cart[id];
  else cart[id]=Math.max(1,Math.min(99,(cart[id]||0)+(action==='minus'?-1:1)));
  save('cart',cart);
  render(false);
  const focus=action?$('#cart [data-id="'+id+'"] [data-action="'+action+'"]:enabled')||$('#cart button:enabled')||$('#cart .cta'):$('section:not([hidden]) .added');
  if(focus && e.detail===0)focus.focus({preventScroll:true});
});
$('#lang').onchange=e=>{
  lang=e.target.value;save('lang',lang);translate();render(false);
};
window.addEventListener('hashchange',()=>{
  $('form').reset();
  document.querySelectorAll('input').forEach(input=>showError(input,''));
  render();
});
function message(title,body){
  $('#heading').textContent=t(title);
  $('dialog p').textContent=t(body);
  $('dialog').showModal();
}
$('#close').onclick=()=>$('dialog').close();
document.querySelectorAll('[data-info]').forEach(b=>b.onclick=()=>{
  if(b.dataset.info==='delivery')message('Доставка','Доступен бесплатный самовывоз в Астане. Курьерской доставки пока нет.');
  else message('Контакты','Астана, Казахстан. Учебный адрес — hello@cherny.example');
});
function showError(input,key){
  input.nextElementSibling.dataset.error=key;
  input.nextElementSibling.textContent=t(key);
  input.setAttribute('aria-invalid',Boolean(key));
}
$('form').oninput=e=>showError(e.target,'');
$('form').onsubmit=e=>{
  e.preventDefault();
  const {customer,phone,email}=e.target.elements;
  showError(customer,/^[\p{L}][\p{L} ’'-]*[\p{L}]$/u.test(customer.value.trim())?'':'Введите имя и фамилию');
  showError(phone,/^\+?[\d() -]+$/.test(phone.value.trim()) && /^[78]\d{10}$/.test(phone.value.replace(/\D/g,''))?'':'Введите номер телефона');
  showError(email,email.validity.valid && /@.+\.[^\s.]+$/.test(email.value)?'':'Введите адрес электронной почты');
  const error=$('[aria-invalid=true]');
  if(error)return error.focus();
  if(location.hash==='#order/cart'){
    for(const id of Object.keys(cart))delete cart[id];
    save('cart',cart);
    location.hash='cart';
  }
  message('Данные проверены','Это учебный магазин. Данные не отправлены, заказ не создан.');
  e.target.reset();
};
translate();
render();
