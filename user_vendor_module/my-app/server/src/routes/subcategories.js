import { Router } from "express";
import Subcategory from "../models/Subcategory.js";

const router = Router();

// GET /api/subcategories - Get all active subcategories
router.get("/subcategories", async (req, res) => {
  try {
    const { category } = req.query;
    
    const query = { isActive: true };
    if (category) {
      query.categoryName = category;
    }
    
    const subcategories = await Subcategory.find(query)
      .select('name categoryName description')
      .sort({ name: 1 });
    
    res.json({ subcategories });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;

