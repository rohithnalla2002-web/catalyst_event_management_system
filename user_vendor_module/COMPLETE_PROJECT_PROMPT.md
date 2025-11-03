# Complete Event Management System - Full Feature Specification Prompt

## Project Overview
Create a comprehensive **Event Vendor Management System** - a full-stack web application that connects users with wedding/event vendors. The system includes a public-facing marketplace for users to discover and book services, a complete vendor dashboard for managing business operations, employee management, payment processing, messaging, analytics, and an AI-powered chatbot assistant.

---

## Technology Stack

### Frontend
- **Framework**: React 19.1.1 with React Scripts
- **Routing**: Custom navigation system (no React Router in dashboard, URL-based routing in main app)
- **Styling**: CSS with CSS Modules, custom CSS variables, responsive design
- **Icons**: React Icons (react-icons), Font Awesome
- **Charts**: Chart.js 4.5.1 with react-chartjs-2 5.3.0
- **State Management**: React Context API, localStorage for persistence
- **Additional Libraries**: Framer Motion 12.23.12 for animations

### Backend
- **Framework**: Node.js with Express 4.19.2
- **Database**: MongoDB with Mongoose 8.5.1
- **Authentication**: JWT (jsonwebtoken 9.0.2) with bcryptjs 2.4.3
- **File Upload**: Multer 2.0.2
- **Middleware**: CORS enabled

### Architecture
- **Client-Server**: RESTful API architecture
- **Authentication**: Token-based (JWT) with role-based access control (User/Vendor)
- **File Storage**: Local file system for uploads (receipts, documents, images)

---

## Database Schema (MongoDB Collections)

### Core Models

#### 1. User Collection
```javascript
{
  name: String (required),
  email: String (required, unique),
  mobile: String (required),
  passwordHash: String (required),
  role: String (enum: ["user"], default: "user"),
  timestamps: true
}
```

#### 2. Vendor Collection
```javascript
{
  businessName: String (required),
  contactName: String (required),
  email: String (required, unique),
  phone: String (required),
  category: String (required),
  city: String (required),
  passwordHash: String (required),
  role: String (enum: ["vendor"], default: "vendor"),
  panCard: String (URL),
  registrationDoc: String (URL),
  gstCertificate: String (URL),
  status: String (enum: ["pending", "approved", "rejected"], default: "pending"),
  timestamps: true
}
```

#### 3. VendorService Collection
```javascript
{
  vendorId: ObjectId (ref: Vendor),
  name: String (required),
  description: String,
  category: String,
  subcategory: String,
  price: Number,
  images: [String],
  location: String,
  city: String,
  features: [String],
  inclusions: [String],
  exclusions: [String],
  availability: Boolean,
  rating: Number,
  reviewCount: Number,
  timestamps: true
}
```

#### 4. VendorOrder Collection
```javascript
{
  vendorId: ObjectId (ref: Vendor),
  vendorServiceId: ObjectId (ref: VendorService),
  userId: ObjectId (ref: User),
  vendorName: String,
  fromName: String,
  fromEmail: String,
  fromPhone: String,
  message: String,
  eventType: String,
  eventDate: Date,
  eventTime: String,
  guestCount: String,
  type: String (enum: ["booking", "message"]),
  status: String (enum: ["pending", "accepted", "rejected", "completed", "cancelled"]),
  reviewDeadline: Date,
  timestamps: true
}
```

#### 5. PaymentRequest Collection
```javascript
{
  orderId: ObjectId (ref: VendorOrder),
  vendorId: ObjectId (ref: Vendor),
  userId: ObjectId (ref: User),
  amount: Number (required),
  paymentType: String (enum: ["Advance", "Installment", "Final"]),
  dueDate: Date,
  status: String (enum: ["Pending", "Paid", "Overdue"]),
  timestamps: true
}
```

#### 6. Payment Collection
```javascript
{
  bookingId: ObjectId (ref: VendorOrder),
  userId: ObjectId (ref: User),
  paymentRequestId: ObjectId (ref: PaymentRequest),
  amount: Number (required),
  paymentType: String (enum: ["Advance", "Installment", "Final"]),
  paymentMode: String (enum: ["UPI", "Bank Transfer", "Card", "Cash"]),
  paymentStatus: String (enum: ["Pending", "Successful", "Failed"], default: "Pending"),
  transactionId: String,
  notes: String,
  timestamps: true
}
```

#### 7. Expense Collection
```javascript
{
  vendorId: ObjectId (ref: Vendor),
  bookingId: ObjectId (ref: VendorOrder, optional),
  title: String (required),
  amount: Number (required),
  category: String (required),
  expenseDate: Date (required),
  description: String,
  receiptUrl: String,
  timestamps: true
}
```

