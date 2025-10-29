import { Router } from "express";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import VendorService from "../models/VendorService.js";
import Vendor from "../models/Vendor.js";
import VendorOrder from "../models/VendorOrder.js";
import User from "../models/User.js";
import PaymentRequest from "../models/PaymentRequest.js";
import Payment from "../models/Payment.js";
import VendorCalendar from "../models/VendorCalendar.js";
import Expense from "../models/Expense.js";
import Message from "../models/Message.js";

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

// Middleware to verify token and extract vendorId
const verifyVendor = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (!token) return res.status(401).json({ message: "No token provided" });
    
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== "vendor") {
      return res.status(403).json({ message: "Access denied" });
    }
    
    // The token payload already contains the vendor's _id
    req.vendorId = decoded.id;
    next();
  } catch (e) {
    res.status(401).json({ message: "Invalid token" });
  }
};

// GET /api/vendor-services - Get all services (optionally filtered by type)
router.get("/vendor-services", async (req, res) => {
  try {
    const { type } = req.query;
    const query = type ? { type } : {};
    
    const services = await VendorService.find(query).sort({ createdAt: -1 });
    res.json({ services });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/vendor-services/mine - Get logged-in vendor's services
router.get("/vendor-services/mine", verifyVendor, async (req, res) => {
  try {
    const services = await VendorService.find({ vendorId: req.vendorId }).sort({ createdAt: -1 });
    res.json({ services });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/vendor-services/:id - Get a specific service
router.get("/vendor-services/:id", async (req, res) => {
  try {
    const service = await VendorService.findById(req.params.id);
    if (!service) return res.status(404).json({ message: "Service not found" });
    
    // Fetch vendor details if vendorId exists
    let vendorDetails = null;
    if (service.vendorId) {
      const vendor = await Vendor.findById(service.vendorId);
      if (vendor) {
        vendorDetails = {
          businessName: vendor.businessName,
          contactName: vendor.contactName,
          email: vendor.email,
          phone: vendor.phone,
          city: vendor.city
        };
      }
    }
    
    // Add vendor details to service object
    const serviceWithVendor = {
      ...service.toObject(),
      vendor: vendorDetails
    };
    
    res.json({ service: serviceWithVendor });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/vendor-services - Create a new service
router.post("/vendor-services", verifyVendor, async (req, res) => {
  try {
    const service = await VendorService.create({
      ...req.body,
      vendorId: req.vendorId
    });
    res.status(201).json({ service });
  } catch (e) {
    console.error(e);
    res.status(400).json({ message: e.message });
  }
});

// PUT /api/vendor-services/:id - Update a service
router.put("/vendor-services/:id", verifyVendor, async (req, res) => {
  try {
    const service = await VendorService.findOneAndUpdate(
      { _id: req.params.id, vendorId: req.vendorId },
      req.body,
      { new: true }
    );
    if (!service) return res.status(404).json({ message: "Service not found" });
    res.json({ service });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/vendor-services/:id - Delete a service
router.delete("/vendor-services/:id", verifyVendor, async (req, res) => {
  try {
    const service = await VendorService.findOneAndDelete({
      _id: req.params.id,
      vendorId: req.vendorId
    });
    if (!service) return res.status(404).json({ message: "Service not found" });
    res.json({ message: "Service deleted" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// Middleware to verify user token
const verifyUser = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (!token) return res.status(401).json({ message: "No token provided" });
    
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== "user") {
      return res.status(403).json({ message: "Access denied" });
    }
    
    req.userId = decoded.id;
    next();
  } catch (e) {
    res.status(401).json({ message: "Invalid token" });
  }
};

// POST /api/vendor-services/:id/orders - Create a booking order
router.post("/vendor-services/:id/orders", verifyUser, async (req, res) => {
  try {
    const serviceId = req.params.id;
    const service = await VendorService.findById(serviceId);
    
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    
    // Get vendor details
    const vendor = await Vendor.findById(service.vendorId);
    
    const order = await VendorOrder.create({
      vendorId: service.vendorId,
      vendorServiceId: serviceId,
      userId: req.userId,
      vendorName: vendor?.businessName || service.name,
      fromName: req.body.fromName,
      fromEmail: req.body.fromEmail,
      fromPhone: req.body.fromPhone,
      message: req.body.message || "",
      eventType: req.body.eventType || "",
      eventDate: req.body.eventDate ? new Date(req.body.eventDate) : null,
      eventTime: req.body.eventTime || "",
      guestCount: req.body.guestCount || "",
      type: req.body.type || "booking",
      status: "pending",
      reviewDeadline: req.body.reviewDeadline ? new Date(req.body.reviewDeadline) : null
    });
    
    // If this is a message (not a booking), also create a Message document
    if (req.body.type === 'message') {
      try {
        await Message.create({
          senderId: req.userId,
          senderType: 'user',
          receiverId: service.vendorId,
          receiverType: 'vendor',
          message: req.body.message || ""
        });
        console.log('Message created for vendor', service.vendorId);
      } catch (msgError) {
        console.error('Error creating message:', msgError);
        // Don't fail the entire request if message creation fails
      }
    }
    
    res.status(201).json({ order, message: "Booking request submitted successfully" });
  } catch (e) {
    console.error(e);
    res.status(400).json({ message: e.message || "Server error" });
  }
});

// GET /api/vendor-orders - Get vendor's orders
router.get("/vendor-orders", verifyVendor, async (req, res) => {
  try {
    const { status } = req.query;
    const query = { vendorId: req.vendorId };
    
    // Filter by status if provided
    if (status && status !== 'all') {
      query.status = status;
    }
    
    const orders = await VendorOrder.find(query)
      .populate('vendorServiceId', 'name type price')
      .populate('userId', 'name email mobile')
      .sort({ createdAt: -1 });
    
    res.json({ orders });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/vendor-orders/:id - Get a specific booking detail
router.get("/vendor-orders/:id", verifyVendor, async (req, res) => {
  try {
    const order = await VendorOrder.findOne({ 
      _id: req.params.id, 
      vendorId: req.vendorId 
    })
      .populate('vendorServiceId', 'name type price')
      .populate('userId', 'name email mobile');
    
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    
    res.json({ order });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/vendor-orders/:id - Update order status
router.put("/vendor-orders/:id", verifyVendor, async (req, res) => {
  try {
    const { status, advanceAmount, totalAmount } = req.body;
    const updateData = { status };
    
    if (advanceAmount !== undefined) {
      updateData.advanceAmount = advanceAmount;
    }
    if (totalAmount !== undefined) {
      updateData.totalAmount = totalAmount;
      updateData.remainingAmount = totalAmount - (updateData.advanceAmount || 0);
    }
    
    const order = await VendorOrder.findOneAndUpdate(
      { _id: req.params.id, vendorId: req.vendorId },
      updateData,
      { new: true }
    ).populate('vendorServiceId', 'name');
    
    if (!order) return res.status(404).json({ message: "Order not found" });
    
    // Auto-freeze date when booking is confirmed
    if (status === 'confirmed' && order.eventDate) {
      try {
        const serviceName = order.vendorServiceId?.name || 'Service';
        const eventDate = new Date(order.eventDate);
        eventDate.setHours(0, 0, 0, 0); // Normalize to start of day
        
        await VendorCalendar.findOneAndUpdate(
          { 
            vendorId: req.vendorId, 
            date: eventDate
          },
          { 
            status: 'frozen_auto',
            eventId: order._id,
            reason: `Confirmed Booking #${order._id}`,
            userName: order.fromName,
            userEmail: order.fromEmail,
            serviceName: serviceName
          },
          { upsert: true, new: true }
        );
        
        console.log(`Auto-froze date ${order.eventDate} for vendor ${req.vendorId}`);
      } catch (calendarError) {
        console.error('Error auto-freezing date:', calendarError);
        // Don't fail the booking update if calendar update fails
      }
    }
    
    res.json({ order, message: "Order status updated successfully" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// ============ PAYMENT REQUEST ENDPOINTS ============

// POST /api/payment-requests - Create a payment request
router.post("/payment-requests", verifyVendor, async (req, res) => {
  try {
    const { bookingId, userId, amount, dueDate, description } = req.body;
    
    // Verify the booking belongs to this vendor
    const booking = await VendorOrder.findOne({ 
      _id: bookingId, 
      vendorId: req.vendorId 
    });
    
    if (!booking) {
      return res.status(404).json({ message: "Booking not found or access denied" });
    }
    
    const paymentRequest = await PaymentRequest.create({
      bookingId,
      vendorId: req.vendorId,
      userId,
      amount,
      dueDate,
      description,
      status: 'Pending'
    });
    
    res.status(201).json({ paymentRequest, message: "Payment request created successfully" });
  } catch (e) {
    console.error(e);
    res.status(400).json({ message: e.message || "Server error" });
  }
});

// GET /api/payment-requests - Get all payment requests for vendor's bookings
router.get("/payment-requests", verifyVendor, async (req, res) => {
  try {
    const { status } = req.query;
    const query = { vendorId: req.vendorId };
    
    if (status) {
      query.status = status;
    }
    
    const paymentRequests = await PaymentRequest.find(query)
      .populate('bookingId')
      .populate('userId', 'name email mobile')
      .sort({ createdAt: -1 });
    
    res.json({ paymentRequests });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/payment-requests/:id - Get a specific payment request
router.get("/payment-requests/:id", verifyVendor, async (req, res) => {
  try {
    const paymentRequest = await PaymentRequest.findOne({
      _id: req.params.id,
      vendorId: req.vendorId
    })
      .populate('bookingId')
      .populate('userId', 'name email mobile');
    
    if (!paymentRequest) {
      return res.status(404).json({ message: "Payment request not found" });
    }
    
    res.json({ paymentRequest });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/payment-requests/:id - Update payment request status
router.put("/payment-requests/:id", verifyVendor, async (req, res) => {
  try {
    const { status } = req.body;
    const paymentRequest = await PaymentRequest.findOneAndUpdate(
      { _id: req.params.id, vendorId: req.vendorId },
      { status },
      { new: true }
    );
    
    if (!paymentRequest) {
      return res.status(404).json({ message: "Payment request not found" });
    }
    
    res.json({ paymentRequest, message: "Payment request updated successfully" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// ============ USER PAYMENT ENDPOINTS ============

// GET /api/user/payment-requests - Get user's pending payment requests
router.get("/user/payment-requests", verifyUser, async (req, res) => {
  try {
    const paymentRequests = await PaymentRequest.find({
      userId: req.userId,
      status: 'Pending'
    })
      .populate('bookingId')
      .populate('vendorId', 'businessName contactName email phone')
      .sort({ dueDate: 1 });
    
    res.json({ paymentRequests });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/payments - Create a payment record
router.post("/payments", verifyUser, async (req, res) => {
  try {
    const { paymentRequestId, bookingId, amount, paymentType, paymentMode, transactionId, notes } = req.body;
    
    // Create payment record
    const payment = await Payment.create({
      bookingId,
      userId: req.userId,
      paymentRequestId,
      amount,
      paymentType,
      paymentMode,
      paymentStatus: 'Successful',
      transactionId,
      notes
    });
    
    // Update payment request status
    if (paymentRequestId) {
      await PaymentRequest.findByIdAndUpdate(paymentRequestId, {
        status: 'Paid',
        paidAt: new Date()
      });
    }
    
    // Update booking amount
    if (bookingId) {
      const booking = await VendorOrder.findById(bookingId)
        .populate('vendorServiceId', 'name');
      if (booking) {
        const newPaidAmount = (booking.paidAmount || 0) + amount;
        const newRemainingAmount = (booking.totalAmount || 0) - newPaidAmount;
        const isAdvancePayment = paymentType === 'Advance' && !booking.advancePaid;
        const newStatus = isAdvancePayment ? 'confirmed' : booking.status;
        
        await VendorOrder.findByIdAndUpdate(bookingId, {
          paidAmount: newPaidAmount,
          remainingAmount: newRemainingAmount,
          advancePaid: paymentType === 'Advance' || booking.advancePaid,
          status: newStatus
        });
        
        // Auto-freeze date when advance payment is done and booking is confirmed
        if (isAdvancePayment && booking.eventDate) {
          try {
            const serviceName = booking.vendorServiceId?.name || 'Service';
            const eventDate = new Date(booking.eventDate);
            eventDate.setHours(0, 0, 0, 0); // Normalize to start of day
            
            await VendorCalendar.findOneAndUpdate(
              { 
                vendorId: booking.vendorId, 
                date: eventDate
              },
              { 
                status: 'frozen_auto',
                eventId: booking._id,
                reason: `Confirmed Booking #${booking._id}`,
                userName: booking.fromName,
                userEmail: booking.fromEmail,
                serviceName: serviceName
              },
              { upsert: true, new: true }
            );
            
            console.log(`Auto-froze date ${booking.eventDate} for vendor ${booking.vendorId} after advance payment`);
          } catch (calendarError) {
            console.error('Error auto-freezing date after payment:', calendarError);
            // Don't fail the payment if calendar update fails
          }
        }
      }
    }
    
    res.status(201).json({ payment, message: "Payment recorded successfully" });
  } catch (e) {
    console.error(e);
    res.status(400).json({ message: e.message || "Server error" });
  }
});

// GET /api/payments - Get user's payment history
router.get("/payments", verifyUser, async (req, res) => {
  try {
    const payments = await Payment.find({ userId: req.userId })
      .populate('bookingId')
      .populate('paymentRequestId')
      .sort({ createdAt: -1 });
    
    res.json({ payments });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/vendor/me - Get logged-in vendor's details
router.get("/vendor/me", verifyVendor, async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.vendorId).select("-passwordHash");
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });
    res.json({ vendor });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/vendor/payments - Get all payments for vendor's bookings (for vendor dashboard)
router.get("/vendor/payments", verifyVendor, async (req, res) => {
  try {
    // Get all bookings for this vendor
    const vendorBookings = await VendorOrder.find({ vendorId: req.vendorId })
      .populate('userId', 'name email mobile')
      .populate('vendorServiceId');
    
    // Extract all booking IDs and user IDs from bookings
    const bookingIds = vendorBookings.map(booking => booking._id);
    const userIds = vendorBookings.map(booking => booking.userId?._id || booking.userId).filter(Boolean);
    
    // Get all payments for these bookings
    const payments = await Payment.find({ 
      $or: [
        { bookingId: { $in: bookingIds } },
        { userId: { $in: userIds } }
      ]
    })
      .populate('userId', 'name email mobile')
      .populate({
        path: 'bookingId',
        populate: {
          path: 'vendorServiceId',
          select: 'name type price'
        }
      })
      .sort({ createdAt: -1 });
    
    console.log(`Found ${payments.length} payments for vendor ${req.vendorId}`);
    res.json({ payments });
  } catch (e) {
    console.error('Error fetching vendor payments:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// ============ USER ORDERS ENDPOINTS ============

// GET /api/user/orders - Get user's orders
router.get("/user/orders", verifyUser, async (req, res) => {
  try {
    const orders = await VendorOrder.find({ userId: req.userId })
      .populate('vendorServiceId', 'name type price image')
      .populate('vendorId', 'businessName contactName email phone city')
      .sort({ createdAt: -1 });
    
    res.json({ orders });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/user/orders/:id - Get a specific order
router.get("/user/orders/:id", verifyUser, async (req, res) => {
  try {
    const order = await VendorOrder.findOne({
      _id: req.params.id,
      userId: req.userId
    })
      .populate('vendorServiceId', 'name type price image description')
      .populate('vendorId', 'businessName contactName email phone city');
    
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    
    res.json({ order });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/user/orders/:id/reject - User rejects order
router.post("/user/orders/:id/reject", verifyUser, async (req, res) => {
  try {
    const { reason } = req.body;
    
    const order = await VendorOrder.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { 
        status: 'rejected',
        rejectionReason: reason
      },
      { new: true }
    );
    
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    
    res.json({ order, message: "Order rejected successfully" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
});

// ============ VENDOR CALENDAR ENDPOINTS ============

// GET /api/vendor/:vendorId/calendar - Get calendar for a specific vendor (public access)
router.get("/vendor/:vendorId/calendar", async (req, res) => {
  try {
    const { vendorId } = req.params;
    const calendars = await VendorCalendar.find({ vendorId: vendorId })
      .populate('eventId', 'fromName fromEmail eventDate eventType vendorServiceId')
      .sort({ date: 1 });
    
    res.json({ calendars });
  } catch (e) {
    console.error('Error fetching vendor calendar:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/vendor/calendar - Get all calendar records for logged-in vendor
router.get("/vendor/calendar", verifyVendor, async (req, res) => {
  try {
    const calendars = await VendorCalendar.find({ vendorId: req.vendorId })
      .populate('eventId', 'fromName fromEmail eventDate eventType vendorServiceId')
      .sort({ date: 1 });
    
    res.json({ calendars });
  } catch (e) {
    console.error('Error fetching vendor calendar:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/vendor/calendar/:date - Get calendar status for a specific date
router.get("/vendor/calendar/:date", verifyVendor, async (req, res) => {
  try {
    const { date } = req.params;
    const calendar = await VendorCalendar.findOne({ 
      vendorId: req.vendorId, 
      date: new Date(date) 
    })
      .populate('eventId', 'fromName fromEmail eventDate eventType vendorServiceId status');
    
    res.json({ calendar: calendar || null });
  } catch (e) {
    console.error('Error fetching calendar date:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/vendor/calendar/freeze - Manually freeze a date for the vendor
router.post("/vendor/calendar/freeze", verifyVendor, async (req, res) => {
  try {
    const { date, reason } = req.body;
    
    if (!date) {
      return res.status(400).json({ message: "Date is required" });
    }
    
    if (!reason) {
      return res.status(400).json({ message: "Reason is required for manual freeze" });
    }
    
    // Use findOneAndUpdate with upsert to create or update
    const calendar = await VendorCalendar.findOneAndUpdate(
      { vendorId: req.vendorId, date: new Date(date) },
      { 
        status: 'frozen_manual',
        reason: reason,
        eventId: null // Clear any linked event
      },
      { upsert: true, new: true }
    );
    
    res.json({ 
      calendar, 
      message: "Date frozen successfully" 
    });
  } catch (e) {
    console.error('Error freezing date:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/vendor/calendar/unfreeze - Unfreeze a date for the vendor
router.post("/vendor/calendar/unfreeze", verifyVendor, async (req, res) => {
  try {
    const { date } = req.body;
    
    if (!date) {
      return res.status(400).json({ message: "Date is required" });
    }
    
    const calendar = await VendorCalendar.findOne({ 
      vendorId: req.vendorId, 
      date: new Date(date) 
    });
    
    if (!calendar) {
      return res.status(404).json({ message: "Calendar entry not found" });
    }
    
    // Only allow unfreezing if status is frozen_manual (not auto-frozen)
    if (calendar.status === 'frozen_auto') {
      return res.status(400).json({ 
        message: "Cannot unfreeze date with confirmed booking. Please cancel the booking first." 
      });
    }
    
    // Delete the calendar entry to make it available again
    await VendorCalendar.findByIdAndDelete(calendar._id);
    
    res.json({ message: "Date unfrozen successfully" });
  } catch (e) {
    console.error('Error unfreezing date:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// Function to automatically freeze a date when booking is confirmed
// This will be called from the booking confirmation logic
export const autoFreezeDate = async (vendorId, eventId, booking) => {
  try {
    if (!booking.eventDate) {
      console.warn('No event date provided for auto-freeze');
      return null;
    }
    
    // Get service name for reference
    const serviceName = booking.vendorServiceId?.name || 'Service';
    
    const calendar = await VendorCalendar.findOneAndUpdate(
      { 
        vendorId: vendorId, 
        date: new Date(booking.eventDate).setHours(0, 0, 0, 0) // Normalize to start of day
      },
      { 
        status: 'frozen_auto',
        eventId: eventId,
        reason: `Confirmed Booking #${eventId}`,
        userName: booking.fromName,
        userEmail: booking.fromEmail,
        serviceName: serviceName
      },
      { upsert: true, new: true }
    );
    
    console.log(`Auto-froze date ${booking.eventDate} for vendor ${vendorId}`);
    return calendar;
  } catch (e) {
    console.error('Error auto-freezing date:', e);
    return null;
  }
};

// Function to unfreeze a date when booking is cancelled
export const autoUnfreezeDate = async (vendorId, eventId) => {
  try {
    const calendar = await VendorCalendar.findOneAndDelete({
      vendorId: vendorId,
      eventId: eventId,
      status: 'frozen_auto'
    });
    
    if (calendar) {
      console.log(`Auto-unfroze date for vendor ${vendorId} booking ${eventId}`);
    }
    
    return calendar;
  } catch (e) {
    console.error('Error auto-unfreezing date:', e);
    return null;
  }
};

// ============ EXPENSE ENDPOINTS ============

// GET /api/vendor/expenses - Get all expenses for logged-in vendor
router.get("/vendor/expenses", verifyVendor, async (req, res) => {
  try {
    const expenses = await Expense.find({ vendorId: req.vendorId })
      .populate('bookingId', 'fromName fromEmail eventDate vendorServiceId')
      .sort({ createdAt: -1 });
    
    res.json({ expenses });
  } catch (e) {
    console.error('Error fetching expenses:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/vendor/expenses - Create a new expense
router.post("/vendor/expenses", verifyVendor, async (req, res) => {
  try {
    const { bookingId, title, amount, category, expenseDate, description, receiptUrl } = req.body;
    
    const expense = await Expense.create({
      vendorId: req.vendorId,
      bookingId: bookingId || null,
      title,
      amount,
      category,
      expenseDate: new Date(expenseDate),
      description,
      receiptUrl
    });
    
    res.status(201).json({ expense, message: "Expense created successfully" });
  } catch (e) {
    console.error('Error creating expense:', e);
    res.status(400).json({ message: e.message || "Server error" });
  }
});

// GET /api/vendor/expenses/:id - Get a specific expense
router.get("/vendor/expenses/:id", verifyVendor, async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      vendorId: req.vendorId
    })
      .populate('bookingId', 'fromName fromEmail eventDate vendorServiceId');
    
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    
    res.json({ expense });
  } catch (e) {
    console.error('Error fetching expense:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/vendor/expenses/:id - Update an expense
router.put("/vendor/expenses/:id", verifyVendor, async (req, res) => {
  try {
    const { title, amount, category, expenseDate, description, receiptUrl } = req.body;
    
    const expense = await Expense.findOneAndUpdate(
      { _id: req.params.id, vendorId: req.vendorId },
      {
        title,
        amount,
        category,
        expenseDate: expenseDate ? new Date(expenseDate) : undefined,
        description,
        receiptUrl
      },
      { new: true }
    );
    
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    
    res.json({ expense, message: "Expense updated successfully" });
  } catch (e) {
    console.error('Error updating expense:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/vendor/expenses/:id - Delete an expense
router.delete("/vendor/expenses/:id", verifyVendor, async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      vendorId: req.vendorId
    });
    
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    
    res.json({ message: "Expense deleted successfully" });
  } catch (e) {
    console.error('Error deleting expense:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// ============ MESSAGE ENDPOINTS ============

// POST /api/messages - Send a message
router.post("/messages", verifyUser, async (req, res) => {
  try {
    const { receiverId, message, senderType = 'user' } = req.body;
    const senderId = req.userId;
    
    const newMessage = await Message.create({
      senderId,
      senderType,
      receiverId,
      receiverType: 'vendor',
      message
    });
    
    res.status(201).json({ message: newMessage });
  } catch (e) {
    console.error('Error creating message:', e);
    res.status(400).json({ message: e.message || "Server error" });
  }
});

// POST /api/vendor/messages - Vendor sends a message (from vendor dashboard)
router.post("/vendor/messages", verifyVendor, async (req, res) => {
  try {
    const { receiverId, message, senderType = 'vendor' } = req.body;
    const senderId = req.vendorId;
    
    const newMessage = await Message.create({
      senderId,
      senderType,
      receiverId,
      receiverType: 'user',
      message
    });
    
    res.status(201).json({ message: newMessage });
  } catch (e) {
    console.error('Error creating message:', e);
    res.status(400).json({ message: e.message || "Server error" });
  }
});

// GET /api/messages/:userId/:vendorId - Get conversation between user and vendor
router.get("/messages/:userId/:vendorId", async (req, res) => {
  try {
    const { userId, vendorId } = req.params;
    
    // Convert to ObjectId for proper comparison
    const messages = await Message.find({
      $or: [
        { 
          senderId: new mongoose.Types.ObjectId(userId), 
          receiverId: new mongoose.Types.ObjectId(vendorId),
          senderType: 'user',
          receiverType: 'vendor'
        },
        { 
          senderId: new mongoose.Types.ObjectId(vendorId), 
          receiverId: new mongoose.Types.ObjectId(userId),
          senderType: 'vendor',
          receiverType: 'user'
        }
      ]
    })
      .sort({ createdAt: 1 });
    
    res.json({ messages });
  } catch (e) {
    console.error('Error fetching messages:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/vendor/conversations - Get all conversations for a vendor
router.get("/vendor/conversations", verifyVendor, async (req, res) => {
  try {
    // Convert vendorId to ObjectId for proper comparison
    const vendorObjectId = new mongoose.Types.ObjectId(req.vendorId);
    
    console.log('Fetching conversations for vendor:', req.vendorId, 'as ObjectId:', vendorObjectId);
    
    const conversations = await Message.aggregate([
      {
        $match: {
          $or: [
            { senderId: vendorObjectId, senderType: 'vendor' },
            { receiverId: vendorObjectId, receiverType: 'vendor' }
          ]
        }
      },
      {
        $sort: { createdAt: -1 }
      },
      {
        $group: {
          _id: {
            $cond: [
              { $eq: ['$senderId', vendorObjectId] },
              '$receiverId',
              '$senderId'
            ]
          },
          lastMessage: { $first: '$$ROOT' },
          unreadCount: {
            $sum: {
              $cond: [
                { $and: [{ $eq: ['$receiverId', vendorObjectId] }, { $eq: ['$isRead', false] }] },
                1,
                0
              ]
            }
          }
        }
      }
    ]);
    
    console.log('Found conversations:', conversations.length);
    
    // Populate user names for each conversation
    for (let conv of conversations) {
      const user = await User.findById(conv._id);
      conv.userName = user ? user.name : 'Unknown';
    }
    
    res.json({ conversations });
  } catch (e) {
    console.error('Error fetching conversations:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/messages/:messageId/read - Mark message as read
router.put("/messages/:messageId/read", async (req, res) => {
  try {
    const message = await Message.findByIdAndUpdate(
      req.params.messageId,
      { isRead: true },
      { new: true }
    );
    
    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }
    
    res.json({ message });
  } catch (e) {
    console.error('Error marking message as read:', e);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
