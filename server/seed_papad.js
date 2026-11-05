import mongoose from "mongoose";
import dotenv from "dotenv";
import productModel from "./model/product.model.js";

dotenv.config();

const papadProducts = [
  {
    name: "Special Bikaneri Moong Papad (400g)",
    description: "Classic Bikaneri recipe made from 100% pure moong dal, freshly ground Kali Mirch (black pepper), and hing. Sun-dried naturally for royal crunch.",
    price: 145,
    category: "Moong Papad",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    stock: 50,
  },
  {
    name: "Royal Spicy Punjabi Urad Papad (400g)",
    description: "Robust, aromatic urad dal rolled with fiery whole spices and fragrant hing. Perfect for roasting directly over charcoal or open flame.",
    price: 160,
    category: "Urad Special",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
    stock: 45,
  },
  {
    name: "Traditional Chana Masala Papad (400g)",
    description: "Stone-ground chickpea flour blended with ajwain and toasted cumin seeds for a satisfying, spicy crunch with every Indian meal.",
    price: 150,
    category: "Chana Masala",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
    stock: 60,
  },
  {
    name: "Khatta Meetha Heritage Papad (400g)",
    description: "Delightful balance of sweet and tangy traditional Indian spices with dry mango and roasted spices. Loved by all age groups.",
    price: 175,
    category: "Khatta Meetha",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80",
    stock: 35,
  },
  {
    name: "Bikaneri Crunchy Kali Mirch Papad (500g)",
    description: "Our signature heirloom recipe featuring extra coarse Malabar black pepper, organic cold-pressed oil, and crisp traditional thin rolling.",
    price: 195,
    category: "Bikaneri Crunchy",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    stock: 40,
  },
  {
    name: "Royal Rajasthan Festive Combo Pack (1kg)",
    description: "Curated gift & family pack containing 250g Moong, 250g Urad, 250g Chana Masala, and 250g Kali Mirch Papads in air-tight moisture seal.",
    price: 360,
    category: "Traditional Combos",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    stock: 30,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.dbUrl);
    console.log("Connected to MongoDB for papad seeding");

    for (const item of papadProducts) {
      const exists = await productModel.findOne({ name: item.name });
      if (!exists) {
        await productModel.create(item);
        console.log(`Created product: ${item.name}`);
      } else {
        console.log(`Already exists: ${item.name}`);
      }
    }

    console.log("Papad seeding finished successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
}

seed();
