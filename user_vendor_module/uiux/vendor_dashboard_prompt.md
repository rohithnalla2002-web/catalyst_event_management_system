# Comprehensive Event Vendor Dashboard UI/UX Design Prompt

## Project Overview
Create a modern, stylish, and responsive Vendor Dashboard UI/UX for an Event Management Website with a pink-themed color palette. The dashboard should provide comprehensive management tools for vendors to track bookings, manage services, handle payments, view analytics, and more.

## Design Requirements

### General Design
- **Theme**: Pink color palette with #FF5A8C as primary color, complemented by appropriate secondary colors
- **Navigation**: Left-side navigation bar with icons and labels for all sections
- **Typography**: Modern, clean font (Nunito recommended)
- **Components**: Rounded corners, subtle shadows, and gradients
- **Responsive Design**: Must work seamlessly on desktop, tablet, and mobile devices
- **Header**: Include vendor profile, notifications, and search functionality
- **Footer**: Include copyright information and essential links

### Dashboard (Landing Page)
- **Overview Statistics Cards**:
  - Total Services (with icon and count)
  - Pending Bookings (with icon and count)
  - Confirmed Bookings (with icon and count)
  - Total Earnings (with icon and amount)
- **Booking Overview**:
  - Interactive chart showing booking trends (daily/weekly/monthly)
  - Ability to filter by date range
- **Service Management Section**:
  - List of current services with thumbnail, name, price, and status
  - "Add Service" button with prominent styling
  - Quick action buttons (edit, delete, view details)
- **Recent Activities**:
  - Timeline of recent actions (bookings, payments, etc.)
- **Quick Access**:
  - Shortcuts to most-used features

### Payments & Transactions Page
- **Financial Overview Cards**:
  - Total Earnings (with icon and amount)
  - Upcoming Payouts (with icon and amount)
  - Amounts Received (with icon and amount)
  - Spending (with icon and amount)
  - Profits (with icon and amount)
- **Payment History Section**:
  - Filterable table (week/month/year)
  - Date range selector (from-to)
  - Columns: Date, Client, Service, Amount, Status
  - Pagination and search functionality
- **Upcoming Payments Section**:
  - List of scheduled payments with dates and amounts
  - Status indicators (pending, processing, etc.)
- **Revenue Charts**:
  - Visual representation of earnings over time
  - Comparison with previous periods

### Vendor Analytics Dashboard
- **Revenue Trends**:
  - Graph showing revenue over time
  - Percentage increase/decrease vs. last period
  - Filterable by time period
- **Bookings Trends**:
  - Graph showing booking patterns
  - Percentage increase/decrease vs. last period
  - Total revenue earned across all bookings
- **Service Performance Table**:
  - Columns: Service Name, Revenue, Number of Bookings, Spending, Profits
  - "View" button for each service that opens detailed analytics
- **Detailed Service Analytics** (opens in new page):
  - Comprehensive metrics for the selected service
  - Customer demographics
  - Booking patterns
  - Revenue breakdown
  - Cost analysis

### My Services Page
- **View Toggle**: Grid view and List view options
- **Service Cards** (Grid View):
  - Service image
  - Service name
  - Price
  - Short description
  - Status indicator (active/inactive)
  - Quick action buttons
- **Service List** (List View):
  - More detailed information in tabular format
  - Additional metrics (bookings, revenue)
- **Add Service Button**:
  - Prominent, floating action button
- **Service Categories**:
  - Ability to filter services by category
- **Search and Sort**:
  - Search by name
  - Sort by various parameters (price, popularity, etc.)

### Calendar Page
- **Interactive Calendar**:
  - Month, week, and day views
  - Color-coded slots:
    - Available (green)
    - Blocked (gray)
    - Booked (pink)
  - Date range selection for blocking/unblocking
- **Availability Management**:
  - Block/unblock dates with a single click
  - Block/unblock date ranges
- **Booking Details**:
  - Click on booked dates to view event details
  - Client information
  - Service details
  - Payment status

### Booking Requests Page
- **Request List**:
  - Filterable by status (pending, confirmed, declined)
  - Sortable by date, client name, etc.
- **Request Cards**:
  - Client details
  - Event date and time
  - Service requested
  - Quoted price
  - Status indicator
