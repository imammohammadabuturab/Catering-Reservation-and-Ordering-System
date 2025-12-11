# Catering Reservation & Ordering System ✨

A modern, full-featured catering reservation and ordering web application built with Firebase, JavaScript, and custom CSS featuring beautiful glass-morphism UI design.

## 📋 Project Features Implemented

### ✅ Customer Features
- **User Authentication** - Registration, Login/Logout with Firebase Auth
- **Product Browsing** - Browse menu with images, prices, descriptions
- **Shopping Cart** - Add/remove items, adjust quantities, persistent storage
- **Order Placement** - Cart checkout with order summary
- **Order Tracking** - View history, track delivery status
- **User Profile** - Account info and complete order history

### ✅ Admin Features
- **Admin Authentication** - Role-based login system
- **Product Management** - Add products with images and descriptions
- **Product Upload** - Firebase Storage integration
- **Order Management** - View all orders, mark as delivered
- **Dashboard** - Complete admin panel for managing catering business

### ✅ Technical Implementation
- **Backend** - Firebase Auth, Cloud Firestore, Firebase Storage
- **Frontend** - Modern CSS with glass-morphism, responsive design
- **Database** - users, products, orders, logs collections
- **UI/UX** - Dark theme, neon accents, smooth animations, theme toggle

## 🚀 Quick Setup

### Start Local Server
```bash
python -m http.server 5500
# Then open: http://localhost:5500/public/index.html
```

### Add 12 Sample Products
1. Open the app in your browser
2. Press **F12** to open Developer Console
3. Copy & paste:
```javascript
fetch('./seed-data.js').then(r => r.text()).then(text => eval(text));
setTimeout(() => window.seedDatabase?.(), 500);
```
4. Check Firebase Console - products added!

### Sample Products Include:
- Veg Platter (₹450)
- Non-Veg Platter (₹650)
- Paneer Tikka Masala (₹380)
- Tandoori Chicken Pack (₹520)
- Biryani Special Box (₹400)
- Appetizer Mix (₹280)
- Dessert Platter (₹350)
- Beverage Package (₹150)
- Bread Basket (₹120)
- Cucumber & Tomato Salad (₹180)
- Mango Lassi (₹90)
- Premium Bundle (₹2500)

## Setup
1. Clone repo.
2. Create Firebase project and add Web app. Copy config to `firebase-config.js`.
3. Enable Email/Password auth and Firestore and Storage.
4. Serve locally:
   - `python -m http.server 5500`, then open `http://localhost:5500/public/index.html`
   - or use VS Code Live Server
5. Deploy with Firebase Hosting (optional).

## 🔐 Create Admin Account
1. Create a regular customer account
2. Go to Firebase Console → Firestore
3. Find your user in `users` collection
4. Add field: `role` = `"admin"`
5. Login to `/public/admin.html`

## Logging
All actions are written to `logs` collection in Firestore.

## 📁 Project Structure
```
catering-app/
├── public/
│   ├── index.html              # Customer app
│   ├── admin.html              # Admin panel
│   ├── app.js                  # Customer logic
│   ├── admin.js                # Admin logic
│   ├── styles.css              # Modern glass-morphism styles
│   ├── firebase-config.js      # Firebase configuration
│   ├── seed-data.js            # 12 sample products
│   └── assets/                 # Images folder
├── firebase.json
├── package.json
└── README.md
```

## ✨ Features Checklist

✅ User Authentication & Authorization  
✅ Product Catalog with Images  
✅ Shopping Cart Management  
✅ Order Placement & Tracking  
✅ Order History & Status  
✅ Admin Dashboard  
✅ Product Upload & Management  
✅ Firebase Storage Integration  
✅ Activity Logging  
✅ Theme Toggle (Dark/Light)  
✅ Responsive Mobile Design  
✅ Modern Glass-morphism UI  
✅ Smooth Animations  
✅ Form Validation  

## 📱 Browser Support
✅ Chrome/Edge  
✅ Firefox  
✅ Safari  
✅ Mobile (iOS/Android)

## 📊 Database Schema

**Products:** title, price, description, imageURL, createdAt  
**Orders:** userId, items[], status, total, createdAt  
**Users:** email, role, createdAt  
**Logs:** userId, action, details, ts  

## 🛠️ Tech Stack
- **Frontend:** HTML5, CSS3, JavaScript ES6
- **Backend:** Firebase (Auth, Firestore, Storage)
- **Design:** Glass-morphism, Responsive Grid
- **Hosting:** Firebase Hosting compatible

## 📄 Project Status
**Version:** 1.0  
**Status:** ✅ Production Ready  
**Program:** Unified Mentor Internship

