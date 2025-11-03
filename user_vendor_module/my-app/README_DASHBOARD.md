# Vendor Dashboard - Quick Reference

## Integration Complete ✓

All vendor dashboard pages from the `uiux` folder have been successfully migrated to the `my-app/src/dashboard` folder.

## Structure
```
my-app/src/dashboard/
├── components/        # Sidebar, Layout, TopNavbar
├── contexts/          # DashboardContext (state management)
├── css/              # All styling files
└── pages/            # All 29 dashboard pages
```

## Navigation Flow
1. User logs in as vendor → redirected to vendor dashboard
2. Sidebar displays all available pages
3. Clicking menu items updates `activeSection` state
4. VendorDashboard renders the appropriate page component

## Available Pages
- Dashboard (overview)
- My Services
- Bookings (with submenu: Orders, Calendar, Events)
- My Employees (with submenu: Add Employee, My Employees, Payouts, Leave Requests)
- Finance (Payments, Expenses, Subscriptions, Payout Settings)
- Analytics (Performance, Feedback, General Ledger)
- Messaging
- Support (Contact, FAQ, Guide, Tickets)

## Data Storage
- Uses DashboardContext for state management
- Persists data in localStorage and MongoDB
- Key storage keys:
  - `demoServicesV1` - Services data
  - `demoServiceOrdersV1` - Bookings/Orders data
  - `paymentsReceived` - Payment history
  - `payoutMethods` - Payment methods
- Employee data stored in MongoDB (Employee, EmployeePayout, LeaveRequest collections)

## Notes
- No React Router required - uses custom navigation
- Pages use `onNavigate` prop for navigation
- All CSS from uiux project included
- Responsive design maintained

## Employee Management Features
The Employee Management system includes:
1. **Add Employee** - Complete employee onboarding with personal, address, employment, bank, and documentation details
2. **My Employees** - View and manage all employees with filtering and search capabilities
3. **Payouts** - Process salary payments with automatic calculations for working days, leave days, deductions, and bonuses
4. **Leave Requests** - Approve or reject employee leave requests with status tracking

All employee data is stored in MongoDB with full CRUD operations available through RESTful APIs.