#### 8. Employee Collection
```javascript
{
  vendorId: ObjectId (ref: Vendor, required),
  name: String (required),
  email: String (required),
  mobile: String (required),
  dateOfBirth: Date (required),
  address: String (required),
  city: String (required),
  state: String (required),
  pincode: String (required),
  department: String (enum: ["Management", "Catering", "Decoration", "Photography", "Music/DJ", "Transportation", "Security", "Cleaning", "Other"], required),
  position: String (required),
  hireDate: Date (required),
  salary: Number (required),
  bankAccountNumber: String (required),
  ifscCode: String (required),
  bankName: String (required),
  panNumber: String (required),
  aadharNumber: String (required),
  emergencyContactName: String (required),
  emergencyContactMobile: String (required),
  status: String (enum: ["Active", "Inactive", "Terminated"], default: "Active"),
  profilePicture: String,
  timestamps: true
}
```

#### 9. EmployeePayout Collection
```javascript
{
  employeeId: ObjectId (ref: Employee, required),
  vendorId: ObjectId (ref: Vendor, required),
  payoutPeriod: String (enum: ["Weekly", "Bi-weekly", "Monthly", "Quarterly", "Yearly"], required),
  month: Number (required, 1-12),
  year: Number (required),
  workingDays: Number (default: 0),
  leaveDays: Number (default: 0),
  totalDays: Number (required),
  baseSalary: Number (required),
  deductions: Number (default: 0),
  bonuses: Number (default: 0),
  netSalary: Number (required),
  paymentStatus: String (enum: ["Pending", "Processing", "Completed", "Failed"], default: "Pending"),
  paymentDate: Date,
  transactionId: String,
  notes: String,
  timestamps: true
}
```

#### 10. LeaveRequest Collection
```javascript
{
  employeeId: ObjectId (ref: Employee, required),
  vendorId: ObjectId (ref: Vendor, required),
  leaveType: String (enum: ["Sick Leave", "Casual Leave", "Earned Leave", "Half Day", "Other"], required),
  startDate: Date (required),
  endDate: Date (required),
  totalDays: Number (required),
  reason: String (required),
  status: String (enum: ["Pending", "Approved", "Rejected"], default: "Pending"),
  approvedBy: ObjectId (ref: Vendor),
  approvedAt: Date,
  rejectionReason: String,
  emergencyContactDuringLeave: String,
  timestamps: true
}
```

#### 11. Message Collection
```javascript
{
  senderId: ObjectId (required),
  senderType: String (enum: ["user", "vendor"], required),
  receiverId: ObjectId (required),
  receiverType: String (enum: ["user", "vendor"], required),
  message: String (required),
  orderId: ObjectId (ref: VendorOrder, optional),
  read: Boolean (default: false),
  timestamps: true
}
```

#### 12. Ticket Collection
```javascript
{
  userId: ObjectId (ref: User, optional),
  vendorId: ObjectId (ref: Vendor, optional),
  title: String (required),
  description: String (required),
  category: String,
  priority: String (enum: ["Low", "Normal", "High"]),
  status: String (enum: ["open", "in_progress", "resolved"], default: "open"),
  timestamps: true
}
```

#### 13. FAQ Collection
```javascript
{
  question: String (required),
  answer: String (required),
  category: String,
  helpfulCount: Number (default: 0),
  isActive: Boolean (default: true),
  order: Number (default: 0),
  timestamps: true
}
```

#### 14. Category Collection
```javascript
{
  name: String (required, unique),
  description: String,
  isActive: Boolean (default: true),
  timestamps: true
}
```

#### 15. Subcategory Collection
```javascript
{
  name: String (required),
  categoryName: String (required),
  description: String,
  isActive: Boolean (default: true),
  timestamps: true
}
```

#### 16. City Collection
```javascript
{
  name: String (required),
  state: String (required),
  isActive: Boolean (default: true),
  timestamps: true
}
```

#### 17. VendorCalendar Collection
```javascript
{
  vendorId: ObjectId (ref: Vendor, required),
  date: Date (required),
  availability: Boolean (default: true),
  notes: String,
  timestamps: true
}
```

#### 18. PayoutMethod Collection
```javascript
{
  vendorId: ObjectId (ref: Vendor, required),
  type: String (enum: ["Bank Account", "UPI", "PayPal", "Card"], required),
  label: String (required),
  details: String (required),
  timestamps: true
}
```

#### 19. ScheduledCall Collection
```javascript
{
  vendorId: ObjectId (ref: Vendor, required),
  userId: ObjectId (ref: User, required),
  scheduledTime: Date (required),
  status: String (enum: ["scheduled", "completed", "cancelled"], default: "scheduled"),
  notes: String,
  timestamps: true
}
```

---

## Frontend Pages & Features

### Public-Facing Pages (User Interface)

