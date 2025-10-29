# Vendor Calendar Implementation Summary

## Overview
The VendorCalendar feature has been successfully implemented to manage vendor availability and automatic date freezing based on confirmed bookings.

## Files Created/Modified

### 1. Database Model
**File:** `my-app/server/src/models/VendorCalendar.js`

**Schema Fields:**
- `vendorId` (ObjectId, ref: Vendor) - Links to vendor
- `eventId` (ObjectId, ref: VendorOrder, nullable) - Links to booking when auto-frozen
- `date` (Date) - The blocked date
- `status` (Enum: 'available', 'frozen_manual', 'frozen_auto') - Status of the date
- `reason` (String) - Reason for manual freeze or booking details
- prefix`userName` (String) - Who made the booking
- `userEmail` (String) - Contact for the booking
- `serviceName` (String) - Service being booked

**Constraints:**
- Compound unique index on (vendorId, date) - prevents duplicate date entries

### 2. API Endpoints
**File:** `my-app/server/src/routes/vendorServices.js`

#### GET /api/vendor/calendar
- Fetch all calendar records for logged-in vendor
- Returns dates with status, reason, and linked event details
- **Authorization:** Vendor token required

#### GET /api/vendor/calendar/:date
- Get calendar status for a specific date
- Returns single calendar entry with event details
- **Authorization:** Vendor token required

#### POST /api/vendor/calendar/freeze
**Body:**
```json
{
  "date": "2024-12-25",
  "reason": "Personal leave"
}
```
- Manually freeze a date
- Requires reason field
- **Authorization:** Vendor token required

#### POST /api/vendor/calendar/unfreeze
**Body:**
```json
{
  "date": "2024-12-25"
}
```
- Unfreeze a manually frozen date
- Cannot unfreeze auto-frozen dates (confirmed bookings)
- **Authorization:** Vendor token required

### 3. Automatic Date Freezing
**Integrated in:** `PUT /api/vendor-orders/:id` endpoint

**Auto-Freeze Logic:**
- When booking status is set to 'confirmed'
- Automatically creates/updates calendar entry with:
  - `status: 'frozen_auto'`
  - Links to booking via `eventId`
  - Stores booking details (user, email, service)
- Normalizes date to start of day (midnight) for consistent storage

## Usage Examples

### Fetch Vendor Calendar
```javascript
const token = localStorage.getItem('token');
const response = await fetch('http://localhost:4000/api/vendor/calendar', {
  headers: { Authorization: `Bearer ${token}` }
});
const data = await response.json();
console.log(data.calendars);
```

### Manually Freeze a Date
```javascript
const response = await fetch('http://localhost:4000/api/vendor/calendar/freeze', comply
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  },
  body: JSON.stringify({
    date: '2024-12-25',
    reason: 'Personal leave - Out of station'
  })
});
```

### Unfreeze a Date
```javascript
const response = await fetch('http://localhost:4000/api/vendor/calendar/unfreeze', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  },
  body: JSON.stringify({
    date: '2024-12-25'
  })
});
```

## Functional Rules

### Manual Freezing
- Vendor can manually block any date
- Reason is required and stored
- Manual dates can be unfrozen

### Automatic Freezing
- Triggered when booking status changes to 'confirmed'
- Date links to the booking
- Cannot be unfrozen manually (vendor must cancel booking)
- Stored with booking details for reference

### Date Uniqueness
- One calendar entry per vendor per date
- Using `findOneAndUpdate` with `upsert: true` ensures no duplicates
- Updates existing entry if date already exists

## Database Integration

### Collection Name
- MongoDB collection: `vendorcalendars` (auto-pluralized by Mongoose)

### Indexes
- `vendorId` - for fast lookup of vendor's calendar
- `date` - for date-based queries
- Compound index on `(vendorId, date)` - ensures uniqueness

## Next Steps for UI

To complete the implementation, create a Calendar UI component that:

### 1. Calendar View Component
**Suggested Location:** `my-app/src/dashboard/pages/VendorCalendar.jsx`

**Features:**
- Display calendar with month/year navigation
- Color-coded dates:
  - Green: Available (no calendar entry)
  - Orange: Manually frozen (show reason on hover)
  - Red: Auto-frozen (show booking details on hover)
- Click date to freeze/unfreeze
- Modal for entering freeze reason

### 2. API Integration in Frontend
```javascript
import { useState, useEffect } from 'react';

const VendorCalendar = () => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [calendars, setCalendars] = useState([]);
  
  useEffect(() => {
    fetchCalendarData();
  }, []);
  
  const fetchCalendarData = async () => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE}/vendor/calendar`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setCalendars(data.calendars);
  };
  
  const handleFreezeDate = async (date, reason) => {
    const token = localStorage.getItem('token');
    await fetch(`${API_BASE}/vendor/calendar/freeze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ date, reason })
    });
    fetchCalendarData(); // Refresh
  };
  
  // Rest of component...
};
```

### 3. Visual Indicators
- Available dates: Light green background
- Manual frozen: Orange background with lock icon
- Auto frozen: Red background with calendar icon
- Tooltips showing reason and booking details

## Testing

### Test Scenarios
1. **Manual Freeze:** Vendor freezes a date with reason
2. **Manual Unfreeze:** Vendor unfreezes manually frozen date
3. **Auto Freeze:** Confirm a booking and verify date auto-frozen
4. **Auto Freeze Prevention:** Try to unfreeze auto-frozen date (should fail)
5. **Duplicate Prevention:** Try to freeze same date twice (should update)

### Sample API Calls
```bash
# Get calendar
curl -X GET http://localhost:4000/api/vendor/calendar \
  -H "Authorization: Bearer <vendor_token>"

# Freeze date
curl -X POST http://localhost:4000/api/vendor/calendar/freeze \
  -H "Authorization: Bearer <vendor_token>" \
  -H "Content-Type: application/json" \
  -d '{"date":"2024-12-25","reason":"Holiday"}'

# Unfreeze date
curl -X POST http://localhost:4000/api/vendor/calendar/unfreeze \
  -H "Authorization: Bearer <vendor_token>" \
  -H "Content-Type: application/json" \
  -d '{"date":"2024-12-25"}'
```

## Database Schema Summary

```javascript
VendorCalendar {
  vendorId: ObjectId (ref: Vendor) [indexed]
  eventId: ObjectId (ref: VendorOrder, nullable)
  date: Date [indexed]
  status: 'available' | 'frozen_manual' | 'frozen_auto' [default: 'available']
  reason: String (optional, required for manual freeze)
  userName: String
  userEmail: String
  serviceName: String
  createdAt: Date (auto)
  updatedAt: Date (auto)
}
```

**Compound Unique Index:** (vendorId, date)

## Notes
- Calendar entries are only created for blocked dates (available dates don't need entries)
- Auto-frozen dates cannot be manually unfrozen (prevents accidental double-booking)
- Date normalization to midnight ensures consistent date matching
- Calendar update failures don't block booking updates (graceful degradation)

