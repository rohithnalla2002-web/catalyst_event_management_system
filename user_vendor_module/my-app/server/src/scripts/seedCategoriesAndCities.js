import mongoose from "mongoose";
import Category from "../models/Category.js";
import City from "../models/City.js";
import dotenv from "dotenv";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "";
const DB_NAME = process.env.DB_NAME || "wedding";

// Categories data
const categoriesData = [
  { name: "Photographers", description: "Wedding photography and videography services" },
  { name: "Bridal Makeup", description: "Professional makeup and hair services" },
  { name: "Wedding Planners", description: "Complete wedding planning and coordination" },
  { name: "Decorators", description: "Wedding venue decoration and setup" },
  { name: "Catering", description: "Food and beverage services for events" },
  { name: "Venues", description: "Wedding venues and banquet halls" },
  { name: "Invitations & Gifts", description: "Custom invitations and wedding favors" }
];

// Cities data
const citiesData = [
  { name: "Delhi NCR", state: "Delhi" },
  { name: "Mumbai", state: "Maharashtra" },
  { name: "Bangalore", state: "Karnataka" },
  { name: "Hyderabad", state: "Telangana" },
  { name: "Chennai", state: "Tamil Nadu" },
  { name: "Kolkata", state: "West Bengal" },
  { name: "Pune", state: "Maharashtra" },
  { name: "Jaipur", state: "Rajasthan" },
  { name: "Ahmedabad", state: "Gujarat" },
  { name: "Chandigarh", state: "Chandigarh" }
];

async function seedData() {
  try {
    await mongoose.connect(MONGODB_URI, { dbName: DB_NAME });
    console.log("Connected to MongoDB");

    // Clear existing data
    await Category.deleteMany({});
    await City.deleteMany({});
    console.log("Cleared existing categories and cities");

    // Insert categories
    const categories = await Category.insertMany(categoriesData);
    console.log(`Inserted ${categories.length} categories`);

    // Insert cities
    const cities = await City.insertMany(citiesData);
    console.log(`Inserted ${cities.length} cities`);

    console.log("Seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
}

seedData();

