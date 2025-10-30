import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    vendorId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Vendor", 
      required: true,
      index: true
    },
    title: { 
      type: String, 
      required: true 
    },
    description: { 
      type: String, 
      required: true 
    },
    priority: { 
      type: String, 
      enum: ['Low', 'Normal', 'High'], 
      default: 'Normal' 
    },
    status: { 
      type: String, 
      enum: ['Open', 'Closed', 'Resolved'], 
      default: 'Open' 
    },
    email: { 
      type: String 
    },
    attachment: { 
      type: String // Store file path or URL if file upload is implemented
    }
  },
  { timestamps: true }
);

export default mongoose.model("Ticket", ticketSchema);

