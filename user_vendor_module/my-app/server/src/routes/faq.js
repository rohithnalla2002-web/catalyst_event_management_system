import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

// Get all FAQs - reading from the collection directly
router.get("/faqs", async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const faqsCollection = db.collection("faqs");
    
    const faqs = await faqsCollection.find({}).toArray();
    
    // Map the data to the expected format
    const formattedFAQs = faqs.map(faq => ({
      _id: faq._id,
      question: faq.question || faq.q,
      answer: faq.answer || faq.a,
      category: faq.category || faq.cat || "technical",
      helpfulCount: faq.helpfulCount || 0,
      isActive: faq.isActive !== undefined ? faq.isActive : true,
      order: faq.order || 0
    }));
    
    console.log(`Retrieved ${formattedFAQs.length} FAQs from database`);
    res.json({ faqs: formattedFAQs });
  } catch (e) {
    console.error("Error fetching FAQs:", e);
    res.status(500).json({ message: "Server error" });
  }
});

// Get FAQs by category
router.get("/faqs/category/:category", async (req, res) => {
  try {
    const { category } = req.params;
    const db = mongoose.connection.db;
    const faqsCollection = db.collection("faqs");
    
    const faqs = await faqsCollection.find({ 
      $or: [
        { category: category },
        { cat: category }
      ]
    }).toArray();
    
    const formattedFAQs = faqs.map(faq => ({
      _id: faq._id,
      question: faq.question || faq.q,
      answer: faq.answer || faq.a,
      category: faq.category || faq.cat || "technical",
      helpfulCount: faq.helpfulCount || 0,
      isActive: faq.isActive !== undefined ? faq.isActive : true,
      order: faq.order || 0
    }));
    
    res.json({ faqs: formattedFAQs });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// Increment helpful count
router.post("/faqs/:id/helpful", async (req, res) => {
  try {
    const { id } = req.params;
    const db = mongoose.connection.db;
    const faqsCollection = db.collection("faqs");
    
    const result = await faqsCollection.findOneAndUpdate(
      { _id: new mongoose.Types.ObjectId(id) },
      { $inc: { helpfulCount: 1 } },
      { returnDocument: "after" }
    );
    
    if (!result) {
      return res.status(404).json({ message: "FAQ not found" });
    }
    
    res.json({ helpfulCount: result.helpfulCount || 0 });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// Admin: Create FAQ
router.post("/faqs", async (req, res) => {
  try {
    const { question, answer, category, order } = req.body;
    if (!question || !answer || !category) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    
    const db = mongoose.connection.db;
    const faqsCollection = db.collection("faqs");
    
    const newFAQ = {
      question,
      answer,
      category,
      helpfulCount: 0,
      isActive: true,
      order: order || 0
    };
    
    const result = await faqsCollection.insertOne(newFAQ);
    
    res.status(201).json({ faq: { _id: result.insertedId, ...newFAQ } });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
