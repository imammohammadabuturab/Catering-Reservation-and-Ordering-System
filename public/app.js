// app.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { getFirestore, collection, addDoc, doc, getDocs, setDoc, query, where, getDoc, updateDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import { getStorage, ref as sref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-storage.js";
import { firebaseConfig } from './firebase-config.js';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Simple logging function: logs to Firestore 'logs' collection and console
async function logAction(userId, action, details="") {
  console.log("LOG", userId, action, details);
  try {
    await addDoc(collection(db, "logs"), {
      userId: userId || "anon",
      action,
      details,
      ts: serverTimestamp()
    });
  } catch(e) {
    console.error("Log failed", e);
  }
}

// UI elements
const authSection = document.getElementById('auth-section');
const productsSection = document.getElementById('products-section');
const cartSection = document.getElementById('cart-section');
const profileSection = document.getElementById('profile-section');

const emailInput = document.getElementById('email');
const passInput = document.getElementById('password');
const loginBtn = document.getElementById('btn-login');
const registerBtn = document.getElementById('btn-register');
const authMsg = document.getElementById('auth-msg');

const showLoginBtn = document.getElementById('btn-show-login');
const showProductsBtn = document.getElementById('btn-show-products');
const cartBtn = document.getElementById('btn-cart');
const logoutBtn = document.getElementById('btn-logout');
const profileBtn = document.getElementById('btn-profile');
const cartCountSpan = document.getElementById('cart-count');

const productsList = document.getElementById('products-list');
const cartList = document.getElementById('cart-list');
const totalAmountSpan = document.getElementById('total-amount');
const placeOrderBtn = document.getElementById('btn-place-order');

const profileInfo = document.getElementById('profile-info');
const myOrdersDiv = document.getElementById('my-orders');

// local cart in localStorage
function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}
function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  cartCountSpan.textContent = cart.reduce((s, c) => s + c.qty, 0);
}

saveCart(getCart());

// Auth actions
registerBtn.addEventListener('click', async () => {
  const email = emailInput.value.trim(), password = passInput.value;
  if(!email || !password) { authMsg.textContent = "Email & password required"; return; }
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, "users", cred.user.uid), { email, createdAt: serverTimestamp(), role: "user" });
    authMsg.textContent = "Registered successfully";
    await logAction(cred.user.uid, "register");
  } catch(e) { authMsg.textContent = e.message; }
});

loginBtn.addEventListener('click', async () => {
  const email = emailInput.value.trim(), password = passInput.value;
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    authMsg.textContent = "Logged in";
    await logAction(cred.user.uid, "login");
  } catch(e) { authMsg.textContent = e.message; }
});

logoutBtn.addEventListener('click', async () => {
  await signOut(auth);
  await logAction(null, "logout");
});

// UI navigation
showLoginBtn.addEventListener('click', () => {
  authSection.hidden = false;
  productsSection.hidden = true;
  cartSection.hidden = true;
  profileSection.hidden = true;
});

showProductsBtn.addEventListener('click', () => {
  showProducts();
});

cartBtn.addEventListener('click', () => {
  renderCart();
  cartSection.hidden = false;
  productsSection.hidden = true;
  authSection.hidden = true;
  profileSection.hidden = true;
});

profileBtn.addEventListener('click', async () => {
  await loadProfile();
  profileSection.hidden = false;
  productsSection.hidden = true;
  authSection.hidden = true;
  cartSection.hidden = true;
});

// On auth state change
onAuthStateChanged(auth, user => {
  if(user) {
    showProductsBtn.hidden = false;
    logoutBtn.hidden = false;
    profileBtn.hidden = false;
    showProducts();
  } else {
    showProductsBtn.hidden = true;
    logoutBtn.hidden = true;
    profileBtn.hidden = true;
    authSection.hidden = false;
    productsSection.hidden = true;
  }
});

// Products
async function showProducts(){
  authSection.hidden = true;
  productsSection.hidden = false;
  cartSection.hidden = true;
  profileSection.hidden = true;
  productsList.innerHTML = "Loading...";
  const snap = await getDocs(collection(db, "products"));
  productsList.innerHTML = "";
  snap.forEach(docSnap => {
    const p = { id: docSnap.id, ...docSnap.data() };
    const card = document.createElement('div'); card.className = "product";
    card.innerHTML = `
      <img class="media" src="${p.imageURL || 'assets/placeholder.png'}" alt="${p.title}">
      <div class="meta">
        <h3>${p.title}</h3>
        <p>${p.description || ''}</p>
        <div class="price-badge">₹${p.price}</div>
        <div class="actions">
          <button class="action-btn">Details</button>
          <button class="action-btn action-btn--neon add-to-cart" data-id="${p.id}">Add to Cart</button>
        </div>
      </div>
    `;
    productsList.appendChild(card);
  });

  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.onclick = async (e) => {
      const id = e.target.dataset.id;
      const docSnap = await getDoc(doc(db, "products", id));
      const p = { id, ...docSnap.data() };
      const cart = getCart();
      const found = cart.find(x => x.id === id);
      if(found) found.qty++;
      else cart.push({ id, title: p.title, price: p.price, qty: 1 });
      saveCart(cart);
      await logAction(auth.currentUser ? auth.currentUser.uid : null, "add_to_cart", p.title);
    };
  });
}

