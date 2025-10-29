import mongoose from "mongoose";

const vendorCalendarSchema = new mongoose.Schema(
  {
    vendorId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Vendor", 
      required: true,
      index: true 
    },
    eventId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "VendorOrder", 
      default: null 
    },
    date: { 
      type: Date, 
      required: true,
      index: true 
    },
    status: { 
      type: String, 
      enum: ['available', 'frozen_manual', 'frozen_auto'], 
      default: 'available' 
    },
    reason: { 
      type: String 
    },
    userName: { type: String }, // For tracking who made the booking
    userEmail: { type: String }, // For tracking who made the booking
    serviceName: { type: String } // Service name for auto-frozen dates
  },
  { timestamps: true }
);

// Compound index to ensure unique date per vendor
vendorCalendarSchema.index({ vendorId: 1, date: 1 }, { unique: true });

export default mongoose.model("VendorCalendar", vendorCalendarSchema);

