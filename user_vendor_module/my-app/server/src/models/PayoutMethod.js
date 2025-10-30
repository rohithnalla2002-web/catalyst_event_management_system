import mongoose from "mongoose";

const payoutMethodSchema = new mongoose.Schema(
  {
    vendorId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Vendor", 
      required: true,
      index: true
    },
    type: { 
      type: String, 
      enum: ['Bank Account', 'UPI', 'PayPal', 'Card'], 
      required: true 
    },
    label: { 
      type: String, 
      required: true 
    },
    details: { 
      type: String, 
      required: true 
    }
  },
  { timestamps: true }
);

export default mongoose.model("PayoutMethod", payoutMethodSchema);