function renderCart() {
  const cart = getCart();
  cartList.innerHTML = "";
  if(cart.length === 0) cartList.innerHTML = "<p style='color: rgba(255,255,255,0.6); text-align: center; padding: 20px;'>Your cart is empty. Add items to get started!</p>";
  let total = 0;
  cart.forEach(item => {
    const card = document.createElement('div'); card.className = 'item';
    card.innerHTML = `
      <img src="assets/placeholder.png" alt="${item.title}">
      <div class="meta">
        <h4>${item.title}</h4>
        <p>₹${item.price} × ${item.qty}</p>
      </div>
      <div class="qty-controls">
        <button class="small-btn dec" data-id="${item.id}">−</button>
        <span style="min-width: 20px; text-align: center;">${item.qty}</span>
        <button class="small-btn inc" data-id="${item.id}">+</button>
        <button class="small-btn rem" data-id="${item.id}" style="background: rgba(255,100,100,0.1); color: #ff6b6b;">✕</button>
      </div>
    `;
    cartList.appendChild(card);
    total += item.price * item.qty;
  });
  totalAmountSpan.textContent = total;
  document.querySelectorAll('.inc').forEach(b => b.onclick = (e) => {
    const id = e.target.dataset.id; const cart = getCart(); cart.find(x=>x.id===id).qty++; saveCart(cart); renderCart();
  });
  document.querySelectorAll('.dec').forEach(b => b.onclick = (e) => {
    const id = e.target.dataset.id; const cart = getCart(); const item = cart.find(x=>x.id===id);
    item.qty = Math.max(1, item.qty - 1); saveCart(cart); renderCart();
  });
  document.querySelectorAll('.rem').forEach(b => b.onclick = (e) => {
    const id = e.target.dataset.id; let cart = getCart(); cart = cart.filter(x=>x.id!==id); saveCart(cart); renderCart();
  });
}

// Place order
placeOrderBtn.addEventListener('click', async () => {
  const user = auth.currentUser;
  if(!user) { alert("Login first"); return; }
  const cart = getCart();
  if(cart.length === 0) { alert("Cart empty"); return; }
  const order = {
    userId: user.uid,
    items: cart,
    status: "placed",
    total: cart.reduce((s,i)=>s+i.price*i.qty,0),
    createdAt: serverTimestamp()
  };
  const docRef = await addDoc(collection(db, "orders"), order);
  await logAction(user.uid, "place_order", `orderId:${docRef.id}`);
  localStorage.removeItem('cart');
  saveCart([]);
  alert("Order placed");
  renderCart();
});

// Profile + orders
async function loadProfile(){
  const user = auth.currentUser;
  if(!user) return;
  const userDoc = await getDoc(doc(db, "users", user.uid));
  profileInfo.innerHTML = `<h3 style="margin-top: 0;">Account Information</h3><p style="color: rgba(255,255,255,0.8);"><strong>Email:</strong> ${user.email}</p>`;
  // load orders
  myOrdersDiv.innerHTML = "Loading orders...";
  const q = query(collection(db, "orders"), where("userId", "==", user.uid));
  const snap = await getDocs(q);
  myOrdersDiv.innerHTML = "";
  if(snap.empty) {
    myOrdersDiv.innerHTML = "<p style='color: rgba(255,255,255,0.6);'>No orders yet. Start by browsing our menu!</p>";
    return;
  }
  snap.forEach(d => {
    const o = d.data();
    const card = document.createElement('div'); card.className = 'card';
    const statusColor = o.status === 'delivered' ? 'var(--neon-3)' : 'var(--neon-1)';
    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <h4 style="margin: 0; color: #fff;">Order #${d.id.slice(0,8).toUpperCase()}</h4>
        <span style="color: ${statusColor}; font-weight: 600; font-size: 13px; text-transform: uppercase;">${o.status}</span>
      </div>
      <p style="color: rgba(255,255,255,0.7); margin: 6px 0;">Total: <strong style="color: var(--neon-1);">₹${o.total}</strong></p>
      <p style="color: rgba(255,255,255,0.6); font-size: 13px; margin: 0;">${o.items.length} items</p>
    `;
    myOrdersDiv.appendChild(card);
  });
}
// theme toggle snippet
const themeBtn = document.getElementById('btn-theme-toggle');
const root = document.documentElement;
const saved = localStorage.getItem('ui-theme');
if (saved === 'light') root.classList.add('light');

themeBtn?.addEventListener('click', () => {
  if (root.classList.contains('light')) {
    root.classList.remove('light');
    localStorage.setItem('ui-theme', 'dark');
  } else {
    root.classList.add('light');
    localStorage.setItem('ui-theme', 'light');
  }
});
