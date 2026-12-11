const products = [
  {id:1,brand:'Apple',name:'iPhone 15',detail:'128GB · Blue',price:59900,oldPrice:69900,badge:'POPULAR',a:'#a8c8d7',b:'#4e91b0'},
  {id:2,brand:'Samsung',name:'Galaxy S24',detail:'256GB · Onyx Black',price:74999,badge:'BESTSELLER',a:'#68716e',b:'#202b2b'},
  {id:3,brand:'Google',name:'Pixel 8a',detail:'128GB · Aloe',price:39999,badge:'GREAT VALUE',a:'#c5d5a1',b:'#759052'},
  {id:4,brand:'OnePlus',name:'OnePlus 12R',detail:'256GB · Cool Blue',price:42999,a:'#a4c9d7',b:'#4a809b'},
  {id:5,brand:'Apple',name:'iPhone 15 Pro',detail:'256GB · Natural Titanium',price:129900,badge:'PREMIUM',a:'#c5c3b9',b:'#77786e'},
  {id:6,brand:'Samsung',name:'Galaxy A55',detail:'128GB · Awesome Navy',price:26999,a:'#8796b3',b:'#3c4b6b'},
  {id:7,brand:'Google',name:'Pixel 8 Pro',detail:'256GB · Obsidian',price:99999,badge:'CAMERA PICK',a:'#555d5a',b:'#252d2b'},
  {id:8,brand:'OnePlus',name:'Nord CE4',detail:'128GB · Celadon Marble',price:24999,a:'#c4d2ad',b:'#80966b'}
];

const money = value => '₹' + value.toLocaleString('en-IN');
let activeCategory = 'All';
let cart = [];
let searchTerm = '';

const grid = document.querySelector('#productGrid');
const cartDrawer = document.querySelector('#cartDrawer');
const overlay = document.querySelector('#overlay');
const toast = document.querySelector('#toast');

function renderProducts() {
  let visible = products.filter(p =>
    (activeCategory === 'All' || p.brand === activeCategory) &&
    `${p.name} ${p.brand} ${p.detail}`.toLowerCase().includes(searchTerm)
  );
  const sort = document.querySelector('#sortSelect').value;
  if (sort === 'low') visible.sort((a,b) => a.price-b.price);
  if (sort === 'high') visible.sort((a,b) => b.price-a.price);

  grid.innerHTML = visible.map(p => `
    <article class="product-card">
      <div class="product-art" style="background:${p.a}55;--phone-a:${p.a};--phone-b:${p.b}">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <div class="phone"><span class="lens"></span></div>
      </div>
      <div class="product-info">
        <span class="brand-name">${p.brand}</span>
        <h3>${p.name}</h3>
        <p class="product-meta">${p.detail}</p>
        <div class="product-bottom"><span class="product-price">${money(p.price)}</span>
          <button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button>
        </div>
      </div>
    </article>`).join('');
  document.querySelector('#noResults').hidden = visible.length !== 0;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2100);
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty += 1;
  else cart.push({id,qty:1});
  renderCart();
  showToast(`${products.find(p => p.id === id).name} added to your bag`);
}

function changeQty(id, delta) {
  const item = cart.find(item => item.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(item => item.id !== id);
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum,item) => sum + item.qty,0);
  const total = cart.reduce((sum,item) => {
    const product = products.find(p => p.id === item.id);
    return sum + product.price * item.qty;
  },0);
  document.querySelector('#cartCount').textContent = count;
  document.querySelector('#drawerCount').textContent = `(${count})`;
  document.querySelector('#cartSubtotal').textContent = money(total);
  document.querySelector('#cartItems').innerHTML = cart.length ? cart.map(item => {
    const p = products.find(product => product.id === item.id);
    return `<div class="cart-row">
      <div class="cart-thumb" style="background:${p.a}55;--phone-a:${p.a};--phone-b:${p.b}"><span></span></div>
      <div><strong>${p.name}</strong><small>${p.detail}</small>
        <div class="quantity"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div>
      </div><span class="line-price">${money(p.price * item.qty)}</span>
    </div>`;
  }).join('') : '<div class="empty-cart">Your bag is taking a little breather.<br>Find something you love.</div>';
}

function openCart() {
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden','false');
  overlay.classList.add('show');
}
function closeCart() {
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden','true');
  overlay.classList.remove('show');
}

grid.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (button) addToCart(Number(button.dataset.add));
});

document.querySelector('#cartItems').addEventListener('click', event => {
  const button = event.target.closest('[data-qty]');
  if (button) changeQty(Number(button.dataset.qty), Number(button.dataset.delta));
});

document.querySelector('#filters').addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b === button));
  renderProducts();
});

document.querySelector('#sortSelect').addEventListener('change', renderProducts);
document.querySelector('#searchToggle').addEventListener('click', () => {
  const panel = document.querySelector('#searchWrap');
  panel.hidden = !panel.hidden;
  if (!panel.hidden) document.querySelector('#searchInput').focus();
});
document.querySelector('#searchInput').addEventListener('input', event => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});
document.querySelector('#cartOpen').addEventListener('click', openCart);
document.querySelector('#cartClose').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
document.querySelector('#checkoutButton').addEventListener('click', () => {
  if (!cart.length) return showToast('Your bag is empty');
  showToast('Demo checkout: no order or payment was created.');
});
document.querySelector('#newsletterForm').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#newsletterMessage').textContent = 'Thanks for joining! This demo does not store email addresses.';
  event.target.reset();
});
document.querySelector('#mobileMenu').addEventListener('click', () => {
  document.querySelector('#navLinks').classList.toggle('open');
});
document.querySelectorAll('#navLinks a').forEach(link => link.addEventListener('click', () => {
  document.querySelector('#navLinks').classList.remove('open');
}));
document.querySelector('#year').textContent = new Date().getFullYear();

renderProducts();
renderCart();
