import { Router } from "express";
import Employee from "../models/Employee.js";
import EmployeePayout from "../models/EmployeePayout.js";
import LeaveRequest from "../models/LeaveRequest.js";
import authenticateToken from "../middleware/auth.js";

const router = Router();

// ==================== EMPLOYEES ====================

// Get all employees for a vendor
router.get("/employees", authenticateToken, async (req, res) => {
  try {
    const employees = await Employee.find({ vendorId: req.user.id })
      .sort({ createdAt: -1 })
      .select("-__v");
    res.json({ employees });
  } catch (e) {
    console.error("Error fetching employees:", e);
    res.status(500).json({ message: "Server error" });
  }
});

// Get single employee by ID
router.get("/employees/:id", authenticateToken, async (req, res) => {
  try {
    const employee = await Employee.findOne({ _id: req.params.id, vendorId: req.user.id });
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.json({ employee });
  } catch (e) {
    console.error("Error fetching employee:", e);
    res.status(500).json({ message: "Server error" });
  }
});

// Add new employee
router.post("/employees", authenticateToken, async (req, res) => {
  try {
    const {
      name, email, mobile, dateOfBirth, address, city, state, pincode,
      department, position, hireDate, salary, bankAccountNumber, ifscCode,
      bankName, panNumber, aadharNumber, emergencyContactName, emergencyContactMobile,
      status, profilePicture
    } = req.body;

    // Validate required fields
    if (!name || !email || !mobile || !dateOfBirth || !address || !city || !state || !pincode ||
        !department || !position || !hireDate || !salary || !bankAccountNumber || !ifscCode ||
        !bankName || !panNumber || !aadharNumber || !emergencyContactName || !emergencyContactMobile) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const employee = new Employee({
      vendorId: req.user.id,
      name,
      email,
      mobile,
      dateOfBirth,
      address,
      city,
      state,
      pincode,
      department,
      position,
      hireDate,
      salary,
      bankAccountNumber,
      ifscCode,
      bankName,
      panNumber,
      aadharNumber,
      emergencyContactName,
      emergencyContactMobile,
      status: status || "Active",
      profilePicture
    });

    await employee.save();
    res.status(201).json({ employee });
  } catch (e) {
    console.error("Error creating employee:", e);
    if (e.code === 11000) {
      return res.status(400).json({ message: "Employee with this email already exists" });
    }
    res.status(500).json({ message: "Server error" });
  }
});

