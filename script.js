const books = [
  {id:1,title:"Nghĩ Giàu Và Làm Giàu",author:"Napoleon Hill",category:"business",label:"Kinh doanh",price:129000,color:1,cover:"Think<br>and Grow<br>Rich"},
  {id:2,title:"Tâm Lý Học Về Tiền",author:"Morgan Housel",category:"business",label:"Kinh doanh",price:145000,color:2,cover:"The<br>Psychology<br>of Money"},
  {id:3,title:"Sức Mạnh Của Thói Quen",author:"Charles Duhigg",category:"mind",label:"Tư duy",price:139000,color:3,cover:"The Power<br>of Habit"},
  {id:4,title:"Atomic Habits",author:"James Clear",category:"mind",label:"Tư duy",price:155000,color:4,cover:"Atomic<br>Habits"},
  {id:5,title:"Why We Sleep",author:"Matthew Walker",category:"health",label:"Sức khỏe",price:169000,color:5,cover:"Why We<br>Sleep"},
  {id:6,title:"Dinh Dưỡng Tối Giản",author:"Michael Pollan",category:"health",label:"Sức khỏe",price:118000,color:6,cover:"Food<br>Rules"},
  {id:7,title:"Tư Duy Nhanh Và Chậm",author:"Daniel Kahneman",category:"mind",label:"Tư duy",price:189000,color:7,cover:"Thinking,<br>Fast and<br>Slow"},
  {id:8,title:"Khởi Nghiệp Tinh Gọn",author:"Eric Ries",category:"business",label:"Kinh doanh",price:149000,color:8,cover:"The Lean<br>Startup"}
];
let activeCategory="all", searchTerm="", cart=JSON.parse(localStorage.getItem("annhien-cart")||"{}"), expanded=false;
const grid=document.getElementById("productGrid");
const money=n=>new Intl.NumberFormat("vi-VN").format(n)+"₫";
function renderBooks(){
  const found=books.filter(b=>(activeCategory==="all"||b.category===activeCategory)&&(b.title+" "+b.author).toLowerCase().includes(searchTerm));
  const visible=expanded?found:found.slice(0,4);
  grid.innerHTML=visible.length?visible.map((b,i)=>`<article class="product-card" style="animation-delay:${i*.07}s"><div class="product-visual"><span class="tag">${b.label}</span><div class="mini-book book-color-${b.color}"><small>AN NHIÊN<br>BOOKS</small><b>${b.cover}</b><span>READ · REFLECT · GROW</span></div><button class="quick-add" data-add="${b.id}" aria-label="Thêm ${b.title} vào giỏ">+</button></div><div class="product-info"><span class="product-category">${b.label}</span><h3>${b.title}</h3><div class="product-author">${b.author}</div><div class="product-price">${money(b.price)}</div></div></article>`).join(""):'<div class="empty-results">Không tìm thấy cuốn sách phù hợp. Thử từ khóa khác nhé.</div>';
  document.getElementById("showMore").style.display=found.length>4?"inline-flex":"none";
  document.getElementById("showMore").innerHTML=expanded?"Thu gọn <span>↑</span>":"Khám phá thêm <span>↓</span>";
}
function saveCart(){localStorage.setItem("annhien-cart",JSON.stringify(cart));renderCart()}
function addToCart(id){cart[id]=(cart[id]||0)+1;saveCart();showToast("Đã thêm sách vào giỏ hàng")}
function changeQty(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];saveCart()}
function renderCart(){
  const entries=Object.entries(cart).filter(([id,q])=>q>0),count=entries.reduce((s,[id,q])=>s+q,0),total=entries.reduce((s,[id,q])=>s+books.find(b=>b.id==id).price*q,0);
  document.getElementById("cartCount").textContent=count;document.getElementById("drawerCount").textContent=`(${count})`;document.getElementById("cartTotal").textContent=money(total);
  document.getElementById("cartItems").innerHTML=entries.length?entries.map(([id,q])=>{const b=books.find(x=>x.id==id);return `<div class="cart-row"><div class="cart-thumb"><span style="background:${({1:"#657a66",2:"#e4d4b8",3:"#c78f83",4:"#596c78",5:"#d8c5a4",6:"#89947c",7:"#b77c69",8:"#c9c8b5"})[b.color]}"></span></div><div><h4>${b.title}</h4><small>${money(b.price)}</small><div class="qty"><button data-qty="${id}" data-delta="-1">−</button><span>${q}</span><button data-qty="${id}" data-delta="1">+</button></div></div><span class="cart-price">${money(b.price*q)}</span></div>`}).join(""):'<div class="empty-cart">Giỏ hàng đang trống.<br><span>Chọn một cuốn sách bạn yêu thích nhé.</span></div>';
}
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2400)}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("overlay").classList.add("show");document.getElementById("cartDrawer").setAttribute("aria-hidden","false")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("overlay").classList.remove("show");document.getElementById("cartDrawer").setAttribute("aria-hidden","true")}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;expanded=false;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderBooks()});
document.getElementById("bookSearch").addEventListener("input",e=>{searchTerm=e.target.value.trim().toLowerCase();expanded=true;renderBooks()});
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)addToCart(Number(b.dataset.add))});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(b)changeQty(Number(b.dataset.qty),Number(b.dataset.delta))});
document.getElementById("showMore").addEventListener("click",()=>{expanded=!expanded;renderBooks()});
document.getElementById("cartOpen").addEventListener("click",openCart);document.getElementById("cartClose").addEventListener("click",closeCart);document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("checkout").addEventListener("click",()=>showToast(Object.keys(cart).length?"Đây là bản demo — cần kết nối hệ thống đặt hàng.":"Giỏ hàng của bạn đang trống."));
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();showToast("Cảm ơn bạn đã đăng ký nhận tin!");e.target.reset()});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("searchToggle").addEventListener("click",()=>{document.getElementById("books").scrollIntoView({behavior:"smooth"});setTimeout(()=>document.getElementById("bookSearch").focus(),450)});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
renderBooks();renderCart();