#### 1. Homepage (`App.js` - default)
**Features:**
- Hero section with search functionality
- Vendor type dropdown (Photographers, Makeup, Venues, etc.)
- City dropdown filter
- "Get Started" button to navigate to vendor listing
- Popular Searches section with trending vendor types
- Wedding Categories section with icons and navigation
- Footer with links and information
- Navbar with login/signup options

#### 2. Vendor Listing Page (`VendorListingPage.js`)
**Features:**
- Grid/List view toggle
- Filter by category, subcategory, city
- Search functionality
- Sort options (price, rating, newest)
- Vendor cards displaying:
  - Service images
  - Vendor name and location
  - Rating and review count
  - Starting price
  - Key features
  - "View Details" button
- Pagination or infinite scroll
- Responsive design for mobile/tablet/desktop

#### 3. Wedding Categories Page (`WeddingCategoriesPage.js`)
**Features:**
- Grid layout of wedding service categories
- Each category with:
  - Icon/image
  - Category name
  - Description
  - Number of vendors
  - Navigation to filtered vendor listing

#### 4. Venues Page (`venue.js` - VendorListing)
**Features:**
- Specialized vendor listing for venues
- Venue-specific filters (capacity, type, location)
- Image gallery
- Venue details preview

#### 5. Photos Page (`PhotosPage.js`)
**Features:**
- Gallery of vendor photos
- Filter by category
- Lightbox/modal view for full-size images
- Vendor attribution

#### 6. Invites Page (`InvitesPage.js`)
**Features:**
- Display wedding invitations
- Filter by style, color, design
- Preview functionality
- Details view

#### 7. Invite Detail Page (`InviteDetailPage.js`)
**Features:**
- Full details of selected invitation
- Multiple images/views
- Customization options
- Contact vendor button

#### 8. Vendor Detail Page (`VendorDetailPage.js`)
**Features:**
- Hero section with vendor images carousel
- Vendor information:
  - Business name, location
  - Rating and reviews
  - Contact information
  - Social links
- Service details:
  - Description
  - Pricing information
  - Features/inclusions
  - Availability
- Reviews and ratings section
- Booking form:
  - Event date/time picker
  - Guest count
  - Event type
  - Message field
  - "Request Booking" button
- Related services section
- Map integration (optional)

#### 9. Login Page (`LoginPage.js`)
**Features:**
- User login form (email/phone, password)
- "Vendor Login" toggle/separate form
- "Forgot Password" link
- "Sign Up" link
- Social login options (optional)
- Error handling and validation
- Redirect to dashboard after login

#### 10. Signup Page (`SignupPage.js`)
**Features:**
- User registration form:
  - Name, Email, Mobile
  - Password (with strength indicator)
  - Confirm Password
- Terms and conditions checkbox
- "Already have account?" link
- Form validation
- Success message

#### 11. Vendor Signup Page (`VendorSignupPage.js`)
**Features:**
- Business information form:
  - Business Name
  - Contact Name
  - Email, Phone
  - Category, City
  - Password
- Document uploads:
  - PAN Card
  - Registration Document
  - GST Certificate
- Form validation
- Preview of uploaded documents
- Submission and approval workflow

#### 12. My Orders Page (`MyOrders.jsx`)
**Features:**
- List of user's bookings/orders
- Filter by status (Pending, Accepted, Completed, Cancelled)
- Search functionality
- Order cards showing:
  - Service/vendor name
  - Event date
  - Status badge
  - Amount
  - "View Details" button
- Empty state message
- Responsive grid layout

#### 13. Order Detail Page (`OrderDetailPage.jsx`)
**Features:**
- Complete order information
- Service details
- Vendor contact information
- Event details (date, time, location, guest count)
- Payment information:
  - Payment requests
  - Payment history
  - Payment status
- Timeline of order status
- Actions:
  - Cancel order
  - Contact vendor
  - Make payment
  - Download invoice/receipt
- Review and rating section (if completed)

#### 14. Invoice Page (`InvoicePage.jsx`)
**Features:**
- Professional invoice layout
- Order/service details
- Billing information
- Payment breakdown
- Download as PDF button
- Print-friendly styling

#### 15. Receipt Page (`ReceiptPage.jsx`)
**Features:**
- Payment receipt layout
- Transaction details
- Payment method
- Download/Print options

#### 16. User Messaging Page (`UserMessaging.jsx`)
**Features:**
- Conversations list sidebar
- Chat interface with:
  - Message bubbles
  - Timestamps
  - Read/unread indicators
  - File attachment support
- Message input with send button
- Real-time updates (optional)
- Vendor name and avatar

#### 17. User Tickets Page (`UserTickets.jsx`)
**Features:**
- Create new support ticket form:
  - Title
  - Category (General, Payments, Booking, Technical)
  - Priority (Low, Normal, High)
  - Description
- List of user's tickets
- Status badges
- Filter by status
- Ticket details view
- Response/comment section