// Update employee
router.put("/employees/:id", authenticateToken, async (req, res) => {
  try {
    const employee = await Employee.findOneAndUpdate(
      { _id: req.params.id, vendorId: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ employee });
  } catch (e) {
    console.error("Error updating employee:", e);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete employee
router.delete("/employees/:id", authenticateToken, async (req, res) => {
  try {
    const employee = await Employee.findOneAndDelete({ _id: req.params.id, vendorId: req.user.id });
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.json({ message: "Employee deleted successfully" });
  } catch (e) {
    console.error("Error deleting employee:", e);
    res.status(500).json({ message: "Server error" });
  }
});

// ==================== PAYOUTS ====================

// Get all payouts for vendor
router.get("/employee-payouts", authenticateToken, async (req, res) => {
  try {
    const payouts = await EmployeePayout.find({ vendorId: req.user.id })
      .populate("employeeId", "name email mobile department position bankAccountNumber bankName ifscCode")
      .sort({ year: -1, month: -1, createdAt: -1 })
      .select("-__v");
    res.json({ payouts });
  } catch (e) {
    console.error("Error fetching payouts:", e);
    res.status(500).json({ message: "Server error" });
  }
});

// Get payouts for specific employee
router.get("/employees/:employeeId/payouts", authenticateToken, async (req, res) => {
  try {
    const payouts = await EmployeePayout.find({ 
      employeeId: req.params.employeeId,
      vendorId: req.user.id
    })
      .sort({ year: -1, month: -1 })
      .select("-__v");
    res.json({ payouts });
  } catch (e) {
    console.error("Error fetching employee payouts:", e);
    res.status(500).json({ message: "Server error" });
  }
});

// Create new payout
router.post("/employee-payouts", authenticateToken, async (req, res) => {
  try {
    const {
      employeeId, payoutPeriod, month, year, workingDays, leaveDays, totalDays,
      baseSalary, deductions, bonuses, netSalary, paymentStatus, paymentDate,
      transactionId, notes
    } = req.body;

    if (!employeeId || !month || !year || !baseSalary || !netSalary) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const payout = new EmployeePayout({
      employeeId,
      vendorId: req.user.id,
      payoutPeriod: payoutPeriod || "Monthly",
      month,
      year,
      workingDays: workingDays || 0,
      leaveDays: leaveDays || 0,
      totalDays,
      baseSalary,
      deductions: deductions || 0,
      bonuses: bonuses || 0,
      netSalary,
      paymentStatus: paymentStatus || "Pending",
      paymentDate,
      transactionId,
      notes
    });

    await payout.save();
    
    // Populate employee details before sending response
    await payout.populate("employeeId", "name email mobile department position bankAccountNumber bankName ifscCode");
    
    res.status(201).json({ payout });
  } catch (e) {
    console.error("Error creating payout:", e);
    res.status(500).json({ message: "Server error" });
  }
});

// Update payout
router.put("/employee-payouts/:id", authenticateToken, async (req, res) => {
  try {
    const payout = await EmployeePayout.findOneAndUpdate(
      { _id: req.params.id, vendorId: req.user.id },
      req.body,
      { new: true }
    ).populate("employeeId", "name email mobile department position bankAccountNumber bankName ifscCode");

    if (!payout) {
      return res.status(404).json({ message: "Payout not found" });
    }

    res.json({ payout });
  } catch (e) {
    console.error("Error updating payout:", e);
    res.status(500).json({ message: "Server error" });
  }
});

// ==================== LEAVE REQUESTS ====================

// Get all leave requests for vendor
router.get("/leave-requests", authenticateToken, async (req, res) => {
  try {
    const { status } = req.query;
    const query = { vendorId: req.user.id };
    if (status) query.status = status;

    const leaveRequests = await LeaveRequest.find(query)
      .populate("employeeId", "name email department position")
      .sort({ createdAt: -1 })
      .select("-__v");
    res.json({ leaveRequests });
  } catch (e) {
    console.error("Error fetching leave requests:", e);
    res.status(500).json({ message: "Server error" });
  }
});

// Get leave requests for specific employee
router.get("/employees/:employeeId/leave-requests", authenticateToken, async (req, res) => {
  try {
    const leaveRequests = await LeaveRequest.find({ 
      employeeId: req.params.employeeId,
      vendorId: req.user.id
    })
      .sort({ createdAt: -1 })
      .select("-__v");
    res.json({ leaveRequests });
  } catch (e) {
    console.error("Error fetching employee leave requests:", e);
    res.status(500).json({ message: "Server error" });
  }
});

// Create new leave request
router.post("/leave-requests", authenticateToken, async (req, res) => {
  try {
    const {
      employeeId, leaveType, startDate, endDate, totalDays, reason,
      emergencyContactDuringLeave
    } = req.body;

    if (!employeeId || !leaveType || !startDate || !endDate || !totalDays || !reason) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const leaveRequest = new LeaveRequest({
      employeeId,
      vendorId: req.user.id,
      leaveType,
      startDate,
      endDate,
      totalDays,
      reason,
      emergencyContactDuringLeave,
      status: "Pending"
    });

    await leaveRequest.save();
    res.status(201).json({ leaveRequest });
  } catch (e) {
    console.error("Error creating leave request:", e);
    res.status(500).json({ message: "Server error" });
  }
});

// Approve leave request
router.put("/leave-requests/:id/approve", authenticateToken, async (req, res) => {
  try {
    const leaveRequest = await LeaveRequest.findOneAndUpdate(
      { _id: req.params.id, vendorId: req.user.id },
      { 
        status: "Approved",
        approvedBy: req.user.id,
        approvedAt: new Date()
      },
      { new: true }
    );

    if (!leaveRequest) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    res.json({ leaveRequest });
  } catch (e) {
    console.error("Error approving leave request:", e);
    res.status(500).json({ message: "Server error" });
  }
});

// Reject leave request
router.put("/leave-requests/:id/reject", authenticateToken, async (req, res) => {
  try {
    const { rejectionReason } = req.body;
    const leaveRequest = await LeaveRequest.findOneAndUpdate(
      { _id: req.params.id, vendorId: req.user.id },
      { 
        status: "Rejected",
        rejectionReason
      },
      { new: true }
    );

    if (!leaveRequest) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    res.json({ leaveRequest });
  } catch (e) {
    console.error("Error rejecting leave request:", e);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;

