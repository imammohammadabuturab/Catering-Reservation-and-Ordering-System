// seed-data.js - Sample data for Catering App
// Import this in browser console or Firebase admin SDK to populate initial products

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import { firebaseConfig } from './firebase-config.js';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const sampleProducts = [
  {
    title: "Veg Platter",
    price: 450,
    description: "Delicious assorted vegetable platter with seasonal vegetables, perfect for parties and celebrations"
  },
  {
    title: "Non-Veg Platter",
    price: 650,
    description: "Grilled chicken, mutton skewers, and fresh meat preparations served on a beautiful platter"
  },
  {
    title: "Paneer Tikka Masala",
    price: 380,
    description: "Soft cottage cheese cooked in aromatic spices and creamy tomato sauce"
  },
  {
    title: "Tandoori Chicken Pack",
    price: 520,
    description: "Tender tandoori chicken pieces marinated in yogurt and spices, served with mint chutney"
  },
  {
    title: "Biryani Special Box",
    price: 400,
    description: "Fragrant basmati rice biryani cooked with spiced meat and fresh herbs (serves 2)"
  },
  {
    title: "Appetizer Mix",
    price: 280,
    description: "Assorted samosas, spring rolls, and pakoras - perfect starters for any event"
  },
  {
    title: "Dessert Platter",
    price: 350,
    description: "Mix of gulab jamun, kheer, jalebi, and traditional Indian sweets"
  },
  {
    title: "Beverage Package",
    price: 150,
    description: "Assorted fruit juices, lemonade, and cold drinks per person"
  },
  {
    title: "Bread Basket",
    price: 120,
    description: "Freshly baked naan, roti, and paratha with butter and garlic options"
  },
  {
    title: "Cucumber & Tomato Salad",
    price: 180,
    description: "Fresh vegetables with house special dressing, ideal complement to any meal"
  },
  {
    title: "Mango Lassi",
    price: 90,
    description: "Creamy yogurt-based mango drink served chilled - per glass"
  },
  {
    title: "Premium Catering Bundle",
    price: 2500,
    description: "Complete meal package: starters, main course, desserts & beverages (serves 10)"
  }
];

async function seedDatabase() {
  console.log("🌱 Starting database seeding...");
  
  try {
    for (const product of sampleProducts) {
      const docRef = await addDoc(collection(db, "products"), {
        ...product,
        imageURL: `https://via.placeholder.com/300x200?text=${encodeURIComponent(product.title)}`,
        createdAt: serverTimestamp()
      });
      console.log(`✅ Added: ${product.title} (ID: ${docRef.id})`);
    }
    
    console.log("🎉 Database seeding completed successfully!");
    alert("✅ Sample products added successfully! Refresh the page to see them.");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    alert("Error: " + error.message);
  }
}

// Export for use
window.seedDatabase = seedDatabase;
console.log("🚀 Seed data loaded. Run seedDatabase() in console to add sample products.");
