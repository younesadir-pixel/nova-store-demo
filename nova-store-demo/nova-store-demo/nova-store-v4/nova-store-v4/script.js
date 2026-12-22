const products = [
 {id:1,name:"Arc Table Lamp",category:"Living",type:"LIGHTING",price:148,image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85"},
 {id:2,name:"Forma Lounge Chair",category:"Living",type:"FURNITURE",price:420,image:"https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85"},
 {id:3,name:"Studio Carryall",category:"Carry",type:"DAILY CARRY",price:86,image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85"},
 {id:4,name:"Quiet Wireless",category:"Sound",type:"AUDIO",price:210,image:"https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=900&q=85"},
 {id:5,name:"Sculpt Ceramic Set",category:"Living",type:"OBJECTS",price:64,image:"https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85"},
 {id:6,name:"Everyday Weekender",category:"Carry",type:"TRAVEL",price:132,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85"},
 {id:7,name:"Mono Speaker",category:"Sound",type:"AUDIO",price:176,image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85"},
 {id:8,name:"Soft Form Vase",category:"Living",type:"OBJECTS",price:52,image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85"}
];
let activeFilter="All", cart=[];
const grid=document.getElementById("productGrid"), empty=document.getElementById("emptyState");
const money=n=>"$"+n.toLocaleString("en-US");
function renderProducts(){
 const q=document.getElementById("searchInput").value.trim().toLowerCase();
 const shown=products.filter(p=>(activeFilter==="All"||p.category===activeFilter)&&(p.name.toLowerCase().includes(q)||p.category.toLowerCase().includes(q)));
 grid.innerHTML=shown.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.type}</span><button class="quick-add" data-add="${p.id}">＋ ADD TO BAG</button></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.category} / NOVA EDITION</p></div><span class="price">${money(p.price)}</span></div></article>`).join("");
 empty.hidden=shown.length>0;
}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
document.getElementById("searchInput").addEventListener("input",renderProducts);
const drawer=document.getElementById("cartDrawer"),overlay=document.getElementById("overlay");
function openCart(){drawer.classList.add("open");overlay.classList.add("open")}
function closeCart(){drawer.classList.remove("open");overlay.classList.remove("open")}
document.getElementById("bagToggle").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;overlay.onclick=closeCart;
document.getElementById("productGrid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.add));const found=cart.find(x=>x.id===p.id);if(found)found.qty++;else cart.push({...p,qty:1});renderCart();showToast("Added to your bag")});
function renderCart(){
 const count=cart.reduce((s,p)=>s+p.qty,0),total=cart.reduce((s,p)=>s+p.price*p.qty,0);
 document.getElementById("bagCount").textContent=count;document.getElementById("drawerCount").textContent=`(${count})`;document.getElementById("subtotal").textContent=money(total);
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(p=>`<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><p>${money(p.price)} · Qty ${p.qty}</p><button class="remove-item" data-remove="${p.id}">Remove</button></div><strong>${money(p.price*p.qty)}</strong></div>`).join(""):`<div class="cart-empty">Your bag is waiting.<br><span>Good things are just below.</span></div>`;
}
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;cart=cart.filter(p=>p.id!==Number(b.dataset.remove));renderCart()});
let toastTimer;function showToast(t){const el=document.getElementById("toast");el.textContent=t;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),1800)}
document.getElementById("checkoutBtn").onclick=()=>showToast("Demo only — checkout is not connected.");
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletterMessage").textContent="Thanks — you're on the list (demo).";document.getElementById("emailInput").value=""});
document.getElementById("menuToggle").onclick=()=>document.getElementById("nav").classList.toggle("open");
document.getElementById("searchToggle").onclick=()=>{document.getElementById("searchInput").focus();document.getElementById("shop").scrollIntoView({behavior:"smooth"})};
renderProducts();renderCart();
