import { Router } from "express";
import City from "../models/City.js";

const router = Router();

// GET /api/cities - Get all active cities
router.get("/cities", async (req, res) => {
  try {
    const cities = await City.find({ isActive: true })
      .select('name state')
      .sort({ name: 1 });
    
    res.json({ cities });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;

