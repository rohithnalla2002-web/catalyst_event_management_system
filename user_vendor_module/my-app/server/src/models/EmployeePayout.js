import mongoose from "mongoose";

const employeePayoutSchema = new mongoose.Schema(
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
    payoutPeriod: {
      type: String,
      required: true,
      enum: ['Weekly', 'Bi-weekly', 'Monthly', 'Quarterly', 'Yearly']
    },
    month: {
      type: Number,
      required: true,
      min: 1,
      max: 12
    },
    year: {
      type: Number,
      required: true
    },
    workingDays: {
      type: Number,
      required: true,
      default: 0
    },
    leaveDays: {
      type: Number,
      required: true,
      default: 0
    },
    totalDays: {
      type: Number,
      required: true
    },
    baseSalary: {
      type: Number,
      required: true
    },
    deductions: {
      type: Number,
      default: 0
    },
    bonuses: {
      type: Number,
      default: 0
    },
    netSalary: {
      type: Number,
      required: true
    },
    paymentStatus: {
      type: String,
      enum: ['Pending', 'Processing', 'Completed', 'Failed'],
      default: 'Pending'
    },
    paymentDate: {
      type: Date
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

employeePayoutSchema.index({ vendorId: 1, year: 1, month: 1 });
employeePayoutSchema.index({ employeeId: 1 });

export default mongoose.model("EmployeePayout", employeePayoutSchema);