#### 18. Edit Profile Page (`EditProfilePage.js`)
**Features:**
- User profile form:
  - Name, Email, Mobile
  - Profile picture upload
  - Address
- Password change section
- Save button
- Success/error notifications

#### 19. Vendor Add Service Page (`VendorAddServicePage.js`)
**Features:**
- Service creation form:
  - Service name
  - Category and subcategory dropdowns
  - Description (rich text editor)
  - Price
  - Location and city
  - Features (multiple inputs)
  - Inclusions/Exclusions
  - Multiple image uploads
  - Availability toggle
- Form validation
- Preview section
- Save/Draft options

#### 20. Vendor My Services Page (`VendorMyServicesPage.js`)
**Features:**
- List of vendor's services
- Grid/List view toggle
- Edit/Delete actions
- Service status (Active/Inactive)
- Quick stats (views, bookings)
- Add new service button

#### 21. Vendor Orders Page (`VendorOrdersPage.js`)
**Features:**
- List of bookings/orders
- Filter by status
- Accept/Reject booking actions
- Order details modal
- Client contact information
- Quick actions

### Vendor Dashboard Pages (Extensive Dashboard System)

#### 22. Dashboard Overview (`Dashboard.jsx`)
**Features:**
- Statistics cards:
  - Total Services
  - Pending Bookings
  - Total Earnings
  - Active Clients
  - Trend indicators
- Revenue chart (Line chart - Chart.js)
- Booking trends chart (Bar chart)
- Recent bookings table
- Quick actions
- Calendar widget

#### 23. My Services (`Services.jsx`)
**Features:**
- Grid/List view toggle
- Service cards with:
  - Images
  - Name and description
  - Price
  - Status
  - Edit/Delete buttons
- Add new service button
- Search and filter
- Discount management:
  - Add discount modal
  - Discount type (percentage/fixed)
  - Start/End dates
  - Discount code
- Service statistics

#### 24. Bookings - Orders (`Bookings.jsx`)
**Features:**
- Filter by status (Pending, Accepted, Rejected, Completed)
- Search functionality
- Table view with:
  - Order ID
  - Client name
  - Service name
  - Event date
  - Amount
  - Status
  - Actions (View, Accept, Reject)
- Accept/Reject confirmation modals
- Status badges with colors
- Pagination

#### 25. Calendar (`Calendar.jsx`)
**Features:**
- Monthly calendar view
- Event markers on dates
- Click date to see events
- Event details sidebar:
  - Event name
  - Client information
  - Time and location
  - Service details
- Navigation (prev/next month)
- Today indicator
- Add event button

#### 26. Upcoming Events (`UpcomingEvents.jsx`)
**Features:**
- List of upcoming bookings
- Event cards with:
  - Event date and time
  - Client name
  - Service name
  - Location
  - Guest count
- Countdown timers
- Filter by date range
- "View Details" button

#### 27. Ongoing Events (`OngoingEvents.jsx`)
**Features:**
- Currently active events
- Real-time status
- Event progress indicators
- Contact client button
- Emergency actions

#### 28. Completed Events (`CompletedEvents.jsx`)
**Features:**
- Past completed events
- Client ratings and reviews
- Payment status
- Download invoice option
- Event summary

#### 29-31. Event Detail Pages
- **UpcomingEventDetail.jsx**: Full details of upcoming event
- **OngoingEventDetail.jsx**: Live event management
- **CompletedEventDetail.jsx**: Event summary and feedback

#### 32. Payments & Transactions (`Payments.jsx`)
**Features:**
- Revenue statistics:
  - Total revenue
  - This month revenue
  - Pending payments
- Revenue chart (Line/Bar)
- Payment history table:
  - Date
  - Client name
  - Amount
  - Payment type
  - Status
  - Transaction ID
- Filter by date range, status
- Export functionality

#### 33. Payments Client (`PaymentsClient.jsx`)
**Features:**
- Payment requests list
- Create payment request:
  - Amount
  - Payment type (Advance, Installment, Final)
  - Due date
  - Description
- Payment history for specific booking
- Status tracking

#### 34. Expenses (`Expenses.jsx`)
**Features:**
- Statistics cards:
  - Total expenses this month
  - Total expense records
  - Average monthly expense
- Add expense form:
  - Title
  - Amount
  - Category
  - Date
  - Description
  - Receipt upload
  - Booking ID (optional)
- Expense list/table:
  - Date
  - Title
  - Category
  - Amount
  - Status
- Filter by category, date range
- Expense trends chart

#### 35. Subscriptions (`Subscription.jsx`)
**Features:**
- Current plan display
- Plan features list
- Upgrade/Downgrade options
- Billing history
- Payment method management
- Renewal date

#### 36. Payout Settings (`PayoutSettings.jsx`)
**Features:**
- List of payment methods:
  - Bank Account
  - UPI
  - PayPal
  - Card
