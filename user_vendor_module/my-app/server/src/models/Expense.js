import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    vendorId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Vendor", 
      required: true 
    },
    bookingId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "VendorOrder",
      default: null 
    },
    title: { 
      type: String, 
      required: true 
    },
    amount: { 
      type: Number, 
      required: true 
    },
    category: { 
      type: String, 
      required: true,
      enum: ['Supplies', 'Equipment', 'Utilities', 'Rent', 'Salaries', 'Marketing', 'Others']
    },
    expenseDate: { 
      type: Date, 
      required: true 
    },
    description: { 
      type: String 
    },
    receiptUrl: { 
      type: String 
    }
  },
  { timestamps: true }
);

export default mongoose.model("Expense", expenseSchema);

