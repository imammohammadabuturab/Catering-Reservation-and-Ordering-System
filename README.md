# 🍽️ Catering Reservation and Ordering System

![Status](https://img.shields.io/badge/Status-Completed-success)
![Platform](https://img.shields.io/badge/Platform-Web-blue)
![Tech](https://img.shields.io/badge/Stack-HTML%20|%20CSS%20|%20JS%20|%20Firebase-orange)

> A web-based catering reservation and ordering application that enables users to browse catering items, add them to cart, and place orders online, while allowing administrators to manage products and view orders efficiently.

**Developed as part of an internship program under Unified Mentor.**

## 🔗 Live Application
👉 **[View Live Demo (Firebase Hosting)](https://catering-app-ea049.web.app/)**

---

## 📝 Table of Contents
- [Project Overview](#-project-overview)
- [Problem Statement](#-problem-statement)
- [Key Features](#-key-features)
- [System Modules](#-system-modules)
- [Tech Stack](#-tech-stack)
- [How to Run Locally](#-how-to-run-locally)
- [Optimization & Testing](#-optimization--testing)
- [Future Enhancements](#-future-enhancements)
- [Author](#-author)

---

## 🧐 Project Overview
* **Domain:** Food / E-commerce
* **Difficulty Level:** Easy
* **Technologies:** HTML, CSS, JavaScript, Firebase

This project focuses on building a secure, modular, and maintainable web application. It serves as a digital bridge for catering services, specifically aimed at solving the lack of online presence for traditional catering businesses in rural areas.

### Objectives
* To develop a secure online catering reservation portal.
* To enable users to browse products and place orders securely.
* To provide administrators with tools to upload and manage products.
* To implement full-stack features (Auth, Database, Hosting) using Firebase.

---

## ❓ Problem Statement
Catering services, especially in rural areas, face challenges in promoting and selling their offerings online. There is a need for a digital platform that allows users to securely browse catering products, place orders, and manage their profiles using web or mobile devices, while also supporting the promotion of traditional Indian catering services.

---

## ✨ Key Features
* **Secure Authentication:** User and Admin login powered by Firebase Auth.
* **Product Listing:** Dynamic display of catering items with images and pricing.
* **Cart Management:** Add/Remove items and calculate totals.
* **Order Placement:** Seamless checkout process.
* **Role-Based Access:** Distinct features for Admins vs. Users.
* **Action Logging:** Important user actions are logged for traceability.
* **Responsive Design:** Works on web and mobile devices.

---

## 📱 System Modules

### 👤 User Module
1.  **Register & Login:** Secure account creation.
2.  **Browse Products:** View available catering menu.
3.  **Cart:** Add products to the shopping cart.
4.  **Order:** Place orders and view order history.
5.  **Profile:** Manage user details.

### 🛡️ Admin Module
1.  **Dashboard Access:** Secure login for admins.
2.  **Product Management:** Upload new catering items with details.
3.  **Order Management:** View incoming customer orders.
4.  **Inventory Control:** Manage product information.

---

## 🛠 Tech Stack
* **Frontend:** HTML5, CSS3, JavaScript (ES6+)
* **Authentication:** Firebase Authentication
* **Database:** Firebase Firestore / Realtime Database
* **Hosting:** Firebase Hosting

---

## 🚀 How to Run Locally

### Prerequisites
* Git installed on your machine.
* A Code Editor (VS Code recommended).
* A Firebase Project set up in the [Firebase Console](https://console.firebase.google.com/).

### Installation Steps

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/imammohammadabuturab/Catering-Reservation-and-Ordering-System.git](https://github.com/imammohammadabuturab/Catering-Reservation-and-Ordering-System.git)
    ```

2.  **Navigate to the project folder**
    ```bash
    cd Catering-Reservation-and-Ordering-System
    ```

3.  **Configure Firebase**
    * Open the JavaScript files where Firebase is initialized.
    * Replace the `firebaseConfig` object with your own credentials from the Firebase Console:
    ```javascript
    const firebaseConfig = {
      apiKey: "YOUR_API_KEY",
      authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
      projectId: "YOUR_PROJECT_ID",
      // ...other config keys
    };
    ```

4.  **Run the Project**
    * Open `index.html` in your browser.
    * *Tip:* Use "Live Server" extension in VS Code for better performance.

---

## ⚙️ Optimization & Testing
The system is designed with a **modular code structure** ensuring separation of UI and logic. Reusable JavaScript functions are used to ensure maintainability and portability across operating systems.

**Testing Scenarios Covered:**
* ✅ User registration and login validation.
* ✅ Product loading and cart functionality.
* ✅ Order placement and retrieval.
* ✅ Admin product upload and order viewing.

---

## 🔮 Future Enhancements
* [ ] **Payment Gateway:** Integration for online payments.
* [ ] **Order Tracking:** Real-time status updates (Confirmed, Delivered).
* [ ] **Admin Analytics:** Dashboard for sales trends.
* [ ] **UI Overhaul:** Integration of modern frameworks like Bootstrap or Tailwind.

---
## Screenshorts
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/46fd793b-56c9-4b1f-80ff-1b406fb8b0ae" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/8e20a537-a8f5-4194-838f-2d6e34b1e1bf" />


---


## 👨‍💻 Author

**Imam Mohammad Abuturab**
* *Web Development Intern @ Unified Mentor*
* [GitHub Profile](https://github.com/imammohammadabuturab)
