// Cambio de pestañas en "La Plaga"
function openTab(evt, tabId) {
  const contents = document.querySelectorAll('.tab-content');
  contents.forEach(c => c.classList.remove('active'));

  const buttons = document.querySelectorAll('.tab-btn');
  buttons.forEach(b => b.classList.remove('active'));

  document.getElementById(tabId).classList.add('active');
  evt.currentTarget.classList.add('active');
}

// Lógica del Carrito
let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  updateCartUI();
}

function updateCartUI() {
  document.getElementById('cartCount').innerText = cart.length;
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-msg">Tu carrito está vacío. ¡Agrega un zombie antes de que se escape!</p>';
    cartTotal.innerText = '$0';
    return;
  }

  let total = 0;
  cartItems.innerHTML = cart.map((item, index) => {
    total += item.price;
    return `
      <div class="cart-item-row">
        <span>${item.name}</span>
        <span>$${item.price} <button onclick="removeFromCart(${index})" style="margin-left:8px;cursor:pointer;">❌</button></span>
      </div>
    `;
  }).join('');

  cartTotal.innerText = `$${total}`;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

// Modal del carrito
const modal = document.getElementById('cartModal');
document.getElementById('openCartBtn').onclick = () => modal.style.display = 'flex';
document.getElementById('closeCartBtn').onclick = () => modal.style.display = 'none';
window.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };

// Cerrar pedido por WhatsApp
function checkoutWhatsApp() {
  if (cart.length === 0) return alert('Agrega al menos un artículo primero.');

  let message = 'Hola! Quiero hacer el siguiente pedido de La Horda Zombie:%0A';
  let total = 0;
  cart.forEach(item => {
    message += `- ${item.name} ($${item.price} MXN)%0A`;
    total += item.price;
  });
  message += `%0ATotal: $${total} MXN`;

  // Cambia el número por tu WhatsApp oficial si quieres usar otro
  window.open(`https://wa.me/525667462837?text=${message}`, '_blank');
}