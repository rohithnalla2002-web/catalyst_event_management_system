import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import User from "../models/User.js";
import Vendor from "../models/Vendor.js";

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

// Get directory name in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, "../../uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|pdf/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error("Only .pdf, .jpg, .jpeg, .png files are allowed"));
    }
  }
});

const createToken = (payload) =>
  jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });

// Users
router.post("/users/signup", async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;
    if (!name || !email || !mobile || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: "Email already registered" });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, mobile, passwordHash });
    const token = createToken({ id: user._id, role: "user" });
    res.status(201).json({ token, user: { id: user._id, name, email, mobile } });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/users/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });
    const token = createToken({ id: user._id, role: "user" });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// Vendors
router.post("/vendors/signup", upload.fields([
  { name: "panCard", maxCount: 1 },
  { name: "registrationDoc", maxCount: 1 },
  { name: "gstCertificate", maxCount: 1 }
]), async (req, res) => {
  try {
    const { businessName, contactName, email, phone, category, city, password } = req.body;
    
    if (!businessName || !contactName || !email || !phone || !category || !city || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Check if files are uploaded
    if (!req.files || !req.files["panCard"] || !req.files["registrationDoc"] || !req.files["gstCertificate"]) {
      return res.status(400).json({ message: "Please upload all required documents" });
    }

    const existing = await Vendor.findOne({ email });
    if (existing) return res.status(409).json({ message: "Email already registered" });

    const passwordHash = await bcrypt.hash(password, 10);

    // Save file paths
    const panCardPath = `/uploads/${req.files["panCard"][0].filename}`;
    const registrationDocPath = `/uploads/${req.files["registrationDoc"][0].filename}`;
    const gstCertificatePath = `/uploads/${req.files["gstCertificate"][0].filename}`;

    const vendor = await Vendor.create({ 
      businessName, 
      contactName, 
      email, 
      phone, 
      category, 
      city, 
      passwordHash,
      panCard: panCardPath,
      registrationDoc: registrationDocPath,
      gstCertificate: gstCertificatePath,
      status: "pending"
    });

    const token = createToken({ id: vendor._id, role: "vendor" });
    res.status(201).json({ 
      token, 
      vendor: { 
        id: vendor._id, 
        businessName, 
        email, 
        phone, 
        category, 
        city,
        status: vendor.status
      } 
    });
  } catch (e) {
    console.error("Vendor signup error:", e);
    res.status(500).json({ message: "Server error: " + e.message });
  }
});

router.post("/vendors/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const vendor = await Vendor.findOne({ email });
    if (!vendor) return res.status(401).json({ message: "Invalid credentials" });
    const ok = await bcrypt.compare(password, vendor.passwordHash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });
    const token = createToken({ id: vendor._id, role: "vendor" });
    res.json({ token, vendor: { id: vendor._id, businessName: vendor.businessName, email: vendor.email } });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;


