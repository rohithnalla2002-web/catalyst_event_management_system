import { Router } from "express";
import Category from "../models/Category.js";

const router = Router();

// GET /api/categories - Get all active categories
router.get("/categories", async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true })
      .select('name description')
      .sort({ name: 1 });
    
    res.json({ categories });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;

