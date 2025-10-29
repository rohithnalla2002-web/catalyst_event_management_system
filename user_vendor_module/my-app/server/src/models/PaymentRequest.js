import mongoose from "mongoose";

const paymentRequestSchema = new mongoose.Schema(
  {
    bookingId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "VendorOrder", 
      required: true 
    },
    vendorId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Vendor", 
      required: true 
    },
    userId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: true 
    },
    amount: { 
      type: Number, 
      required: true 
    },
    dueDate: { 
      type: Date, 
      required: true 
    },
    description: { 
      type: String, 
      default: '' 
    },
    status: { 
      type: String, 
      enum: ['Pending', 'Paid', 'Overdue'], 
      default: 'Pending' 
    },
    paidAt: { 
      type: Date 
    }
  },
  { timestamps: true }
);

export default mongoose.model("PaymentRequest", paymentRequestSchema);


