const mongoose = require("mongoose");
const MenuItem = require("../models/MenuItem");
require("dotenv").config();

const menuItems = [
  {
    name: "Classic Tomato Soup",
    price: 8.5,
    description:
      "Rich and creamy tomato soup made with fresh tomatoes and herbs",
    image: "/images/soup1.jpg",
    category: "soup",
    available: true,
  },
  {
    name: "Creamy Mushroom Soup",
    price: 9.25,
    description: "Velvety mushroom soup with a hint of garlic and thyme",
    image: "/images/soup2.jpg",
    category: "soup",
    available: true,
  },
  {
    name: "Chicken Noodle Soup",
    price: 9.75,
    description: "Classic comfort food with tender chicken and egg noodles",
    image: "/images/soup3.jpg",
    category: "soup",
    available: true,
  },
  {
    name: "French Onion Soup",
    price: 10.5,
    description: "Caramelized onions in savory broth topped with melted cheese",
    image: "/images/soup4.jpg",
    category: "soup",
    available: true,
  },
  {
    name: "Butternut Squash Soup",
    price: 8.99,
    description: "Sweet and smooth butternut squash with a touch of cinnamon",
    image: "/images/soup5.jpg",
    category: "soup",
    available: true,
  },
  {
    name: "Seafood Chowder",
    price: 12.5,
    description: "Hearty chowder loaded with fresh seafood and potatoes",
    image: "/images/soup6.jpg",
    category: "soup",
    available: true,
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/restaurant-db",
    );

    console.log("Connected to MongoDB");

    // Clear existing menu items
    await MenuItem.deleteMany({});
    console.log("Cleared existing menu items");

    // Insert new menu items
    const insertedItems = await MenuItem.insertMany(menuItems);
    console.log(`Inserted ${insertedItems.length} menu items`);

    console.log("Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
