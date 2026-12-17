const foods = [
  {id:1,name:"Veg Sandwich",desc:"Toasted bread with fresh vegetables",price:45,icon:"🥪"},
  {id:2,name:"Masala Dosa",desc:"Crispy dosa with potato masala",price:60,icon:"🥞"},
  {id:3,name:"Veg Fried Rice",desc:"Rice tossed with vegetables",price:75,icon:"🍚"},
  {id:4,name:"Paneer Roll",desc:"Soft roll filled with paneer",price:65,icon:"🌯"},
  {id:5,name:"Lemon Juice",desc:"Fresh and refreshing",price:25,icon:"🍋"},
  {id:6,name:"Filter Coffee",desc:"Classic South Indian coffee",price:20,icon:"☕"}
];
let cart = JSON.parse(localStorage.getItem("canteenCart") || "{}");
const menu = document.getElementById("menu");
const money = n => "₹" + n;
function renderMenu(){
  menu.innerHTML = foods.map(f => `<article class="food-card"><div class="food-icon">${f.icon}</div><h3>${f.name}</h3><p>${f.desc}</p><div class="food-bottom"><span>${money(f.price)}</span><button class="add-btn" data-add="${f.id}">+ Add</button></div></article>`).join("");
}
function saveCart(){localStorage.setItem("canteenCart",JSON.stringify(cart));}
function renderCart(){
  const entries = foods.filter(f => cart[f.id]);
  const count = entries.reduce((s,f)=>s+cart[f.id],0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("cartItems").innerHTML = entries.length ? entries.map(f=>`<div class="cart-row"><div><strong>${f.name}</strong>${money(f.price)} × ${cart[f.id]}<div class="qty"><button data-change="${f.id}" data-delta="-1" aria-label="Decrease ${f.name}">−</button><span>${cart[f.id]}</span><button data-change="${f.id}" data-delta="1" aria-label="Increase ${f.name}">+</button></div></div><b>${money(f.price*cart[f.id])}</b></div>`).join("") : '<p class="empty">Your cart is empty.</p>';
  const total=entries.reduce((s,f)=>s+f.price*cart[f.id],0);
  document.getElementById("total").textContent=money(total);
  document.getElementById("orderBtn").disabled=count===0;
}
function renderOrders(){
  const orders=JSON.parse(localStorage.getItem("canteenOrders")||"[]");
  document.getElementById("orderHistory").innerHTML=orders.length ? orders.slice().reverse().map(o=>`<div class="history-item"><strong>${o.id}</strong> · ${o.date}<br>${o.items} · <b>${money(o.total)}</b></div>`).join("") : '<p class="empty">No orders yet.</p>';
}
function toast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
menu.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=b.dataset.add;cart[id]=(cart[id]||0)+1;saveCart();renderCart();toast("Item added to your cart");});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-change]");if(!b)return;const id=b.dataset.change;cart[id]+=Number(b.dataset.delta);if(cart[id]<=0)delete cart[id];saveCart();renderCart();});
document.getElementById("orderBtn").addEventListener("click",()=>{
  const items=foods.filter(f=>cart[f.id]);const total=items.reduce((s,f)=>s+f.price*cart[f.id],0);
  const orders=JSON.parse(localStorage.getItem("canteenOrders")||"[]");
  orders.push({id:"ORD-"+Date.now().toString().slice(-6),date:new Date().toLocaleString(),items:items.map(f=>`${f.name} × ${cart[f.id]}`).join(", "),total});
  localStorage.setItem("canteenOrders",JSON.stringify(orders));cart={};saveCart();renderCart();renderOrders();toast("Order placed successfully!");
});
renderMenu();renderCart();renderOrders();
const status=document.getElementById("connectionStatus");
function updateStatus(){status.textContent=navigator.onLine?"● Online":"● Offline mode";}
window.addEventListener("online",updateStatus);window.addEventListener("offline",updateStatus);updateStatus();
let installPrompt;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;document.getElementById("installBtn").hidden=false;});
document.getElementById("installBtn").addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;document.getElementById("installBtn").hidden=true;});
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(err=>console.error("Service worker registration failed:",err)));}
