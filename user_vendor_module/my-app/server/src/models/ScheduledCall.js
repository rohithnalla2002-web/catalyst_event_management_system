import mongoose from "mongoose";

const scheduledCallSchema = new mongoose.Schema(
  {
    vendorId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Vendor", 
      required: true,
      index: true
    },
    vendorName: {
      type: String,
      required: true
    },
    vendorEmail: {
      type: String,
      required: true
    },
    vendorPhone: {
      type: String,
      required: true
    },
    status: { 
      type: String, 
      enum: ['Pending', 'Contacted', 'No Answer', 'Cancelled'], 
      default: 'Pending',
      index: true
    },
    requestedAt: {
      type: Date,
      default: Date.now
    },
    contactedAt: {
      type: Date
    },
    adminNotes: {
      type: String
    },
    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User" // Admin who contacted
    }
  },
  { timestamps: true }
);

export default mongoose.model("ScheduledCall", scheduledCallSchema);

