const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

const seedProducts = [
  {
    name: "Aurora Ceramic Lamp",
    description: "Hand-glazed ceramic lamp with a warm linen shade.",
    price: 89.0,
    category: "Home Decor",
    image: {
      url: "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=900&q=80",
      publicId: "seed/aurora-lamp",
    },
    stock: 18,
    rating: 4.6,
  },
  {
    name: "Atlas Travel Backpack",
    description:
      "Weatherproof backpack with padded laptop sleeve and organizer.",
    price: 119.0,
    category: "Bags",
    image: {
      url: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
      publicId: "seed/atlas-backpack",
    },
    stock: 26,
    rating: 4.8,
  },
  {
    name: "Nimbus Running Sneakers",
    description: "Lightweight sneakers with responsive cushioning.",
    price: 139.0,
    category: "Footwear",
    image: {
      url: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=900&q=80",
      publicId: "seed/nimbus-sneakers",
    },
    stock: 22,
    rating: 4.6,
  },
  {
    name: "Vega Smart Watch",
    description:
      "Minimal smart watch with fitness tracking and sleep insights.",
    price: 199.0,
    category: "Electronics",
    image: {
      url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
      publicId: "seed/vega-watch",
    },
    stock: 19,
    rating: 4.7,
  },
  {
    name: "Pulse Wireless Earbuds",
    description: "Noise-reducing earbuds with 24-hour battery case.",
    price: 129.0,
    category: "Electronics",
    image: {
      url: "https://images.unsplash.com/photo-1518445695041-7b1f43f3b709?auto=format&fit=crop&w=900&q=80",
      publicId: "seed/pulse-earbuds",
    },
    stock: 28,
    rating: 4.1,
  },
  {
    name: "Cobalt Travel Duffel",
    description: "Water-resistant duffel with hidden shoe compartment.",
    price: 159.0,
    category: "Bags",
    image: {
      url: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80",
      publicId: "seed/cobalt-duffel",
    },
    stock: 20,
    rating: 4.5,
  },
  {
    name: "Zenith Trail Boots",
    description: "Rugged boots with grippy soles for long trails.",
    price: 179.0,
    category: "Footwear",
    image: {
      url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
      publicId: "seed/zenith-boots",
    },
    stock: 15,
    rating: 4.8,
  },
  {
    name: "Nova Sling Bag",
    description: "Compact sling with matte hardware and soft lining.",
    price: 54.0,
    category: "Bags",
    image: {
      url: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=900&q=80",
      publicId: "seed/nova-sling",
    },
    stock: 34,
    rating: 4.0,
  },
  {
    name: "Prism Smart Speaker",
    description: "Room-filling sound with voice control and smart home sync.",
    price: 149.0,
    category: "Electronics",
    image: {
      url: "https://images.unsplash.com/photo-1512446816042-444d64198c26?auto=format&fit=crop&w=900&q=80",
      publicId: "seed/prism-speaker",
    },
    stock: 21,
    rating: 4.4,
  },
  {
    name: "Dune Sandals",
    description: "Soft leather sandals with cushioned footbed.",
    price: 69.0,
    category: "Footwear",
    image: {
      url: "https://images.unsplash.com/photo-1528701800489-20be3c5fa5a6?auto=format&fit=crop&w=900&q=80",
      publicId: "seed/dune-sandals",
    },
    stock: 42,
    rating: 4.1,
  },
];

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany();
    await Product.insertMany(seedProducts);
    console.log("Seed complete: products inserted");
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
};

run();