- Add new payment method form
- Edit/Delete payment methods
- Set default payment method
- Payment method details display

#### 37. Analytics - Overall Performance (`Analytics.jsx`)
**Features:**
- Key metrics dashboard:
  - Revenue trends
  - Booking trends
  - Client acquisition
  - Service performance
- Multiple charts (Line, Bar, Doughnut)
- Date range selector
- Export reports
- Comparison periods

#### 38. Service Performance (`ServicePerformance.jsx`)
**Features:**
- Per-service analytics
- Doughnut chart for service distribution
- Bar chart for top services
- Revenue by service
- Booking count by service
- Service ranking

#### 39. Feedback Analysis (`FeedbackAnalysis.jsx`)
**Features:**
- Rating distribution chart
- Average rating display
- Reviews list with:
  - Rating
  - Review text
  - Client name
  - Date
- Filter by rating
- Response to reviews

#### 40. General Ledger (`GeneralLedger.jsx`)
**Features:**
- Complete transaction history
- Income vs Expenses
- Balance sheet view
- Filter by date, type
- Export to CSV/Excel
- Search functionality

#### 41. Event Ledger (`EventLedger.jsx`)
**Features:**
- Event-specific financial tracking
- Revenue per event
- Expenses per event
- Profit/loss per event
- Event-wise summary

#### 42. Messaging (`Messaging.jsx`)
**Features:**
- Conversations list
- Chat interface:
  - Message bubbles
  - Timestamps
  - File attachments
  - Typing indicators
- Search conversations
- Mark as read/unread
- Send message functionality

#### 43. Contact Support (`Contact.jsx`)
**Features:**
- Contact form:
  - Name, Email, Subject
  - Message
  - Priority
- Support information:
  - Email
  - Phone
  - Address
  - Business hours
- FAQ quick links

#### 44. FAQ (`FAQ.jsx`)
**Features:**
- Accordion-style FAQ list
- Categories filter
- Search functionality
- "Helpful" voting buttons
- Expandable answers

#### 45. Guide (`Guide.jsx`)
**Features:**
- Step-by-step guides with:
  - Icons
  - Titles
  - Descriptions
  - Visual aids
- Guide categories:
  - Accepting orders
  - Adding expenses
  - Adding services
  - Downloading invoices
  - Managing calendar
  - Messaging clients
  - Requesting money
  - Viewing payments

#### 46. Support Tickets (`Tickets.jsx`)
**Features:**
- Create ticket form
- List of tickets with status
- Filter by status/category
- Ticket detail view
- Response/comment section
- Priority indicators
- Resolution tracking

### Employee Management System

#### 47. Add Employee (`AddEmployee.jsx`)
**Features:**
- Comprehensive employee onboarding form with sections:
  - **Personal Information:**
    - Full Name, Email, Mobile, Date of Birth
  - **Address Information:**
    - Street Address, City, State, Pincode
  - **Employment Information:**
    - Department (dropdown: Management, Catering, Decoration, Photography, Music/DJ, Transportation, Security, Cleaning, Other)
    - Position, Hire Date, Monthly Salary, Status
  - **Bank Information:**
    - Bank Name, Account Number, IFSC Code
  - **Documentation:**
    - PAN Number, Aadhar Number
  - **Emergency Contact:**
    - Contact Name, Contact Mobile
- Form validation for all required fields
- Success message and navigation to employee list
- Professional styling with section headers and icons

#### 48. My Employees (`MyEmployees.jsx`)
**Features:**
- Statistics cards:
  - Total Employees
  - Active Employees
  - Inactive Employees
- Employee table with columns:
  - Name (with avatar) and Email
  - Contact (mobile)
  - Department (colored badge)
  - Position
  - Salary (formatted)
  - Hire Date
  - Status (badge)
  - Actions (Edit, Delete)
- Filter buttons:
  - All Employees
  - Active
  - Inactive
- Search functionality (name, email, department)
- Empty state with "Add Employee" call-to-action
- Delete confirmation dialog
- Responsive table design

#### 49. Employee Payouts (`EmployeePayouts.jsx`)
**Features:**
- Statistics cards:
  - Total Payouts
  - Total Amount Paid
  - Pending Payouts
  - Completed Payouts
- Process Payout form:
  - Employee selection (dropdown)
  - Payout Period (Weekly, Bi-weekly, Monthly, Quarterly, Yearly)
  - Month and Year
  - Working Days, Leave Days (auto-calculates Total Days)
  - Base Salary (auto-filled from employee)
  - Deductions (default: 0)
  - Bonuses (default: 0)
  - Net Salary (auto-calculated: Base - Deductions + Bonuses)
  - Notes
- Payouts table with:
  - Employee name and department
  - Period, Month/Year
  - Days breakdown (Working + Leave = Total)
  - Net Salary (highlighted)
  - Payment Status (badge)
  - Actions column:
    - "View" button (opens details modal)