- **Action Buttons**:
  - Accept
  - Decline
  - Negotiate
  - Message Client
- **Detailed View** (when clicked):
  - Comprehensive event information
  - Client contact details
  - Payment details
  - Notes and special requests

### Event Details Page
- **Event Overview**:
  - Event name and type
  - Date and time
  - Location
  - Client information
- **Service Details**:
  - Services booked
  - Pricing breakdown
  - Special requests
- **Payment Information**:
  - Amount paid
  - Amount due
  - Payment schedule
- **Action Buttons**:
  - Confirm Booking
  - Request Advance
  - Send Message
  - Cancel Booking

### Messaging Page
- **Conversation List**:
  - Recent conversations
  - Unread message indicators
  - Client name and thumbnail
- **Message Thread**:
  - Chat-like interface
  - Timestamp for messages
  - Read receipts
- **Message Composer**:
  - Text input
  - Attachment option
  - Send button
- **Quick Responses**:
  - Template messages for common scenarios

### Payment Management Page
- **Payment Overview**:
  - Total received
  - Total pending
  - Recent transactions
- **Payment History**:
  - Detailed table of all transactions
  - Filter and search functionality
  - Download receipt option for each payment
- **Invoice Section**:
  - List of generated invoices
  - Create new invoice button
  - Download PDF option
- **Pending Payments**:
  - List of outstanding payments
  - Send reminder button
  - Mark as paid option

### Gallery Management Page
- **Image Grid**:
  - Thumbnail view of all images
  - Hover effects for quick actions
- **Upload Section**:
  - Drag and drop functionality
  - Multi-file upload
  - Progress indicator
- **Image Categories**:
  - Organize images by event type
  - Filter gallery by category
- **Image Details**:
  - Click to view full size
  - Edit metadata
  - Delete option

### Invoice Page
- **Vendor Details**:
  - Logo
  - Business name
  - Contact information
  - Tax ID
- **Client Details**:
  - Name
  - Address
  - Contact information
- **Invoice Items**:
  - Service description
  - Quantity
  - Rate
  - Amount
- **Totals Section**:
  - Subtotal
  - Taxes
  - Discounts
  - Grand total
- **Payment Information**:
  - Payment methods
  - Due date
  - Terms and conditions

### Revenue Analytics Page
- **General Overview**:
  - High-level financial metrics
  - Period comparison
- **Ledger View**:
  - Detailed accounting of all transactions
  - Income vs. expenses
- **Discount Management**:
  - Add percentage or fixed amount discounts
  - Track discount impact on revenue
- **Expense Tracking**:
  - Add and categorize business expenses
  - Expense vs. revenue analysis

### Payout Settings Page
- **Payment Method Management**:
  - Add/edit payment methods
  - Set default method
- **Payout Schedule**:
  - Set preferred payout frequency
  - Minimum payout amount
- **Tax Information**:
  - Tax forms and documentation
  - Tax rate settings
- **Banking Details**:
  - Secure form for banking information
  - Verification status

## Technical Requirements
- **HTML5/CSS3**: Modern, semantic markup and styling
- **JavaScript**: Interactive elements and functionality
- **Chart.js**: For data visualization
- **Responsive Design**: Mobile-first approach
- **Cross-Browser Compatibility**: Works on all modern browsers
- **Accessibility**: WCAG 2.1 AA compliance
- **Performance**: Fast loading times and smooth interactions

## Deliverables
1. **HTML Files**: For all pages described above
2. **CSS Files**: Well-organized stylesheets with comments
3. **JavaScript Files**: Functionality for all interactive elements
4. **Assets**: Icons, placeholder images, and other media
5. **Documentation**: Brief explanation of structure and usage

## Implementation Notes
- Use semantic HTML5 elements for better accessibility
- Implement CSS variables for consistent theming
- Use flexbox and grid for responsive layouts
- Implement JavaScript for interactive elements (charts, calendars, etc.)
- Use placeholder data for demonstration purposes
- Ensure all interactive elements have appropriate hover/focus states
- Include loading states for asynchronous operations
- Implement proper form validation where applicable
- Use appropriate ARIA attributes for accessibility
- Ensure responsive behavior across all viewport sizes