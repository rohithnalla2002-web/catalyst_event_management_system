import mongoose from "mongoose";

const leaveRequestSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true
    },
    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: true
    },
    leaveType: {
      type: String,
      required: true,
      enum: ['Sick Leave', 'Casual Leave', 'Earned Leave', 'Half Day', 'Other']
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    totalDays: {
      type: Number,
      required: true
    },
    reason: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending'
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor"
    },
    approvedAt: {
      type: Date
    },
    rejectionReason: {
      type: String
    },
    emergencyContactDuringLeave: {
      type: String
    }
  },
  { timestamps: true }
);

leaveRequestSchema.index({ vendorId: 1, status: 1 });
leaveRequestSchema.index({ employeeId: 1 });

export default mongoose.model("LeaveRequest", leaveRequestSchema);