- **View Details Modal:**
  - **Employee Information Section:**
    - Name, Email, Mobile
    - Department, Position
    - Bank Account, Bank Name, IFSC Code
  - **Payment Information Section:**
    - Payout Period, Month/Year
    - Working Days, Leave Days, Total Days
    - Base Salary, Deductions, Bonuses
    - Net Salary (highlighted in green, large font)
    - Payment Status (badge)
    - Payment Date (if paid)
    - Transaction ID (if available)
    - Notes
  - Payment method selector (for pending payouts)
  - Close button
- Modal styling with animations
- Payment processing from modal
- Success notifications

#### 50. Leave Requests (`LeaveRequests.jsx`)
**Features:**
- Statistics cards:
  - Total Requests
  - Pending Approval
  - Approved
  - Rejected
- Filter buttons:
  - All Requests
  - Pending
  - Approved
  - Rejected
- Leave request cards displaying:
  - Employee avatar and name
  - Department
  - Leave Type badge
  - Start Date, End Date
  - Total Days
  - Reason
  - Status badge
  - Rejection reason (if rejected)
  - Approved date (if approved)
- Action buttons (for pending requests):
  - Approve button (green)
  - Reject button (red, prompts for reason)
- Card-based layout with hover effects
- Empty state message

---

## Backend API Endpoints

### Authentication Routes (`/api`)

#### POST `/api/auth/login`
- User/Vendor login
- Returns JWT token

#### POST `/api/auth/signup`
- User registration
- Returns JWT token

#### POST `/api/auth/vendor-signup`
- Vendor registration
- Document uploads
- Returns pending status

### Profile Routes (`/api`)

#### GET `/api/profile`
- Get user/vendor profile (authenticated)

#### PUT `/api/profile`
- Update profile (authenticated)

#### POST `/api/profile/upload`
- Upload profile picture

### Vendor Services Routes (`/api`)

#### GET `/api/vendor-services`
- Get all services (optional type filter)

#### GET `/api/vendor-services/mine`
- Get logged-in vendor's services (vendor auth required)

#### GET `/api/vendor-services/:id`
- Get specific service details

#### POST `/api/vendor-services`
- Create new service (vendor auth required)
- Multiple image uploads

#### PUT `/api/vendor-services/:id`
- Update service (vendor auth required)

#### DELETE `/api/vendor-services/:id`
- Delete service (vendor auth required)

#### POST `/api/vendor-services/:id/orders`
- Create booking order (user auth required)

#### GET `/api/vendor-orders`
- Get vendor's orders (vendor auth required)

#### PUT `/api/vendor-orders/:id/accept`
- Accept booking (vendor auth required)

#### PUT `/api/vendor-orders/:id/reject`
- Reject booking (vendor auth required)

#### POST `/api/vendor-services/:id/discounts`
- Add discount to service (vendor auth required)

### Payment Routes (`/api`)

#### POST `/api/payment-requests`
- Create payment request (vendor auth required)

#### GET `/api/payment-requests`
- Get payment requests (authenticated)

#### POST `/api/payments`
- Record payment (user auth required)

#### GET `/api/payments`
- Get payment history (authenticated)

### Expense Routes (`/api`)

#### GET `/api/vendor/expenses`
- Get vendor expenses (vendor auth required)

#### POST `/api/vendor/expenses`
- Create expense (vendor auth required)
- Receipt upload

### Employee Routes (`/api`)

#### GET `/api/employees`
- Get all employees for vendor (authenticated)

#### GET `/api/employees/:id`
- Get single employee (authenticated)

#### POST `/api/employees`
- Add employee (authenticated)
- All required fields validation

#### PUT `/api/employees/:id`
- Update employee (authenticated)

#### DELETE `/api/employees/:id`
- Delete employee (authenticated)

#### GET `/api/employee-payouts`
- Get all payouts (vendor auth required)
- Populates employee details

#### GET `/api/employees/:employeeId/payouts`
- Get payouts for specific employee (vendor auth required)

#### POST `/api/employee-payouts`
- Create payout (vendor auth required)
- Auto-calculates net salary

#### PUT `/api/employee-payouts/:id`
- Update payout (vendor auth required)
- Populates employee details

#### GET `/api/leave-requests`
- Get all leave requests (vendor auth required)
- Optional status filter

#### GET `/api/employees/:employeeId/leave-requests`
- Get leave requests for employee (vendor auth required)

#### POST `/api/leave-requests`
- Create leave request (authenticated)

#### PUT `/api/leave-requests/:id/approve`
- Approve leave request (vendor auth required)

#### PUT `/api/leave-requests/:id/reject`
- Reject leave request (vendor auth required)
- Requires rejection reason

### Message Routes (`/api`)

#### GET `/api/messages`
- Get conversations (authenticated)

#### POST `/api/messages`
- Send message (authenticated)

