const PRODUCTS=[
{id:1,name:"عود ملكي",img:"producta.png",price:105.5,stars:5},
{id:2,name:"مسك أبيض",img:"productb.png",price:97.75,stars:5},
{id:3,name:"عنبر ذهبي",img:"productc.png",price:86.25,stars:4},
{id:4,name:"ورد دمشقي",img:"productd.png",price:99.75,stars:5},
{id:5,name:"ياسمين الليل",img:"producte.png",price:83.25,stars:4},
{id:6,name:"صندل فاخر",img:"productf.png",price:72.5,stars:4}];
const $=id=>document.getElementById(id);
const cart={};
/* حفظ السلة عند الانتقال بين الصفحات */
try{Object.assign(cart,JSON.parse(sessionStorage.getItem("cart")||"{}"));}catch(e){}
const money=n=>n.toFixed(2);

/* عرض المنتجات */
$("products").innerHTML=PRODUCTS.map(p=>`
<div class="box"><img src="images/${p.img}" alt="${p.name}"><h3>${p.name}</h3>
<div class="stars">${"★".repeat(p.stars)}${"☆".repeat(5-p.stars)}</div>
<p class="price">$${money(p.price)}</p>
<button class="btn" data-id="${p.id}">أضف للسلة</button></div>`).join("");
$("products").addEventListener("click",e=>{
  const id=e.target.dataset.id; if(id) change(+id,1);
});
$("cart-items").addEventListener("click",e=>{
  const b=e.target.closest("button"); if(b) change(+b.dataset.id,+b.dataset.d);
});

function change(id,d){
  cart[id]=(cart[id]||0)+d;
  if(cart[id]<=0) delete cart[id];
  render();
}
function deliveryFee(sub){
  if(sub===0) return 0;
  if(sub<100) return 10;
  if(sub<250) return 7;
  return 0; // توصيل مجاني
}
function render(){
  const ids=Object.keys(cart);
  let sub=0,count=0;
  $("cart-items").innerHTML=ids.length?ids.map(id=>{
    const p=PRODUCTS.find(x=>x.id==id),q=cart[id];
    sub+=p.price*q; count+=q;
    return `<li><span>${p.name} × ${q}</span><span>
    <button data-id="${id}" data-d="-1">−</button>
    <button data-id="${id}" data-d="1">+</button></span></li>`;
  }).join(""):'<li class="empty">السلة فارغة</li>';
  const del=deliveryFee(sub),vat=sub*0.15;
  $("subtotal").textContent=money(sub);
  $("delivery").textContent=del?money(del):"مجاني";
  $("vat").textContent=money(vat);
  $("grand").textContent=money(sub+del+vat);
  $("cart-count").textContent=count;
  try{sessionStorage.setItem("cart",JSON.stringify(cart));}catch(e){}
}
$("checkout").onclick=()=>{
  if(!Object.keys(cart).length){$("msg").textContent="أضف منتجًا أولًا.";return;}
  $("msg").textContent=`تم الطلب بنجاح! الإجمالي: $${$("grand").textContent}`;
  Object.keys(cart).forEach(k=>delete cart[k]); render();
};
$("clear").onclick=()=>{Object.keys(cart).forEach(k=>delete cart[k]);$("msg").textContent="";render();};

render();

/* شريحة عامة (للرئيسية والآراء) */
function slider(root,ms){
  const slides=root.querySelectorAll(".slide"),dots=root.querySelector(".dots");
  let i=0,t;
  slides.forEach((_,k)=>{const b=document.createElement("button");
    b.setAttribute("aria-label","شريحة "+(k+1));b.onclick=()=>{go(k);restart();};dots.appendChild(b);});
  function go(n){i=(n+slides.length)%slides.length;
    slides.forEach((s,k)=>s.classList.toggle("active",k===i));
    dots.querySelectorAll("button").forEach((d,k)=>d.classList.toggle("on",k===i));}
  function restart(){clearInterval(t);t=setInterval(()=>go(i+1),ms);}
  go(0);restart();
}
document.querySelectorAll(".slider").forEach(s=>slider(s,6000));

/* تمييز رابط القسم الحالي */
const links=document.querySelectorAll(".navbar a");
addEventListener("scroll",()=>{
  let cur="home";
  document.querySelectorAll("section[id]").forEach(s=>{if(scrollY>=s.offsetTop-150)cur=s.id;});
  links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+cur));
});