import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    bookingId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "VendorOrder", 
      required: true 
    },
    userId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: true 
    },
    paymentRequestId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "PaymentRequest" 
    },
    amount: { 
      type: Number, 
      required: true 
    },
    paymentType: { 
      type: String, 
      enum: ['Advance', 'Installment', 'Final'], 
      required: true 
    },
    paymentMode: { 
      type: String, 
      enum: ['UPI', 'Bank Transfer', 'Card', 'Cash'], 
      required: true 
    },
    paymentStatus: { 
      type: String, 
      enum: ['Pending', 'Successful', 'Failed'], 
      default: 'Pending' 
    },
    transactionId: { 
      type: String 
    },
    notes: { 
      type: String 
    }
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);