#### PUT `/api/messages/:id/read`
- Mark message as read

### Ticket Routes (`/api`)

#### GET `/api/tickets`
- Get user/vendor tickets (authenticated)

#### POST `/api/tickets`
- Create ticket (authenticated)

#### PUT `/api/tickets/:id`
- Update ticket (authenticated)

### FAQ Routes (`/api`)

#### GET `/api/faqs`
- Get all FAQs

#### GET `/api/faqs/category/:category`
- Get FAQs by category

### Category/City Routes (`/api`)

#### GET `/api/categories`
- Get all active categories

#### GET `/api/subcategories`
- Get subcategories (optional category filter)

#### GET `/api/cities`
- Get all active cities

### Payout Method Routes (`/api`)

#### GET `/api/payout-methods`
- Get vendor's payout methods (vendor auth required)

#### POST `/api/payout-methods`
- Create payout method (vendor auth required)

#### DELETE `/api/payout-methods/:id`
- Delete payout method (vendor auth required)

### Calendar Routes (`/api`)

#### GET `/api/vendor-calendar`
- Get vendor calendar (vendor auth required)

#### POST `/api/vendor-calendar`
- Update calendar availability (vendor auth required)

---

## UI/UX Design Requirements

### Design System
- **Color Scheme:**
  - Primary: #1E88E5 (Blue)
  - Primary Light: #5BAEFF
  - Primary Dark: #115293
  - Success: #4CAF50 (Green)
  - Warning: #FFC107 (Yellow)
  - Danger: #F44336 (Red)
  - Gray scale (100-900)
  
- **Typography:**
  - Font Family: 'Nunito', sans-serif
  - Font sizes: Base 1rem, Small 0.875rem, Large 1.25rem, XL 1.5rem, XXL 2rem
  - Font weights: 300, 400, 600, 700

- **Spacing:**
  - Consistent spacing scale (0.25rem to 3rem)
  - Padding: 16px, 24px, 32px standards
  - Margins: 8px, 16px, 24px standards

- **Components:**
  - Cards with rounded corners (8px, 12px, 16px)
  - Buttons with hover effects
  - Form inputs with focus states
  - Badges for status indicators
  - Modals with overlay and animations
  - Tables with hover states

### Responsive Design
- Mobile-first approach
- Breakpoints:
  - Mobile: < 768px
  - Tablet: 768px - 968px
  - Desktop: > 968px
- Collapsible sidebar on mobile
- Stacked layouts on mobile
- Horizontal scroll for tables on mobile
- Touch-friendly button sizes (min 44x44px)

### Animations
- Fade-in animations for modals
- Slide-up animations for dropdowns
- Hover effects on cards and buttons
- Smooth transitions (0.2s - 0.3s ease)
- Loading states with spinners

### Accessibility
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Focus indicators
- Color contrast compliance
- Screen reader friendly

---

## Chatbot/AI Assistant Feature

### Chatbot Widget (`ChatbotWidget.jsx`)
**Features:**
- Floating action button (bottom-right)
- Toggle open/close with animation
- Chat interface with:
  - Message bubbles (user/bot)
  - Timestamps
  - Vendor card displays (when bot suggests vendors)
  - Loading indicators
- Integration with AI backend (Python Flask server)
- Session management
- Welcome message on open
- Reset conversation button
- Vendor information parsing and display:
  - Name, Rating, Price
  - Contact information (Phone, Email, Location)
  - Star ratings display
- Smooth scrolling to latest message

### Backend AI Service (Python Flask)
- Endpoint: `http://localhost:5000` (configurable)
- POST `/chat` with session and message
- Returns bot response with vendor recommendations
- Natural language processing for queries

---

## Navigation Structure

### Main App Navigation
- Custom URL-based routing (query parameters)
- Browser history support
- Back/forward button compatibility
- Deep linking support

### Vendor Dashboard Navigation
- Sidebar navigation with:
  - Collapsible submenus
  - Icon + text labels
  - Active state indicators
  - Mobile overlay
- Custom navigation system (no React Router)
- `onNavigate` prop pattern
- State-based page rendering

---

## Authentication & Authorization

### Authentication Flow
1. User/Vendor signs up
2. Password hashed with bcryptjs
3. JWT token generated on login
4. Token stored in localStorage
5. Token sent in Authorization header: `Bearer <token>`
6. Token verified on each protected route

### Role-Based Access
- **User Role**: Can browse, book, message, make payments
- **Vendor Role**: Full dashboard access, manage services, employees, bookings

### Protected Routes
- Vendor dashboard (vendor only)
- User orders (user only)
- Profile pages (authenticated)
- API endpoints (various auth levels)

---

## File Upload System

### Supported File Types
- Images: JPG, PNG, GIF
- Documents: PDF
- Receipts: JPG, PNG, PDF

