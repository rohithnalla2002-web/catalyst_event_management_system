import mongoose from "mongoose";

const subcategorySchema = new mongoose.Schema(
  {
    categoryName: {
      type: String,
      required: true,
      trim: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

// Compound index to ensure unique subcategory per category
subcategorySchema.index({ categoryName: 1, name: 1 }, { unique: true });

export default mongoose.model("Subcategory", subcategorySchema);

