import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    senderId: { 
      type: mongoose.Schema.Types.ObjectId, 
      required: true,
      ref: function() {
        return this.senderType === 'user' ? 'User' : 'Vendor';
      }
    },
    senderType: { 
      type: String, 
      enum: ['user', 'vendor'], 
      required: true 
    },
    receiverId: { 
      type: mongoose.Schema.Types.ObjectId, 
      required: true,
      ref: function() {
        return this.receiverType === 'user' ? 'User' : 'Vendor';
      }
    },
    receiverType: { 
      type: String, 
      enum: ['user', 'vendor'], 
      required: true 
    },
    message: { 
      type: String, 
      required: true 
    },
    isRead: { 
      type: Boolean, 
      default: false 
    }
  },
  { timestamps: true }
);

// Index for efficient querying
messageSchema.index({ senderId: 1, receiverId: 1, createdAt: -1 });
messageSchema.index({ receiverId: 1, createdAt: -1 });

export default mongoose.model("Message", messageSchema);

