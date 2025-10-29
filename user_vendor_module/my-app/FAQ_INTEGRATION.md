# FAQ Database Integration

## Overview
The FAQ page has been successfully integrated with the MongoDB database, removing static data and implementing a proper API-based solution.

## Changes Made

### Backend (Server)

#### 1. FAQ Model (`my-app/server/src/models/FAQ.js`)
Created a new Mongoose schema for FAQ with the following fields:
- `question`: The FAQ question (required)
- `answer`: The FAQ answer (required)
- `category`: Enum field with values ["account", "billing", "booking", "technical"] (required)
- `helpfulCount`: Number of helpful votes (default: 0)
- `isActive`: Boolean flag to enable/disable FAQs (default: true)
- `order`: Number field for controlling display order (default: 0)
- `timestamps`: Automatic created/updated timestamps

#### 2. FAQ Routes (`my-app/server/src/routes/faq.js`)
Created API endpoints:
- `GET /api/faqs` - Get all active FAQs
- `GET /api/faqs/category/:category` - Get FAQs by category
- `POST /api/faqs/:id/helpful` - Increment helpful count
- `POST /api/faqs` - Create new FAQ (admin)

#### 3. Server Integration (`my-app/server/src/index.js`)
- Imported and registered the FAQ router
- Route mounted at `/api`

#### 4. Seed Script (`my-app/server/src/seedFaqs.js`)
- Seed script to populate initial FAQ data
- Can be run with: `npm run seed:faqs`
- Populated with all 10 original FAQs

### Frontend (React)

#### FAQ Component (`my-app/src/dashboard/pages/FAQ.jsx`)
- Removed static data array
- Added API integration using `fetch`
- Implemented loading state
- Made `markHelpful` async to save to database
- Added error handling with fallbacks
- Transforms database data to match UI format

## Database Schema

```javascript
{
  question: String (required),
  answer: String (required),
  category: String (required, enum: ["account", "billing", "booking", "technical"]),
  helpfulCount: Number (default: 0),
  isActive: Boolean (default: true),
  order: Number (default: 0),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## API Endpoints

### Get All FAQs
```
GET /api/faqs
Response: { faqs: [{ _id, question, answer, category, helpfulCount, order, ... }] }
```

### Get FAQs by Category
```
GET /api/faqs/category/:category
Response: { faqs: [...] }
```

### Mark as Helpful
```
POST /api/faqs/:id/helpful
Response: { helpfulCount: number }
```

### Create FAQ (Admin)
```
POST /api/faqs
Body: { question, answer, category, order }
Response: { faq: {...} }
```

## Setup Instructions

### 1. Seed the Database
```bash
cd my-app/server
npm run seed:faqs
```

### 2. Start the Server
```bash
npm start
# or
npm run dev
```

### 3. Start the Client
```bash
cd ../  # back to my-app root
npm start
```

## Features

✅ Dynamic FAQ loading from database  
✅ Category filtering  
✅ Search functionality  
✅ Helpful count tracking  
✅ Loading states  
✅ Error handling  
✅ Fallback to local state on API errors  
✅ Order-controlled display  
✅ Active/inactive FAQ support  

## Testing

The database has been seeded with 10 FAQ items. You can verify by:
1. Starting both server and client
2. Navigating to the FAQ page
3. Confirming all FAQs load from the database
4. Testing search, category filter, and helpful button

## Next Steps

To add more FAQs or manage them:
1. Use the POST `/api/faqs` endpoint (currently open)
2. Add authentication middleware for admin-only FAQ management
3. Create an admin panel for FAQ management
