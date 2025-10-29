# Vendor Services Implementation

## Overview
This document describes the implementation of the vendor services feature, which allows vendors to manage their services through the dashboard.

## Database Schema

The `VendorService` schema is defined in `my-app/server/src/models/VendorService.js` with the following fields:

- **vendorId**: Reference to the Vendor who owns this service
- **type**: Service type (e.g., 'venues', 'photographers', etc.)
- **subcategory**: Subcategory classification
- **name**: Service name (required)
- **city**: City location (required)
- **location**: Detailed location address
- **price**: Generic price
- **vegPrice**: Vegetarian pricing (for catering services)
- **nonVegPrice**: Non-vegetarian pricing (for catering services)
- **capacity**: Event capacity (for venues)
- **rooms**: Number of rooms (for venues)
- **rentalCost**: Rental pricing
- **venueTypes**: Array of venue types
- **image**: Image URL
- **description**: Service description
- **rating**: Average rating (default: 4.5)
- **reviews**: Number of reviews (default: 0)
- **services**: Services offered
- **features**: Array of features/amenities

## API Endpoints

### GET /api/vendor-services
Get all vendor services with optional filtering by type.
- Query params: `type` (optional)
- Returns: `{ services: [...] }`

### GET /api/vendor-services/mine
Get logged-in vendor's own services (requires authentication).
- Headers: `Authorization: Bearer <token>`
- Returns: `{ services: [...] }`

### GET /api/vendor-services/:id
Get a specific service by ID.
- Returns: `{ service: {...} }`

### POST /api/vendor-services
Create a new service (requires authentication).
- Headers: `Authorization: Bearer <token>`, `Content-Type: application/json`
- Body: Service data
- Returns: `{ service: {...} }`

### PUT /api/vendor-services/:id
Update a service (requires authentication, must be the owner).
- Headers: `Authorization: Bearer <token>`, `Content-Type: application/json`
- Body: Service data to update
- Returns: `{ service: {...} }`

### DELETE /api/vendor-services/:id
Delete a service (requires authentication, must be the owner).
- Headers: `Authorization: Bearer <token>`
- Returns: `{ message: "Service deleted" }`

## Frontend Implementation

### Services.jsx
Located at `my-app/src/dashboard/pages/Services.jsx`

**Features:**
- Fetches vendor services from the API
- Displays services in both grid and list views
- Shows comprehensive service details including:
  - Service name and type
  - Pricing (with support for veg/non-veg pricing)
  - Location and capacity
  - Features/amenities
  - Ratings and reviews
- Edit and Analytics buttons for each service
- Delete functionality
- Add new service button

### Service Details Displayed

**Grid View:**
- Service image
- Service name (clickable)
- Pricing (veg/non-veg or standard)
- Type and subcategory
- Location with city
- Capacity (if available)
- Features (first 2 + count)
- Rating and reviews
- Action buttons (Edit, Analytics)

**List View:**
- Service thumbnail
- Service name with subcategory
- Type
- Pricing
- Full location
- Rating with review count
- Status badge
- Action buttons (View, Edit, Analytics, Delete)

## Authentication

The API uses JWT-based authentication. The token is obtained from vendor login and contains the vendor's ID and role. The `verifyVendor` middleware validates the token and extracts the vendor ID.

## Files Created/Modified

**Created:**
- `my-app/server/src/routes/vendorServices.js` - API routes for vendor services

**Modified:**
- `my-app/src/dashboard/pages/Services.jsx` - Enhanced service display
- `my-app/src/dashboard/css/pages/services.css` - Added styling for new service details

## Usage

1. Vendors can view their services by navigating to the Services page in the dashboard
2. Services are automatically fetched from the database using the vendor's authentication token
3. The interface displays all service details in an organized, user-friendly format
4. Vendors can add, edit, and delete their services through the dashboard

