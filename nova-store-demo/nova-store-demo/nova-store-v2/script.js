const products = [...document.querySelectorAll('.product-card')];
const cart = [];
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const bagCount = document.getElementById('bagCount');

function addToCart(card) {
  const id = card.dataset.id;
  const found = cart.find(item => item.id === id);
  if (found) found.qty += 1;
  else cart.push({id, name:card.dataset.name, price:Number(card.dataset.price), image:card.dataset.image, qty:1});
  renderCart();
  openCart();
}
function renderCart() {
  const count = cart.reduce((sum,item)=>sum+item.qty,0);
  const subtotal = cart.reduce((sum,item)=>sum+item.price*item.qty,0);
  bagCount.textContent = count;
  document.getElementById('cartItemsCount').textContent = `(${count})`;
  document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
  if (!cart.length) { cartItems.innerHTML = '<p class="empty-cart">Your bag is waiting for something good.</p>'; return; }
  cartItems.innerHTML = cart.map(item => `<div class="cart-item"><img src="${item.image}" alt=""><div><h4>${item.name}</h4><p>$${item.price} · Qty ${item.qty}</p></div><button class="remove-item" data-remove="${item.id}">Remove</button></div>`).join('');
}
function openCart(){cartDrawer.classList.add('open');cartOverlay.classList.add('open')}
function closeCart(){cartDrawer.classList.remove('open');cartOverlay.classList.remove('open')}
products.forEach(card => card.querySelector('.quick-add').addEventListener('click',()=>addToCart(card)));
document.getElementById('cartOpen').addEventListener('click',openCart);
document.getElementById('cartClose').addEventListener('click',closeCart);
cartOverlay.addEventListener('click',closeCart);
cartItems.addEventListener('click',e=>{const id=e.target.dataset.remove;if(!id)return;const index=cart.findIndex(item=>item.id===id);if(index>-1)cart.splice(index,1);renderCart()});
document.getElementById('filters').addEventListener('click',e=>{const btn=e.target.closest('[data-filter]');if(!btn)return;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===btn));const filter=btn.dataset.filter;products.forEach(card=>card.hidden=filter!=='all'&&card.dataset.category!==filter)});
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
document.querySelectorAll('.nav a').forEach(link=>link.addEventListener('click',()=>document.getElementById('nav').classList.remove('open')));
document.getElementById('newsletterForm').addEventListener('submit',e=>{e.preventDefault();document.getElementById('newsletterMessage').textContent='Thanks for your interest — this demo form is not connected to a mailing list.';e.target.reset()});
document.getElementById('checkoutBtn').addEventListener('click',()=>alert('This is a portfolio demo. Checkout and payments are not connected.'));
document.querySelector('.search-toggle').addEventListener('click',()=>{const term=prompt('Search products');if(!term)return;products.forEach(card=>card.hidden=!card.dataset.name.toLowerCase().includes(term.toLowerCase()))});
renderCart();