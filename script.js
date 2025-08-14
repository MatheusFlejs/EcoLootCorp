// Utilidades
const currencyBRL = (n) =>
    (n || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  
  // Header: ano atual
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });
  
  // Mobile nav toggle
  document.addEventListener('click', (e) => {
    const toggle = e.target.closest('.nav-toggle');
    if (toggle) {
      const nav = document.querySelector('.main-nav');
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('open');
    }
    // Fecha nav ao clicar em link no mobile
    if (e.target.matches('.main-nav a')) {
      const nav = document.querySelector('.main-nav');
      nav && nav.classList.remove('open');
      const toggler = document.querySelector('.nav-toggle');
      toggler && toggler.setAttribute('aria-expanded', 'false');
    }
  });
  
  // Carrinho em localStorage
  const CART_KEY = 'ecoloot-cart';
  
  const getCart = () => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  };
  
  const saveCart = (items) => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateCartCount();
  };
  
  const updateCartCount = () => {
    const countEl = document.getElementById('cart-count');
    if (!countEl) return;
    const cart = getCart();
    const totalQty = cart.reduce((sum, it) => sum + (it.qty || 0), 0);
    countEl.textContent = totalQty;
  };
  
  const addToCart = (item) => {
    const cart = getCart();
    const idx = cart.findIndex((it) => it.id === item.id);
    if (idx >= 0) {
      cart[idx].qty += item.qty || 1;
    } else {
      cart.push({ ...item, qty: item.qty || 1 });
    }
    saveCart(cart);
  };
  
  // Delegação para botões "Adicionar ao carrinho"
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.add-to-cart');
    if (!btn) return;
    const id = btn.dataset.id;
    const name = btn.dataset.name;
    const price = parseFloat(btn.dataset.price || '0');
    const type = btn.dataset.type || 'plano';
    addToCart({ id, name, price, type, qty: 1 });
    btn.textContent = 'Adicionado!';
    setTimeout(() => (btn.textContent = 'Adicionar ao carrinho'), 1200);
  });
  
  // Render do carrinho (carrinho.html)
  const renderCart = () => {
    const list = document.getElementById('cart-items');
    if (!list) return;
    const cart = getCart();
  
    list.innerHTML = '';
  
    if (cart.length === 0) {
      list.innerHTML = `<p>Seu carrinho está vazio. <a href="planos.html">Escolha um plano</a>.</p>`;
      const subtotalEl = document.getElementById('cart-subtotal');
      const totalEl = document.getElementById('cart-total');
      if (subtotalEl) subtotalEl.textContent = currencyBRL(0);
      if (totalEl) totalEl.textContent = currencyBRL(0);
      return;
    }
  
    let subtotal = 0;
  
    cart.forEach((it, index) => {
      const lineTotal = it.price * it.qty;
      subtotal += lineTotal;
  
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <h4>${it.name}</h4>
        <div>${currencyBRL(it.price)}</div>
        <div class="qty-control" data-index="${index}">
          <button class="qty-dec" aria-label="Diminuir quantidade">-</button>
          <span class="qty">${it.qty}</span>
          <button class="qty-inc" aria-label="Aumentar quantidade">+</button>
        </div>
        <div>
          <strong>${currencyBRL(lineTotal)}</strong>
          <div><button class="btn ghost remove-item" data-index="${index}">Remover</button></div>
        </div>
      `;
      list.appendChild(row);
    });
  
    const subtotalEl = document.getElementById('cart-subtotal');
    const totalEl = document.getElementById('cart-total');
    if (subtotalEl) subtotalEl.textContent = currencyBRL(subtotal);
    if (totalEl) totalEl.textContent = currencyBRL(subtotal); // frete 0 demo
  };
  
  // Eventos de quantidade e remoção no carrinho
  document.addEventListener('click', (e) => {
    if (e.target.matches('.qty-inc, .qty-dec')) {
      const parent = e.target.closest('.qty-control');
      const index = parseInt(parent.dataset.index, 10);
      const cart = getCart();
      if (!cart[index]) return;
      if (e.target.matches('.qty-inc')) {
        cart[index].qty += 1;
      } else {
        cart[index].qty = Math.max(1, cart[index].qty - 1);
      }
      saveCart(cart);
      renderCart();
    }
  
    const removeBtn = e.target.closest('.remove-item');
    if (removeBtn) {
      const index = parseInt(removeBtn.dataset.index, 10);
      const cart = getCart();
      cart.splice(index, 1);
      saveCart(cart);
      renderCart();
    }
  });
  
  // Checkout demo
  document.addEventListener('DOMContentLoaded', () => {
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        alert('Checkout de demonstração. Integração de pagamento não implementada.');
      });
    }
  });
  
  // Atualiza contagem no carregamento
  document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderCart();
  });
  
  // Validação simples de formulários
  const setError = (input, message) => {
    const group = input.closest('.form-group');
    const error = group ? group.querySelector('.error') : null;
    if (error) error.textContent = message || '';
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  };
  
  // Login
  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (form.id !== 'login-form') return;
  
    e.preventDefault();
  
    const email = form.querySelector('#login-email');
    const password = form.querySelector('#login-password');
  
    let ok = true;
    if (!email.value || !email.checkValidity()) {
      setError(email, 'Informe um e-mail válido.');
      ok = false;
    } else {
      setError(email, '');
    }
    if (!password.value || password.value.length < 6) {
      setError(password, 'A senha deve ter ao menos 6 caracteres.');
      ok = false;
    } else {
      setError(password, '');
    }
  
    if (ok) {
      alert('Login de demonstração realizado!');
      window.location.href = 'index.html';
    }
  });
  
  // Cadastro
  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (form.id !== 'signup-form') return;
  
    e.preventDefault();
  
    const name = form.querySelector('#signup-name');
    const email = form.querySelector('#signup-email');
    const pass = form.querySelector('#signup-password');
    const confirm = form.querySelector('#signup-confirm');
    const terms = form.querySelector('#signup-terms');
  
    let ok = true;
    if (!name.value || name.value.trim().length < 3) {
      setError(name, 'Digite seu nome completo.');
      ok = false;
    } else setError(name, '');
  
    if (!email.value || !email.checkValidity()) {
      setError(email, 'Informe um e-mail válido.');
      ok = false;
    } else setError(email, '');
  
    if (!pass.value || pass.value.length < 6) {
      setError(pass, 'A senha deve ter ao menos 6 caracteres.');
      ok = false;
    } else setError(pass, '');
  
    if (confirm.value !== pass.value) {
      setError(confirm, 'As senhas não conferem.');
      ok = false;
    } else setError(confirm, '');
  
    if (!terms.checked) {
      alert('Você precisa aceitar os termos para continuar.');
      ok = false;
    }
  
    if (ok) {
      alert('Conta criada (demonstração)!');
      window.location.href = 'login.html';
    }
  });