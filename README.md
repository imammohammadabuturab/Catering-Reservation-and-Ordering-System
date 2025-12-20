# 🍽️ Catering Reservation and Ordering System

![Status](https://img.shields.io/badge/Status-Completed-success)
![Platform](https://img.shields.io/badge/Platform-Web-blue)
![Tech](https://img.shields.io/badge/Stack-HTML%20|%20CSS%20|%20JS%20|%20Firebase-orange)

A web-based catering reservation and ordering platform that allows users to browse catering items, place orders, and manage their profiles, while enabling administrators to manage products and orders efficiently.

**Developed as part of an internship under Unified Mentor.**

## 🔗 Live Demo
👉 **[View Live Project (Firebase Hosting)](https://catering-app-ea049.web.app/)**

---

## 📝 Table of Contents
- [Project Overview](#-project-overview)
- [Problem Statement](#-problem-statement)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [How to Run Locally](#-how-to-run-locally)
- [Future Enhancements](#-future-enhancements)
- [Author](#-author)

---

## 🧐 Project Overview
* **Domain:** Food / E-commerce
* **Difficulty Level:** Easy
* **Context:** Internship Project (Unified Mentor)

This project focuses on building a real-world, modular, and maintainable web application using Firebase. It serves as a bridge between catering businesses and customers, particularly in areas where digital adoption for traditional services is low.

### Objectives
* To develop a secure and user-friendly catering ordering platform.
* To enable online product browsing and ordering.
* To provide admin control over product and order management.
* To implement authentication and database services using Firebase.

---

## ❓ Problem Statement
Catering businesses, especially in rural areas, face challenges in promoting and selling their services online. There is a need for a digital platform that allows users to securely browse catering products, place orders, and manage reservations using web or mobile devices, while also promoting traditional Indian catering services.

---

## ✨ Key Features

### 👤 User Module
* **Secure Registration & Login:** Powered by Firebase Authentication.
* **Browse Products:** View catering items with price details.
* **Cart System:** Add products to cart and manage selections.
* **Order Placement:** Place orders and view order history.
* **Profile Management:** Update user details.

### 🛡️ Admin Module
* **Product Management:** Upload and manage catering product details (images, prices, descriptions).
* **Order Management:** View customer orders in real-time.
* **Authentication:** Secure login for administrators.

---

## 🛠 Tech Stack
* **Frontend:** HTML, CSS, JavaScript
* **Authentication:** Firebase Authentication
* **Database:** Firebase Firestore / Realtime Database
* **Hosting:** Firebase Hosting

---

## 🏗 System Architecture
The application follows a modular structure to ensure safety, maintainability, and portability.
1.  **Frontend:** Handles UI and user interaction.
2.  **Firebase Auth:** Handles Identity management.
3.  **Firestore:** Stores product data, user profiles, and order history.
4.  **Hosting:** Serves the application globally.

---

## 🚀 How to Run Locally

### Prerequisites
* Git installed on your machine.
* A Firebase project created in the [Firebase Console](https://console.firebase.google.com/).

### Installation Steps

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/your-username/catering-system.git](https://github.com/your-username/catering-system.git)
    cd catering-system
    ```

2.  **Configure Firebase**
    * Create a file named `firebase-config.js` (or locate the existing configuration file).
    * Paste your specific Firebase SDK credentials:
    ```javascript
    const firebaseConfig = {
      apiKey: "YOUR_API_KEY",
      authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
      projectId: "YOUR_PROJECT_ID",
      storageBucket: "YOUR_PROJECT_ID.appspot.com",
      messagingSenderId: "YOUR_SENDER_ID",
      appId: "YOUR_APP_ID"
    };
    ```

3.  **Run the Project**
    * Simply open `index.html` in your web browser.
    * **OR** (Recommended) serve it using a local server (like Live Server in VS Code) to avoid CORS issues.

---

## 🧪 Testing & Evaluation
* **Code Quality:** Modular, readable, and maintainable code structure.
* **Database Integration:** Successfully handles real-time data for orders.
* **Logging:** User actions are logged for traceability.
* **Deployment:** Live and functional on Firebase Hosting.

---

## 🔮 Future Enhancements
* [ ] **Payment Gateway Integration:** Allow real-time payments.
* [ ] **Order Status Tracking:** Visual tracking (Confirmed -> Preparing -> Delivered).
* [ ] **Admin Dashboard:** Analytics and sales charts.
* [ ] **UI Upgrade:** Implementation of a framework like Bootstrap or Tailwind CSS.

---

## 👨‍💻 Author

**Imam Mohammad Abuturab**
* *Intern – Web Development @ Unified Mentor*
