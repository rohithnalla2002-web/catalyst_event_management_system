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
import PayoutMethod from "../models/PayoutMethod.js";
import Ticket from "../models/Ticket.js";
import ScheduledCall from "../models/ScheduledCall.js";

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

// GET /api/vendor/notifications - Get all notifications for vendor (pending bookings, unread messages, recent payments)
router.get("/vendor/notifications", verifyVendor, async (req, res) => {
  try {
    const vendorId = req.vendorId;
    
    // Get pending booking requests
    const pendingBookings = await VendorOrder.find({ 
      vendorId: vendorId,
      status: 'pending',
      type: 'booking'
    })
      .populate('userId', 'name email mobile')
      .populate('vendorServiceId', 'name type price')
      .sort({ createdAt: -1 })
      .limit(10);
    
    // Get unread messages sent to vendor
    const unreadMessages = await Message.find({
      receiverId: vendorId,
      receiverType: 'vendor',
      isRead: false
    })
      .populate('senderId', 'name email mobile')
      .sort({ createdAt: -1 })
      .limit(10);
    
    // Get recent payments (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const vendorBookings = await VendorOrder.find({ vendorId: vendorId });
    const bookingIds = vendorBookings.map(booking => booking._id);
    
    const recentPayments = await Payment.find({
      bookingId: { $in: bookingIds },
      createdAt: { $gte: sevenDaysAgo }
    })
      .populate('userId', 'name email mobile')
      .populate({
        path: 'bookingId',
        populate: {
          path: 'vendorServiceId',
          select: 'name type'
        }
      })
      .sort({ createdAt: -1 })
      .limit(10);
    
    // Format notifications
    const notifications = [];
    
    // Add pending bookings
    pendingBookings.forEach(booking => {
      notifications.push({
        id: booking._id,
        type: 'booking',
        title: 'New Booking Request',
        message: `${booking.fromName} requested booking for ${booking.vendorServiceId?.name || 'service'}`,
        data: {
          bookingId: booking._id,
          userName: booking.fromName,
          serviceName: booking.vendorServiceId?.name,
          eventDate: booking.eventDate,
          status: booking.status
        },
        createdAt: booking.createdAt,
        isRead: false // Track read status separately
      });
    });
    
    // Add unread messages
    unreadMessages.forEach(msg => {
      notifications.push({
        id: msg._id,
        type: 'message',
        title: 'New Message',
        message: msg.message.substring(0, 100) + (msg.message.length > 100 ? '...' : ''),
        data: {
          messageId: msg._id,
          senderName: msg.senderId?.name || 'User',
          senderId: msg.senderId?._id || msg.senderId
        },
        createdAt: msg.createdAt,
        isRead: msg.isRead
      });
    });
    
    // Add recent payments
    recentPayments.forEach(payment => {
      notifications.push({
        id: payment._id,
        type: 'payment',
        title: 'Payment Received',
        message: `Payment of ₹${payment.amount} received from ${payment.userId?.name || 'Customer'}`,
        data: {
          paymentId: payment._id,
          amount: payment.amount,
          userName: payment.userId?.name,
          bookingId: payment.bookingId?._id,
          serviceName: payment.bookingId?.vendorServiceId?.name
        },
        createdAt: payment.createdAt,
        isRead: false // Track read status separately
      });
    });
    
    // Sort by creation date (newest first)
    notifications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    // Get unread count
    const unreadCount = notifications.filter(n => !n.isRead).length;
    
    res.json({ 
      notifications: notifications.slice(0, 20), // Limit to 20 most recent
      unreadCount,
      counts: {
        pendingBookings: pendingBookings.length,
        unreadMessages: unreadMessages.length,
        recentPayments: recentPayments.length
      }
    });
  } catch (e) {
    console.error('Error fetching vendor notifications:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/vendor/notifications/read - Mark notifications as read
router.put("/vendor/notifications/read", verifyVendor, async (req, res) => {
  try {
    const { notificationIds, type } = req.body; // type: 'all', 'booking', 'message', 'payment'
    const vendorId = req.vendorId;
    
    if (type === 'all') {
      // Mark all messages as read
      await Message.updateMany(
        { receiverId: vendorId, receiverType: 'vendor', isRead: false },
        { $set: { isRead: true } }
      );
      
      res.json({ message: "All notifications marked as read" });
    } else if (type === 'message' && notificationIds) {
      // Mark specific messages as read
      await Message.updateMany(
        { _id: { $in: notificationIds }, receiverId: vendorId, receiverType: 'vendor' },
        { $set: { isRead: true } }
      );
      
      res.json({ message: "Messages marked as read" });
    } else if (notificationIds && Array.isArray(notificationIds)) {
      // For bookings and payments, we track read status in frontend
      // But we can still return success
      res.json({ message: "Notifications marked as read" });
    } else {
      res.status(400).json({ message: "Invalid request" });
    }
  } catch (e) {
    console.error('Error marking notifications as read:', e);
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
    
    // Validate vendorId format
    if (!mongoose.Types.ObjectId.isValid(vendorId)) {
      console.error('Invalid vendorId format:', vendorId);
      return res.status(400).json({ message: "Invalid vendor ID format", calendars: [] });
    }
    
    // Convert vendorId to ObjectId for proper querying
    const vendorObjectId = new mongoose.Types.ObjectId(vendorId);
    
    const calendars = await VendorCalendar.find({ vendorId: vendorObjectId })
      .populate('eventId', 'fromName fromEmail eventDate eventType vendorServiceId')
      .sort({ date: 1 })
      .lean(); // Use lean() to get plain JavaScript objects for better date handling
    
    // Format dates consistently - ensure dates are in ISO format for frontend
    const formattedCalendars = calendars.map(cal => ({
      ...cal,
      date: cal.date ? new Date(cal.date).toISOString() : null,
      // Ensure status is present
      status: cal.status || 'available'
    }));
    
    console.log(`Fetched ${formattedCalendars.length} calendar entries for vendor ${vendorId}`);
    
    res.json({ calendars: formattedCalendars });
  } catch (e) {
    console.error('Error fetching vendor calendar:', e);
    res.status(500).json({ message: "Server error", calendars: [] });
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

// ============ GENERAL LEDGER ENDPOINTS ============

// GET /api/vendor/general-ledger - Get general ledger data (credits and debits)
router.get("/vendor/general-ledger", verifyVendor, async (req, res) => {
  try {
    const { serviceFilter, fromDate, toDate } = req.query;
    
    // Build date filter for payments (use createdAt)
    const paymentDateFilter = {};
    if (fromDate || toDate) {
      paymentDateFilter.createdAt = {};
      if (fromDate) {
        paymentDateFilter.createdAt.$gte = new Date(fromDate);
      }
      if (toDate) {
        const to = new Date(toDate);
        to.setHours(23, 59, 59, 999); // End of day
        paymentDateFilter.createdAt.$lte = to;
      }
    }
    
    // Build date filter for expenses (use expenseDate)
    const expenseDateFilter = {};
    if (fromDate || toDate) {
      expenseDateFilter.expenseDate = {};
      if (fromDate) {
        expenseDateFilter.expenseDate.$gte = new Date(fromDate);
      }
      if (toDate) {
        const to = new Date(toDate);
        to.setHours(23, 59, 59, 999); // End of day
        expenseDateFilter.expenseDate.$lte = to;
      }
    }
    
    // Get all bookings for this vendor to filter payments
    const vendorBookings = await VendorOrder.find({ vendorId: req.vendorId })
      .populate('vendorServiceId', 'name type');
    
    const bookingIds = vendorBookings.map(booking => booking._id);
    
    // Build payment query
    let paymentQuery = {
      $or: [
        { bookingId: { $in: bookingIds } }
      ],
      paymentStatus: 'Successful' // Only successful payments count as credits
    };
    
    if (Object.keys(paymentDateFilter).length > 0) {
      paymentQuery = { ...paymentQuery, ...paymentDateFilter };
    }
    
    // Fetch payments (credits)
    const payments = await Payment.find(paymentQuery)
      .populate('userId', 'name email')
      .populate({
        path: 'bookingId',
        populate: {
          path: 'vendorServiceId',
          select: 'name type'
        }
      })
      .sort({ createdAt: -1 });
    
    // Build expense query (debits)
    let expenseQuery = {
      vendorId: req.vendorId
    };
    
    if (Object.keys(expenseDateFilter).length > 0) {
      expenseQuery = { ...expenseQuery, ...expenseDateFilter };
    }
    
    // Fetch expenses (debits)
    let expenses = await Expense.find(expenseQuery)
      .populate('bookingId', 'fromName eventDate vendorServiceId')
      .sort({ createdAt: -1 });
    
    // Filter by service if specified
    let filteredCredits = payments;
    let filteredDebits = expenses;
    
    if (serviceFilter && serviceFilter !== 'all') {
      // For credits, filter by service name in booking's vendorServiceId
      filteredCredits = payments.filter(payment => {
        const service = payment.bookingId?.vendorServiceId;
        return service && (service.name === serviceFilter || service.type === serviceFilter);
      });
      
      // For debits, filter by category (assuming category maps to service)
      filteredDebits = expenses.filter(expense => {
        return expense.category === serviceFilter;
      });
    }
    
    // Format credits
    const credits = filteredCredits.map(payment => ({
      id: payment._id,
      date: payment.createdAt,
      description: payment.notes || `Payment for ${payment.bookingId?.vendorServiceId?.name || 'Booking'}`,
      amount: payment.amount,
      service: payment.bookingId?.vendorServiceId?.name || payment.bookingId?.vendorServiceId?.type || 'N/A',
      paymentType: payment.paymentType,
      paymentMode: payment.paymentMode
    }));
    
    // Format debits
    const debits = filteredDebits.map(expense => ({
      id: expense._id,
      date: expense.expenseDate || expense.createdAt,
      description: expense.title || expense.description || 'Expense',
      amount: expense.amount,
      service: expense.category || 'N/A',
      category: expense.category
    }));
    
    // Calculate totals
    const totalCredits = credits.reduce((sum, item) => sum + (item.amount || 0), 0);
    const totalDebits = debits.reduce((sum, item) => sum + (item.amount || 0), 0);
    const profit = totalCredits - totalDebits;
    
    // Calculate statistics for summary cards (without filters for comparison)
    const allPayments = await Payment.find({
      $or: [
        { bookingId: { $in: bookingIds } }
      ],
      paymentStatus: 'Successful'
    });
    
    const allExpenses = await Expense.find({ vendorId: req.vendorId });
    
    const totalRevenue = allPayments.reduce((sum, p) => sum + (p.amount || 0), 0);
    const totalExpenditure = allExpenses.reduce((sum, e) => sum + (e.amount || 0), 0);
    const netProfit = totalRevenue - totalExpenditure;
    
    // Calculate month-over-month comparison (simplified - can be enhanced)
    const currentMonth = new Date();
    currentMonth.setDate(1);
    currentMonth.setHours(0, 0, 0, 0);
    
    const lastMonth = new Date(currentMonth);
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    
    const currentMonthPayments = allPayments.filter(p => new Date(p.createdAt) >= currentMonth);
    const lastMonthPayments = allPayments.filter(p => {
      const date = new Date(p.createdAt);
      return date >= lastMonth && date < currentMonth;
    });
    
    const currentMonthExpenses = allExpenses.filter(e => {
      const date = new Date(e.expenseDate || e.createdAt);
      return date >= currentMonth;
    });
    const lastMonthExpenses = allExpenses.filter(e => {
      const date = new Date(e.expenseDate || e.createdAt);
      return date >= lastMonth && date < currentMonth;
    });
    
    const currentRevenue = currentMonthPayments.reduce((sum, p) => sum + (p.amount || 0), 0);
    const lastRevenue = lastMonthPayments.reduce((sum, p) => sum + (p.amount || 0), 0);
    const revenueTrend = lastRevenue > 0 ? ((currentRevenue - lastRevenue) / lastRevenue * 100).toFixed(1) : 0;
    
    const currentExpenditure = currentMonthExpenses.reduce((sum, e) => sum + (e.amount || 0), 0);
    const lastExpenditure = lastMonthExpenses.reduce((sum, e) => sum + (e.amount || 0), 0);
    const expenditureTrend = lastExpenditure > 0 ? ((currentExpenditure - lastExpenditure) / lastExpenditure * 100).toFixed(1) : 0;
    
    const currentProfit = currentRevenue - currentExpenditure;
    const lastProfit = lastRevenue - lastExpenditure;
    const profitTrend = lastProfit !== 0 ? ((currentProfit - lastProfit) / Math.abs(lastProfit) * 100).toFixed(1) : 0;
    
    res.json({
      credits,
      debits,
      totals: {
        credits: totalCredits,
        debits: totalDebits,
        profit
      },
      summary: {
        totalRevenue,
        totalExpenditure,
        netProfit,
        revenueTrend: revenueTrend > 0 ? `+${revenueTrend}%` : `${revenueTrend}%`,
        expenditureTrend: expenditureTrend > 0 ? `+${expenditureTrend}%` : `${expenditureTrend}%`,
        profitTrend: profitTrend > 0 ? `+${profitTrend}%` : `${profitTrend}%`
      }
    });
  } catch (e) {
    console.error('Error fetching general ledger:', e);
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

// ============ PAYOUT METHOD ENDPOINTS ============

// GET /api/payout-methods - Get all payout methods for the logged-in vendor
router.get("/payout-methods", verifyVendor, async (req, res) => {
  try {
    const payoutMethods = await PayoutMethod.find({ vendorId: req.vendorId })
      .sort({ createdAt: -1 });
    res.json({ payoutMethods });
  } catch (e) {
    console.error('Error fetching payout methods:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/payout-methods - Create a new payout method
router.post("/payout-methods", verifyVendor, async (req, res) => {
  try {
    const { type, label, details } = req.body;
    
    if (!type || !label || !details) {
      return res.status(400).json({ message: "Type, label, and details are required" });
    }
    
    const payoutMethod = await PayoutMethod.create({
      vendorId: req.vendorId,
      type,
      label,
      details
    });
    
    res.status(201).json({ payoutMethod, message: "Payout method added successfully" });
  } catch (e) {
    console.error('Error creating payout method:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/payout-methods/:id - Delete a payout method
router.delete("/payout-methods/:id", verifyVendor, async (req, res) => {
  try {
    const payoutMethod = await PayoutMethod.findOne({
      _id: req.params.id,
      vendorId: req.vendorId
    });
    
    if (!payoutMethod) {
      return res.status(404).json({ message: "Payout method not found" });
    }
    
    await PayoutMethod.findByIdAndDelete(req.params.id);
    res.json({ message: "Payout method deleted successfully" });
  } catch (e) {
    console.error('Error deleting payout method:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/payout-methods/vendor/:vendorId - Get payout methods for a specific vendor (public endpoint for users)
router.get("/payout-methods/vendor/:vendorId", async (req, res) => {
  try {
    const payoutMethods = await PayoutMethod.find({ vendorId: req.params.vendorId })
      .sort({ createdAt: -1 });
    res.json({ payoutMethods });
  } catch (e) {
    console.error('Error fetching vendor payout methods:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// ============ TICKET ENDPOINTS ============

// GET /api/tickets - Get all tickets for the logged-in vendor
router.get("/tickets", verifyVendor, async (req, res) => {
  try {
    const tickets = await Ticket.find({ vendorId: req.vendorId })
      .sort({ createdAt: -1 });
    res.json({ tickets });
  } catch (e) {
    console.error('Error fetching tickets:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/tickets - Create a new ticket
router.post("/tickets", verifyVendor, async (req, res) => {
  try {
    const { title, description, priority, email, attachment } = req.body;
    
    if (!title || !description) {
      return res.status(400).json({ message: "Title and description are required" });
    }
    
    const ticket = await Ticket.create({
      vendorId: req.vendorId,
      title,
      description,
      priority: priority || 'Normal',
      email,
      attachment,
      status: 'Open'
    });
    
    res.status(201).json({ ticket, message: "Ticket created successfully" });
  } catch (e) {
    console.error('Error creating ticket:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/tickets/:id - Update ticket (e.g., close ticket)
router.put("/tickets/:id", verifyVendor, async (req, res) => {
  try {
    const { status, ...otherUpdates } = req.body;
    
    const ticket = await Ticket.findOne({
      _id: req.params.id,
      vendorId: req.vendorId
    });
    
    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }
    
    // Update ticket
    if (status) ticket.status = status;
    Object.assign(ticket, otherUpdates);
    await ticket.save();
    
    res.json({ ticket, message: "Ticket updated successfully" });
  } catch (e) {
    console.error('Error updating ticket:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/tickets/:id - Get a specific ticket
router.get("/tickets/:id", verifyVendor, async (req, res) => {
  try {
    const ticket = await Ticket.findOne({
      _id: req.params.id,
      vendorId: req.vendorId
    });
    
    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }
    
    res.json({ ticket });
  } catch (e) {
    console.error('Error fetching ticket:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// ============ SCHEDULED CALL ENDPOINTS ============

// POST /api/scheduled-calls - Schedule a call request
router.post("/scheduled-calls", verifyVendor, async (req, res) => {
  try {
    // Get vendor details
    const vendor = await Vendor.findById(req.vendorId);
    if (!vendor) {
      return res.status(404).json({ message: "Vendor not found" });
    }

    // Check if there's already a pending call request
    const existingPendingCall = await ScheduledCall.findOne({
      vendorId: req.vendorId,
      status: 'Pending'
    });

    if (existingPendingCall) {
      return res.status(400).json({ 
        message: "You already have a pending call request. Please wait for our team to contact you." 
      });
    }

    const scheduledCall = await ScheduledCall.create({
      vendorId: req.vendorId,
      vendorName: vendor.businessName || vendor.contactName,
      vendorEmail: vendor.email,
      vendorPhone: vendor.phone,
      status: 'Pending',
      requestedAt: new Date()
    });

    res.status(201).json({ 
      scheduledCall, 
      message: "Call request scheduled successfully. Our team will contact you within 4-5 hours." 
    });
  } catch (e) {
    console.error('Error scheduling call:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/scheduled-calls - Get all scheduled calls for the logged-in vendor
router.get("/scheduled-calls", verifyVendor, async (req, res) => {
  try {
    const scheduledCalls = await ScheduledCall.find({ vendorId: req.vendorId })
      .sort({ requestedAt: -1 })
      .populate('adminId', 'name email');
    
    res.json({ scheduledCalls });
  } catch (e) {
    console.error('Error fetching scheduled calls:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/scheduled-calls/:id - Get a specific scheduled call
router.get("/scheduled-calls/:id", verifyVendor, async (req, res) => {
  try {
    const scheduledCall = await ScheduledCall.findOne({
      _id: req.params.id,
      vendorId: req.vendorId
    }).populate('adminId', 'name email');
    
    if (!scheduledCall) {
      return res.status(404).json({ message: "Scheduled call not found" });
    }
    
    res.json({ scheduledCall });
  } catch (e) {
    console.error('Error fetching scheduled call:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// ============ SERVICE PERFORMANCE ENDPOINTS ============

// GET /api/analytics - Get comprehensive analytics data
router.get("/analytics", verifyVendor, async (req, res) => {
  try {
    const { dateFilter = '30', period = '6months' } = req.query;
    
    // Calculate date ranges
    const now = new Date();
    const daysBack = parseInt(dateFilter);
    const startDate = new Date(now);
    startDate.setDate(startDate.getDate() - daysBack);
    
    // Get all bookings
    const bookings = await VendorOrder.find({ vendorId: req.vendorId })
      .populate('vendorServiceId');
    
    // Get all payments
    const bookingIds = bookings.map(b => b._id);
    const payments = await Payment.find({ bookingId: { $in: bookingIds } });
    
    // Get all expenses
    const expenses = await Expense.find({ vendorId: req.vendorId });
    
    // Get all services
    const services = await VendorService.find({ vendorId: req.vendorId });
    
    // Calculate financial summary
    const totalEarnings = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
    
    // Pending payouts (confirmed bookings not yet paid)
    const pendingPayouts = bookings
      .filter(b => (b.status === 'confirmed' || b.status === 'accepted'))
      .reduce((sum, b) => {
        const bookingPayments = payments.filter(p => 
          p.bookingId && p.bookingId.toString() === b._id.toString()
        );
        const paid = bookingPayments.reduce((s, p) => s + (p.amount || 0), 0);
        const total = b.totalAmount || b.vendorServiceId?.price || 0;
        return sum + Math.max(0, total - paid);
      }, 0);
    
    const amountsReceived = totalEarnings;
    const totalSpendings = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
    const profits = totalEarnings - totalSpendings;
    
    // Month comparison
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
    
    const currentMonthEarnings = payments
      .filter(p => new Date(p.createdAt) >= currentMonthStart)
      .reduce((sum, p) => sum + (p.amount || 0), 0);
    const lastMonthEarnings = payments
      .filter(p => new Date(p.createdAt) >= lastMonthStart && new Date(p.createdAt) <= lastMonthEnd)
      .reduce((sum, p) => sum + (p.amount || 0), 0);
    const earningsChange = lastMonthEarnings > 0 
      ? ((currentMonthEarnings - lastMonthEarnings) / lastMonthEarnings * 100)
      : 0;
    
    // Booking stats
    const totalServices = services.length;
    const pendingBookings = bookings.filter(b => b.status === 'pending').length;
    const confirmedBookings = bookings.filter(b => b.status === 'confirmed' || b.status === 'accepted').length;
    
    // Calculate new services this month
    const currentMonthServices = services.filter(s => new Date(s.createdAt) >= currentMonthStart).length;
    
    // Calculate new bookings
    const weekAgo = new Date(now);
    weekAgo.setDate(weekAgo.getDate() - 7);
    const newBookingsThisWeek = bookings.filter(b => new Date(b.createdAt) >= weekAgo && b.status === 'pending').length;
    const newBookingsThisMonth = bookings.filter(b => new Date(b.createdAt) >= currentMonthStart && 
      (b.status === 'confirmed' || b.status === 'accepted')).length;
    
    // Revenue trends - last 6 months
    const revenueData = [];
    const revenueLabels = [];
    for (let i = 5; i >= 0; i--) {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
      const monthRevenue = payments
        .filter(p => {
          const paymentDate = new Date(p.createdAt);
          return paymentDate >= monthDate && paymentDate <= monthEnd;
        })
        .reduce((sum, p) => sum + (p.amount || 0), 0);
      
      revenueData.push(monthRevenue);
      revenueLabels.push(monthDate.toLocaleDateString('en-US', { month: 'short' }));
    }
    
    // Bookings trends - weekly for current month
    const bookingsWeeklyData = [];
    const bookingsWeeklyLabels = [];
    const bookingsWeeklyLastMonthData = [];
    
    // Current month weeks
    for (let week = 0; week < 4; week++) {
      const weekStart = new Date(now.getFullYear(), now.getMonth(), week * 7 + 1);
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekEnd.getDate() + 6);
      
      const weekBookings = bookings.filter(b => {
        const bookingDate = new Date(b.createdAt);
        return bookingDate >= weekStart && bookingDate <= weekEnd;
      }).length;
      
      bookingsWeeklyData.push(weekBookings);
      bookingsWeeklyLabels.push(`Week ${week + 1}`);
      
      // Last month same week
      const lastMonthWeekStart = new Date(now.getFullYear(), now.getMonth() - 1, week * 7 + 1);
      const lastMonthWeekEnd = new Date(lastMonthWeekStart);
      lastMonthWeekEnd.setDate(lastMonthWeekEnd.getDate() + 6);
      
      const lastMonthWeekBookings = bookings.filter(b => {
        const bookingDate = new Date(b.createdAt);
        return bookingDate >= lastMonthWeekStart && bookingDate <= lastMonthWeekEnd;
      }).length;
      
      bookingsWeeklyLastMonthData.push(lastMonthWeekBookings);
    }
    
    // Service performance data
    const serviceMap = new Map();
    bookings.forEach(booking => {
      const serviceId = booking.vendorServiceId?._id || booking.vendorServiceId;
      const serviceName = booking.vendorServiceId?.name || 'Unknown Service';
      
      if (!serviceMap.has(serviceId)) {
        serviceMap.set(serviceId, {
          serviceId,
          name: serviceName,
          bookings: 0,
          revenue: 0,
          profit: 0
        });
      }
      
      const service = serviceMap.get(serviceId);
      service.bookings++;
      
      const bookingPayments = payments.filter(p => 
        p.bookingId && p.bookingId.toString() === booking._id.toString()
      );
      const bookingRevenue = bookingPayments.reduce((sum, p) => sum + (p.amount || 0), 0);
      service.revenue += bookingRevenue;
      service.profit += bookingRevenue * 0.7; // 70% profit margin estimate
    });
    
    const servicePerformance = Array.from(serviceMap.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 4);
    
    const servicePerformanceChartData = {
      labels: servicePerformance.map(s => s.name),
      data: servicePerformance.map(s => s.revenue),
      colors: ['#1E88E5', '#5BAEFF', '#D0E9FF', '#115293']
    };
    
    res.json({
      summary: {
        totalEarnings: totalEarnings.toFixed(2),
        pendingPayouts: pendingPayouts.toFixed(2),
        amountsReceived: amountsReceived.toFixed(2),
        spendings: totalSpendings.toFixed(2),
        profits: profits.toFixed(2),
        earningsChange: earningsChange.toFixed(1)
      },
      bookingStats: {
        totalServices,
        currentMonthServices,
        pendingBookings,
        newBookingsThisWeek,
        confirmedBookings,
        newBookingsThisMonth
      },
      revenueTrends: {
        labels: revenueLabels,
        data: revenueData
      },
      bookingsTrends: {
        labels: bookingsWeeklyLabels,
        thisMonth: bookingsWeeklyData,
        lastMonth: bookingsWeeklyLastMonthData
      },
      servicePerformance: servicePerformance,
      servicePerformanceChart: servicePerformanceChartData
    });
  } catch (e) {
    console.error('Error fetching analytics:', e);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/service-performance - Get service performance analytics
router.get("/service-performance", verifyVendor, async (req, res) => {
  try {
    // Get all bookings for this vendor
    const bookings = await VendorOrder.find({ vendorId: req.vendorId })
      .populate('vendorServiceId');

    // Get all payments for this vendor's bookings
    const bookingIds = bookings.map(b => b._id);
    const payments = await Payment.find({ bookingId: { $in: bookingIds } });

    // Get current month and last month for comparison
    const now = new Date();
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);

    // Calculate totals
    const totalRevenue = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
    const currentMonthRevenue = payments
      .filter(p => new Date(p.createdAt) >= currentMonthStart)
      .reduce((sum, p) => sum + (p.amount || 0), 0);
    const lastMonthRevenue = payments
      .filter(p => new Date(p.createdAt) >= lastMonthStart && new Date(p.createdAt) <= lastMonthEnd)
      .reduce((sum, p) => sum + (p.amount || 0), 0);
    const revenueChange = lastMonthRevenue > 0 
      ? ((currentMonthRevenue - lastMonthRevenue) / lastMonthRevenue * 100).toFixed(1)
      : 0;

    const totalBookings = bookings.length;
    const currentMonthBookings = bookings.filter(b => new Date(b.createdAt) >= currentMonthStart).length;
    const lastMonthBookings = bookings.filter(b => 
      new Date(b.createdAt) >= lastMonthStart && new Date(b.createdAt) <= lastMonthEnd
    ).length;
    const bookingsChange = lastMonthBookings > 0
      ? ((currentMonthBookings - lastMonthBookings) / lastMonthBookings * 100).toFixed(1)
      : 0;

    const avgOrderValue = totalBookings > 0 ? totalRevenue / totalBookings : 0;
    
    const confirmedBookings = bookings.filter(b => b.status === 'confirmed' || b.status === 'accepted').length;
    const conversionRate = totalBookings > 0 ? (confirmedBookings / totalBookings * 100).toFixed(1) : 0;
    const previousConversionRate = 70; // This can be calculated from historical data
    const conversionChange = ((parseFloat(conversionRate) - previousConversionRate)).toFixed(1);

    // Service-wise performance
    const serviceMap = new Map();
    
    bookings.forEach(booking => {
      const serviceId = booking.vendorServiceId?._id || booking.vendorServiceId;
      const serviceName = booking.vendorServiceId?.name || 'Unknown Service';
      const serviceType = booking.vendorServiceId?.type || 'Other';
      
      if (!serviceMap.has(serviceId)) {
        serviceMap.set(serviceId, {
          serviceId,
          name: serviceName,
          type: serviceType,
          bookings: 0,
          revenue: 0,
          profit: 0
        });
      }
      
      const service = serviceMap.get(serviceId);
      service.bookings++;
      
      // Calculate revenue from payments for this booking
      const bookingPayments = payments.filter(p => 
        p.bookingId && p.bookingId.toString() === booking._id.toString()
      );
      const bookingRevenue = bookingPayments.reduce((sum, p) => sum + (p.amount || 0), 0);
      service.revenue += bookingRevenue;
      
      // Estimate profit (70% of revenue as a default)
      service.profit += bookingRevenue * 0.7;
    });

    const servicePerformance = Array.from(serviceMap.values())
      .sort((a, b) => b.revenue - a.revenue);

    // Prepare chart data
    const chartData = servicePerformance.slice(0, 4).map((service, index) => {
      const colors = ['#1E88E5', '#64B5F6', '#BBDEFB', '#0D47A1', '#42A5F5', '#90CAF9'];
      return {
        ...service,
        color: colors[index % colors.length]
      };
    });

    res.json({
      summary: {
        totalRevenue: totalRevenue.toFixed(2),
        revenueChange: parseFloat(revenueChange),
        totalBookings,
        bookingsChange: parseFloat(bookingsChange),
        avgOrderValue: avgOrderValue.toFixed(2),
        conversionRate: parseFloat(conversionRate),
        conversionChange: parseFloat(conversionChange)
      },
      services: servicePerformance,
      chartData
    });
  } catch (e) {
    console.error('Error fetching service performance:', e);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
