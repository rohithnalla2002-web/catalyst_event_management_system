import mongoose from "mongoose";
import Subcategory from "../models/Subcategory.js";
import dotenv from "dotenv";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "";
const DB_NAME = process.env.DB_NAME || "wedding";

// Subcategories data
const subcategoriesData = [
  // Venues
  { categoryName: "venues", name: "Banquet Halls", description: "Large indoor banquet halls" },
  { categoryName: "venues", name: "Marriage Garden / Lawns", description: "Outdoor garden venues" },
  { categoryName: "venues", name: "Wedding Resorts", description: "Complete resort packages" },
  { categoryName: "venues", name: "Small Function / Party Halls", description: "Small party halls" },
  { categoryName: "venues", name: "Destination Wedding Venues", description: "Destination wedding locations" },
  { categoryName: "venues", name: "Kalyana Mandapams", description: "Traditional wedding halls" },
  { categoryName: "venues", name: "4 Star & Above Wedding Hotels", description: "Premium hotel venues" },
  
  // Photographers
  { categoryName: "photographers", name: "Photo Only", description: "Photography only services" },
  { categoryName: "photographers", name: "Video Only", description: "Videography only services" },
  { categoryName: "photographers", name: "Photo + Video", description: "Complete photo and video package" },
  
  // Bridal Makeup
  { categoryName: "makeup", name: "Bridal Makeup", description: "Bridal makeup services" },
  { categoryName: "makeup", name: "Family Makeup", description: "Family and guests makeup" },
  
  // Catering
  { categoryName: "catering", name: "Catering Services", description: "Full catering services" },
  { categoryName: "catering", name: "Cakes & Desserts", description: "Custom cakes and desserts" },
  { categoryName: "catering", name: "Chaat & Food Stalls", description: "Food stall services" }
];

async function seedData() {
  try {
    await mongoose.connect(MONGODB_URI, { dbName: DB_NAME });
    console.log("Connected to MongoDB");

    // Clear existing data
    await Subcategory.deleteMany({});
    console.log("Cleared existing subcategories");

    // Insert subcategories
    const subcategories = await Subcategory.insertMany(subcategoriesData);
    console.log(`Inserted ${subcategories.length} subcategories`);

    console.log("Subcategories seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
}

seedData();

