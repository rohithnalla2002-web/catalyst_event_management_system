import mongoose from "mongoose";

const vendorOrderSchema = new mongoose.Schema(
  {
    vendorId: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor", required: true },
    vendorServiceId: { type: mongoose.Schema.Types.ObjectId, ref: "VendorService", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // User making the booking
    vendorName: { type: String },
    fromName: { type: String, required: true },
    fromEmail: { type: String, required: true },
    fromPhone: { type: String, required: true },
    message: { type: String },
    eventType: { type: String },
    eventDate: { type: Date },
    eventTime: { type: String },
    guestCount: { type: String },
    type: { type: String, enum: ["booking", "message"], default: "booking" },
    status: { type: String, enum: ["pending", "accepted", "rejected", "confirmed"], default: "pending", index: true },
    reviewDeadline: { type: Date }, // 24-48 hours from booking
    advanceAmount: { type: Number }, // Amount requested as advance
    advancePaid: { type: Boolean, default: false }, // Whether advance has been paid
    totalAmount: { type: Number }, // Total amount for the booking
    paidAmount: { type: Number, default: 0 }, // Amount paid so far
    remainingAmount: { type: Number }, // Remaining amount to be paid
    rejectionReason: { type: String } // Reason for rejection (if rejected by user)
  },
  { timestamps: true }
);

export default mongoose.model("VendorOrder", vendorOrderSchema);