### Upload Endpoints
- Profile pictures
- Service images (multiple)
- Document uploads (PAN, GST, Registration)
- Expense receipts
- Employee profile pictures

### Storage
- Local file system: `server/uploads/` directory
- Files served at `/uploads/:filename`
- Unique filename generation (timestamp + random)

---

## Form Validation

### Client-Side Validation
- Required field checks
- Email format validation
- Phone number format
- Password strength requirements
- Date validation (not in past, etc.)
- File type and size validation
- Real-time validation feedback

### Server-Side Validation
- Duplicate email checks
- Database constraints
- File upload validation
- Business logic validation
- Error messages returned to client

---

## Error Handling

### Frontend
- Popup notification system (`usePopup` hook)
- Success messages (green)
- Error messages (red)
- Warning messages (yellow)
- Toast-style notifications
- Form validation errors

### Backend
- Try-catch blocks
- Proper HTTP status codes:
  - 200: Success
  - 201: Created
  - 400: Bad Request
  - 401: Unauthorized
  - 403: Forbidden
  - 404: Not Found
  - 500: Server Error
- Error logging to console
- User-friendly error messages

---

## State Management

### Frontend
- React Context API for dashboard state
- localStorage for:
  - Authentication tokens
  - User names
  - Demo data (services, orders, payments)
- Component-level state with useState
- useEffect for side effects and data fetching

### Backend
- MongoDB for persistent storage
- Mongoose for data modeling
- Indexes for performance
- Relationships with populate()

---

## Testing & Quality

### Code Quality
- ESLint configuration
- Consistent code formatting
- Modular component structure
- Reusable utility functions
- Error boundary implementation (recommended)

### Performance
- Lazy loading for images
- Code splitting (optional)
- Optimized database queries
- Efficient state updates
- Debounced search inputs

---

## Deployment Considerations

### Environment Variables
- `MONGODB_URI`: MongoDB connection string
- `DB_NAME`: Database name
- `PORT`: Server port (default: 4000)
- `JWT_SECRET`: Secret for JWT tokens
- `REACT_APP_API_BASE`: API base URL
- `REACT_APP_CHATBOT_API`: Chatbot API URL

### Build Process
- Frontend: `npm run build` (creates `build/` folder)
- Backend: `npm start` or `npm run dev` (nodemon)
- Environment-specific configurations

### Security
- Password hashing (bcryptjs)
- JWT token expiration
- CORS configuration
- Input sanitization
- File upload restrictions
- Rate limiting (recommended)

---

## Additional Features

### Calendar Integration
- Vendor availability calendar
- Event scheduling
- Date blocking/unblocking
- Conflict detection

### Notification System
- Booking notifications
- Payment reminders
- Message notifications
- System announcements

### Search & Filter
- Full-text search
- Advanced filters (multi-select)
- Sort options
- Pagination

### Export Functionality
- Export to CSV
- Export to Excel
- PDF generation (invoices, receipts)

### Reporting
- Financial reports
- Performance reports
- Custom date ranges
- Exportable data

---

## Implementation Priority

### Phase 1: Core Features
1. User/Vendor authentication
2. Vendor listing and search
3. Service management
4. Booking system
5. Basic dashboard

### Phase 2: Financial Features
1. Payment processing
2. Expense tracking
3. Financial analytics
4. Payout management

### Phase 3: Employee Management
1. Employee CRUD
2. Payroll system
3. Leave management
4. Employee analytics

### Phase 4: Advanced Features
1. Messaging system
2. Calendar integration
3. Advanced analytics
4. AI Chatbot

### Phase 5: Polish & Optimization
1. Performance optimization
2. UI/UX refinements
3. Mobile responsiveness
4. Testing and bug fixes

---

## Success Criteria

✅ **Functionality:**
- All features work as specified
- No critical bugs
- Proper error handling
- Form validation
- Data persistence

✅ **Design:**
- Modern, attractive UI
- Consistent design system
- Responsive on all devices
- Smooth animations
- Professional styling

✅ **Performance:**
- Fast page loads
- Smooth interactions
- Efficient database queries
- Optimized images

✅ **Security:**
- Secure authentication
- Protected routes
- Input validation
- File upload security

✅ **User Experience:**
- Intuitive navigation
- Clear feedback
- Helpful error messages
- Accessible interface

---

## Notes for Implementation

1. **Start with authentication** - Foundation for everything
2. **Build reusable components** - Saves time later
3. **Use consistent naming** - Easier to maintain
4. **Test on mobile** - Responsive design is critical
5. **Implement error handling early** - Better debugging
6. **Document APIs** - Helps frontend-backend collaboration
7. **Use version control** - Git with meaningful commits
8. **Follow RESTful conventions** - Standard API design

---

This comprehensive specification covers every feature, page, component, API endpoint, and design requirement in the Event Vendor Management System. Use this as a complete blueprint to recreate the entire application.

