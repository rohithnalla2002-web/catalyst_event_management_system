import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    mobile: {
      type: String,
      required: true
    },
    dateOfBirth: {
      type: Date,
      required: true
    },
    address: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    pincode: {
      type: String,
      required: true
    },
    department: {
      type: String,
      required: true,
      enum: ['Management', 'Catering', 'Decoration', 'Photography', 'Music/DJ', 'Transportation', 'Security', 'Cleaning', 'Other']
    },
    position: {
      type: String,
      required: true
    },
    hireDate: {
      type: Date,
      required: true
    },
    salary: {
      type: Number,
      required: true
    },
    bankAccountNumber: {
      type: String,
      required: true
    },
    ifscCode: {
      type: String,
      required: true
    },
    bankName: {
      type: String,
      required: true
    },
    panNumber: {
      type: String,
      required: true
    },
    aadharNumber: {
      type: String,
      required: true
    },
    emergencyContactName: {
      type: String,
      required: true
    },
    emergencyContactMobile: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ['Active', 'Inactive', 'Terminated'],
      default: 'Active'
    },
    profilePicture: {
      type: String
    }
  },
  { timestamps: true }
);

employeeSchema.index({ vendorId: 1, email: 1 });

export default mongoose.model("Employee", employeeSchema);

