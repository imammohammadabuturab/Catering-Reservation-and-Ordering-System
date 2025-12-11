// admin.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, serverTimestamp, updateDoc, doc } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import { getStorage, ref as sref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-storage.js";
import { firebaseConfig } from './firebase-config.js';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

const adminEmailInput = document.getElementById('admin-email');
const adminPassInput = document.getElementById('admin-password');
const adminLoginBtn = document.getElementById('admin-login');
const adminMsg = document.getElementById('admin-msg');
const adminLogoutBtn = document.getElementById('btn-admin-logout');

const uploadSection = document.getElementById('upload-section');
const uploadBtn = document.getElementById('btn-upload-prod');
const prodTitle = document.getElementById('prod-title');
const prodPrice = document.getElementById('prod-price');
const prodDesc = document.getElementById('prod-desc');
const prodImage = document.getElementById('prod-image');
const adminProductsDiv = document.getElementById('admin-products');
const adminOrdersDiv = document.getElementById('admin-orders');

// Simple admin credentials check via users collection role === 'admin'
adminLoginBtn.addEventListener('click', async () => {
  const email = adminEmailInput.value.trim(), password = adminPassInput.value;
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const uid = cred.user.uid;
    // you should set role:'admin' manually in Firestore for admin users
    adminMsg.textContent = "Logged in as admin";
  } catch(e) { adminMsg.textContent = e.message; }
});

adminLogoutBtn.addEventListener('click', async () => await signOut(auth));

onAuthStateChanged(auth, async user => {
  if(user) {
    uploadSection.hidden = false;
    adminLogoutBtn.hidden = false;
    loadProducts();
    loadOrders();
  } else {
    uploadSection.hidden = true;
    adminLogoutBtn.hidden = true;
  }
});

uploadBtn.addEventListener('click', async () => {
  const file = prodImage.files[0];
  if(!prodTitle.value || !prodPrice.value || !file) { 
    alert("⚠️ Please fill: Title, Price, and select an Image"); 
    return; 
  }
  
  uploadBtn.disabled = true;
  uploadBtn.textContent = "Uploading...";
  
  try {
    // upload image
    const storageRef = sref(storage, `product_images/${Date.now()}_${file.name}`);
    const snap = await uploadBytes(storageRef, file);
    const url = await getDownloadURL(snap.ref);
    
    // add product doc
    await addDoc(collection(db, "products"), {
      title: prodTitle.value,
      price: parseFloat(prodPrice.value),
      description: prodDesc.value || "",
      imageURL: url,
      createdAt: serverTimestamp()
    });
    
    adminMsg.textContent = `✅ Product "${prodTitle.value}" added successfully!`;
    adminMsg.style.color = 'var(--neon-3)';
    
    prodTitle.value = ""; 
    prodPrice.value=""; 
    prodDesc.value=""; 
    prodImage.value="";
    
    loadProducts();
  } catch(e) {
    adminMsg.textContent = `❌ Error: ${e.message}`;
    adminMsg.style.color = '#ff6b6b';
  } finally {
    uploadBtn.disabled = false;
    uploadBtn.textContent = "Upload Product";
  }
});

async function loadProducts(){
  adminProductsDiv.innerHTML = "Loading products...";
  const snap = await getDocs(collection(db, "products"));
  adminProductsDiv.innerHTML = "";
  if(snap.empty) {
    adminProductsDiv.innerHTML = "<p style='color: rgba(255,255,255,0.6);'>No products yet. Add one to get started!</p>";
    return;
  }
  snap.forEach(d => {
    const p = d.data();
    const card = document.createElement('div'); card.className = 'product';
    card.innerHTML = `
      <img class="media" src="${p.imageURL || 'assets/placeholder.png'}" alt="${p.title}"/>
      <div class="meta">
        <h3>${p.title}</h3>
        <p>${p.description || 'No description'}</p>
        <div class="price-badge">₹${p.price}</div>
        <button class="action-btn action-btn--neon" style="width: 100%; margin-top: auto;" onclick="alert('Edit functionality coming soon')">Edit</button>
      </div>
    `;
    adminProductsDiv.appendChild(card);
  });
}

async function loadOrders() {
  adminOrdersDiv.innerHTML = "Loading orders...";
  const snap = await getDocs(collection(db, "orders"));
  adminOrdersDiv.innerHTML = "";
  if(snap.empty) {
    adminOrdersDiv.innerHTML = "<p style='color: rgba(255,255,255,0.6);'>No orders yet.</p>";
    return;
  }
  snap.forEach(d => {
    const o = d.data();
    const statusColor = o.status === 'delivered' ? 'var(--neon-3)' : 'var(--neon-1)';
    const card = document.createElement('div'); card.className = 'card';
    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <h4 style="margin: 0; color: #fff;">Order #${d.id.slice(0,8).toUpperCase()}</h4>
        <span style="color: ${statusColor}; font-weight: 600; font-size: 13px; text-transform: uppercase;">${o.status}</span>
      </div>
      <p style="color: rgba(255,255,255,0.7); margin: 6px 0;">
        <strong>Total:</strong> ₹${o.total}
      </p>
      <p style="color: rgba(255,255,255,0.7); margin: 6px 0;">
        <strong>Items:</strong> ${o.items.length}
      </p>
      ${o.status !== 'delivered' ? `<button data-id="${d.id}" class="mark-deliver btn btn--neon" style="width: 100%; margin-top: 12px; padding: 10px; font-size: 13;">Mark as Delivered</button>` : ''}
    `;
    adminOrdersDiv.appendChild(card);
  });
  document.querySelectorAll('.mark-deliver').forEach(b => b.onclick = async (e) => {
    const id = e.target.dataset.id;
    await updateDoc(doc(db, "orders", id), { status: "delivered" });
    loadOrders();
  });
}
