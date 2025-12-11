# 🚀 QUICK START GUIDE

## Get Catering App Running in 2 Minutes

### Step 1: Start Server (Choose One)
```bash
# Python 3
python -m http.server 5500

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (if installed)
npx http-server
```

### Step 2: Open in Browser
```
http://localhost:5500/public/index.html
```

### Step 3: Add Products (in Browser Console F12)
```javascript
fetch('./seed-data.js').then(r=>r.text()).then(text=>eval(text));
setTimeout(()=>window.seedDatabase?.(),500);
```

✅ **Done!** 12 catering products added!

---

## 🧪 Test the App

### As Customer
1. **Register** - Create new account
2. **Browse** - Click "Browse Menu"
3. **Shop** - Add items to cart
4. **Order** - Place order from cart
5. **Track** - View in "My Profile"

### As Admin
1. Go to `/public/admin.html`
2. Login with admin email (set role="admin" in Firebase first)
3. Add products with images
4. View and manage orders
5. Mark orders delivered

---

## 🔑 Make User an Admin

1. **Firebase Console** → Firestore
2. Find user in `users` collection
3. **Add field:** `role` = `"admin"`
4. **Refresh** and login to admin panel

---

## 📦 What's Included

✅ Complete customer app  
✅ Admin dashboard  
✅ 12 sample products  
✅ Modern UI design  
✅ Dark/light theme  
✅ Mobile responsive  
✅ Firebase integration  

---

## 🛠️ Tech Stack

- **Frontend:** HTML5 + CSS3 + JavaScript
- **Backend:** Firebase (Auth, Database, Storage)
- **Design:** Glass-morphism, modern neon theme
- **Database:** Cloud Firestore

---

## 📚 Documentation

📖 **README.md** - Full documentation  
✅ **PROJECT_VERIFICATION.md** - Feature checklist  
💡 **QUICK_START.md** - This file

---

## 🐛 Issues?

| Problem | Solution |
|---------|----------|
| Products not showing | Run seedDatabase() in console |
| Can't login | Check Firebase config |
| Images not loading | Use placeholder image URLs |
| Admin panel locked | Add role="admin" in Firestore |

---

**Ready to go!** 🎉
