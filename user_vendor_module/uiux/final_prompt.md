# Event Vendor Dashboard UI/UX Development Prompt

## Project Overview
Create a modern, stylish, and fully functional UI/UX for an Event Vendor Dashboard with a pink-themed color palette. The dashboard should provide comprehensive management tools for vendors to track bookings, manage services, handle payments, view analytics, and more.

## Core Requirements
1. **Modern Design**: Create a visually appealing interface with a pink color theme (#FF5A8C as primary color)
2. **Responsive Layout**: Ensure the dashboard works seamlessly on desktop, tablet, and mobile devices
3. **Left-side Navigation**: Implement a sidebar with icons and labels for all sections
4. **Comprehensive Pages**: Develop all required pages with full functionality
5. **Interactive Elements**: Include charts, calendars, and other interactive components
6. **Consistent Styling**: Maintain design consistency across all pages

## Pages to Implement

### 1. Dashboard (Landing Page)
- **Overview Statistics**:
  - Total Services counter with icon
  - Pending Bookings counter with icon
  - Confirmed Bookings counter with icon
  - Total Earnings with icon and amount
- **Booking Overview Chart**:
  - Interactive line chart showing booking trends
  - Filters for daily/weekly/monthly views
- **Service Management Section**:
  - List of current services with thumbnails
  - "Add Service" button with modal form
  - Quick action buttons (edit, view details)
- **Recent Activities Timeline**:
  - Chronological list of recent vendor activities
  - Color-coded activity types (bookings, payments, reviews)

### 2. Payments & Transactions Page
- **Financial Overview Cards**:
  - Total Earnings with trend indicator
  - Upcoming Payouts amount
  - Amounts Received summary
  - Spending tracker
  - Profits calculation
- **Payment History Table**:
  - Filterable by time period (week/month/year)
  - Date range selector (from-to)
  - Sortable columns (date, amount, status)
  - Pagination controls
- **Upcoming Payments Section**:
  - List of scheduled payments
  - Status indicators (pending, processing)
- **Revenue Charts**:
  - Line chart showing earnings over time
  - Comparison with previous periods

### 3. Vendor Analytics Dashboard
- **Revenue Trends**:
  - Graph showing revenue patterns
  - Percentage change vs. previous period
  - Total revenue calculation
- **Bookings Trends**:
  - Graph showing booking patterns
  - Percentage change indicators
  - Total bookings counter
- **Service Performance Table**:
  - Columns: Service Name, Revenue, Bookings, Spending, Profits
  - "View Details" button for each service
- **Detailed Service Analytics View**:
  - Opens when clicking "View" on a service
  - Comprehensive metrics for the selected service
  - Customer demographics charts
  - Booking patterns visualization

### 4. My Services Page
- **View Toggle**: Grid and List view options
- **Service Cards** (Grid View):
  - Service image
  - Service name and price
  - Status indicator (active/inactive)
  - Quick action buttons
- **Service List** (List View):
  - Tabular format with more details
  - Additional metrics (bookings, revenue)
- **Add Service Functionality**:
  - Modal form with fields for:
    - Service name
    - Price
    - Category
    - Description
    - Image upload
- **Service Categories**:
  - Filter options by category
  - Category management

### 5. Calendar Page
- **Interactive Calendar**:
  - Month, week, and day views
  - Color-coded availability:
    - Available (green)
    - Blocked (gray)
    - Booked (pink)
  - Date range selection
- **Availability Management**:
  - Block/unblock dates functionality
  - Date range blocking option
- **Booking Details View**:
  - Appears when clicking on booked dates
  - Shows event and client information
  - Payment status indicator

### 6. Booking Requests Page
- **Request List**:
  - Filterable by status
  - Sortable by date, client name
- **Request Cards**:
  - Client details
  - Event information
  - Price quote
  - Status indicator
- **Action Buttons**:
  - Accept/Decline/Negotiate options
  - Message Client button
- **Detailed View**:
  - Comprehensive event information
  - Client contact details
  - Payment tracking

### 7. Event Details Page
- **Event Overview**:
  - Event name and type
  - Date and time
  - Location details
  - Client information
- **Service Details**:
  - Services booked
  - Pricing breakdown
  - Special requests
- **Payment Information**:
  - Amount paid/due
  - Payment schedule
  - Payment method
- **Action Buttons**:
  - Confirm Booking
  - Request Advance
  - Send Message
  - Cancel Booking

### 8. Messaging Page
- **Conversation List**:
  - Recent conversations
  - Unread indicators
  - Client thumbnails
- **Message Thread**:
  - Chat-style interface
  - Timestamp for messages
  - Read receipts
- **Message Composer**:
  - Text input
  - Attachment option
  - Send button
- **Quick Responses**:
  - Template messages

### 9. Payment Management Page
- **Payment Overview**:
  - Total received
  - Total pending
  - Recent transactions
- **Payment History**:
  - Detailed transaction table
  - Receipt download option
- **Invoice Section**:
  - List of generated invoices
  - Create new invoice button
- **Pending Payments**:
  - Outstanding payment list
  - Payment reminder function

### 10. Gallery Management Page
- **Image Grid**:
  - Thumbnail view
  - Hover actions
- **Upload Section**:
  - Drag and drop functionality
  - Multi-file upload
- **Image Categories**:
  - Category filtering
  - Organization options
- **Image Details**:
  - Full-size view
  - Metadata editing

### 11. Invoice Page
- **Vendor Details**:
  - Logo and business name
  - Contact information
  - Tax ID
- **Client Details**:
  - Name and address
  - Contact information
- **Invoice Items**:
  - Service description
  - Quantity and rate
  - Amount calculation
- **Totals Section**:
  - Subtotal
  - Taxes and discounts
  - Grand total

### 12. Revenue Analytics Page
- **General Overview**:
  - High-level financial metrics
  - Period comparison
- **Ledger View**:
  - Detailed transaction accounting
  - Income vs. expenses
- **Discount Management**:
  - Add percentage/fixed discounts
  - Track discount impact
- **Expense Tracking**:
  - Add and categorize expenses
  - Expense analysis

### 13. Payout Settings Page
- **Payment Method Management**:
  - Add/edit payment methods
  - Default method selection
- **Payout Schedule**:
  - Frequency settings
  - Minimum amount configuration
- **Tax Information**:
  - Tax form management
  - Rate settings
- **Banking Details**:
  - Secure banking information form
  - Verification status

## Technical Implementation

### HTML Structure
- Use semantic HTML5 elements
- Implement proper heading hierarchy
- Create reusable component templates
- Ensure accessibility with ARIA attributes

### CSS Styling
- Implement CSS variables for theming
- Use flexbox and grid for layouts
- Create responsive breakpoints
- Design consistent UI components
- Implement animations and transitions

### JavaScript Functionality
- Chart initialization and data handling
- Form validation and submission
- Interactive calendar functionality
- Modal dialogs and popups
- Data filtering and sorting
- Responsive navigation handling

### Assets and Resources
- Use Font Awesome for icons
- Implement Google Fonts (Nunito)
- Create placeholder images for services
- Generate sample data for demonstrations

## Design System

### Color Palette
- Primary: #FF5A8C (Pink)
- Secondary: #FF85A1 (Light Pink)
- Accent: #D64177 (Dark Pink)
- Background: #FFF0F5 (Very Light Pink)
- Text: #333333 (Dark Gray)
- Success: #4CAF50 (Green)
- Warning: #FFC107 (Amber)
- Danger: #F44336 (Red)
- Info: #2196F3 (Blue)
- Neutral: #F5F5F5 (Light Gray)

### Typography
- Primary Font: Nunito
- Headings: Nunito Bold
- Body: Nunito Regular
- Font Sizes:
  - h1: 2.5rem
  - h2: 2rem
  - h3: 1.75rem
  - h4: 1.5rem
  - h5: 1.25rem
  - h6: 1rem
  - body: 1rem
  - small: 0.875rem

### Component Styles
- Border Radius: 12px
- Box Shadow: 0 4px 12px rgba(0, 0, 0, 0.1)
- Transitions: 0.3s ease-in-out
- Buttons:
  - Primary: #FF5A8C background, white text
  - Secondary: White background, #FF5A8C border and text
  - Hover: Darken by 10%
  - Padding: 10px 20px
  - Border Radius: 8px

## Deliverables
1. Complete HTML files for all pages
2. CSS files with responsive styling
3. JavaScript files for interactive functionality
4. Sample data for demonstration
5. Documentation on structure and usage

## Implementation Notes
- Focus on creating a cohesive, intuitive user experience
- Ensure all interactive elements have appropriate hover/focus states
- Implement loading states for asynchronous operations
- Use appropriate error handling for forms and data operations
- Ensure responsive behavior across all viewport sizes
- Prioritize performance with optimized assets and code

## Sample Code Structure
The repository includes sample files to guide implementation:
- `dashboard_sample.html` - Example structure for the main dashboard
- `css/variables.css` - CSS variables for consistent styling
- `js/dashboard_sample.js` - Example JavaScript functionality

Use these samples as a reference for implementing the complete dashboard with all required pages and functionality.