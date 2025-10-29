# Vendor Registration File Upload Feature

## Overview
The vendor registration form now includes three document upload fields for PAN Card, Registration/Ownership Document, and VAT/GST Certificate.

## Changes Made

### Frontend (React)
- **File**: `my-app/src/VendorSignupPage.js`
- Added three file upload input fields
- Implemented file state management
- Switched to FormData submission for file uploads
- Added validation for all three documents

### Backend (Node.js/Express)
- **File**: `my-app/server/src/models/Vendor.js`
  - Added fields: `panCard`, `registrationDoc`, `gstCertificate`
  - Added `status` field for vendor approval workflow
  
- **File**: `my-app/server/src/routes/auth.js`
  - Installed and configured `multer` for file uploads
  - Updated `/vendors/signup` endpoint to handle multipart/form-data
  - File validation: only PDF, JPG, JPEG, PNG (max 5MB)
  - Files stored in `my-app/server/uploads/` directory

- **File**: `my-app/server/src/index.js`
  - Added static file serving for uploads directory
  - URL path: `/uploads/*`

## File Storage
- **Location**: `my-app/server/uploads/`
- **Naming**: `fieldname-timestamp-random.ext`
- **Example**: `panCard-1699123456789-123456789.pdf`

## API Endpoints

### POST /api/vendors/signup
**Content-Type**: multipart/form-data

**Fields**:
- `businessName` (text)
- `contactName` (text)
- `email` (text)
- `phone` (text)
- `category` (text)
- `city` (text)
- `password` (text)
- `panCard` (file)
- `registrationDoc` (file)
- `gstCertificate` (file)

**Response** (Success):
```json
{
  "token": "jwt_token_here",
  "vendor": {
    "id": "vendor_id",
    "businessName": "Business Name",
    "email": "vendor@example.com",
    "phone": "1234567890",
    "category": "photographers",
    "city": "Mumbai",
    "status": "pending"
  }
}
```

## Database Schema
```javascript
{
  businessName: String (required),
  contactName: String (required),
  email: String (required, unique),
  phone: String (required),
  category: String (required),
  city: String (required),
  passwordHash: String (required),
  panCard: String (file path),
  registrationDoc: String (file path),
  gstCertificate: String (file path),
  status: String (enum: ["pending", "approved", "rejected"], default: "pending"),
  createdAt: Date,
  updatedAt: Date
}
```

## Features
- ✅ File upload with validation
- ✅ File size limit (5MB per file)
- ✅ File type validation (PDF, JPG, JPEG, PNG)
- ✅ Secure file storage
- ✅ Duplicate email prevention
- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ Vendor status tracking

## Usage
1. Navigate to vendor registration page
2. Fill in all business details
3. Upload all three required documents
4. Submit the form
5. Vendor account created with "pending" status
6. Admin can approve/reject vendor later

## Security Notes
- Files are stored on the server (not in database)
- File paths are stored in database
- Consider implementing cloud storage (AWS S3, etc.) for production
- Add file virus scanning for production
- Implement admin approval workflow
