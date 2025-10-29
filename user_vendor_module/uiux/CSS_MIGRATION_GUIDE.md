# CSS Migration Guide

## Overview
This project is migrating from inline/internal CSS to external CSS files for all React components.

## Pattern

For each page component (e.g., `src/pages/EventLedger.tsx`):

1. **Create CSS file**: `src/css/pages/event-ledger.css`
2. **Import CSS in component**: `import '../css/pages/event-ledger.css'`
3. **Replace inline styles**: Change `style={{...}}` to semantic `className` attributes
4. **Define styles in CSS**: Use class names that describe the element's purpose

## Example: EventLedger.tsx (Completed)

### Before:
```tsx
<div style={{ marginBottom: '24px', background: 'white', padding: '24px' }}>
  <h1 style={{ color: 'var(--text-primary)', fontSize: '24px' }}>Event Ledger</h1>
</div>
```

### After:
```tsx
import '../css/pages/event-ledger.css'

<div className="event-ledger-header">
  <h1>Event Ledger</h1>
</div>
```

```css
/* event-ledger.css */
.event-ledger-header {
  margin-bottom: 24px;
  background: white;
  padding: 24px;
}

.event-ledger-header h1 {
  color: var(--text-primary);
  font-size: 24px;
}
```

## Files Completed
- ✅ EventLedger.tsx
- ✅ event-ledger.css

## Files To Migrate
- Dashboard.tsx
- CompletedEventDetail.tsx
- CompletedEvents.tsx
- OngoingEventDetail.tsx
- UpcomingEventDetail.tsx
- Invoice.tsx
- Receipt.tsx
- PaymentsClient.tsx
- Payments.tsx
- Expenses.tsx
- Subscription.tsx
- Analytics.tsx
- ServicePerformance.tsx
- GeneralLedger.tsx
- Contact.tsx
- FAQ.tsx
- Tickets.tsx
- Services.tsx
- Bookings.tsx
- BookingDetail.tsx
- Calendar.tsx
- UpcomingEvents.tsx
- OngoingEvents.tsx
- PayoutSettings.tsx
- FeedbackAnalysis.tsx
- Messaging.tsx
- ServiceDetail.tsx
- Guide.tsx

## Naming Convention

CSS files should match the page name in kebab-case:
- `Dashboard.tsx` → `dashboard.css`
- `CompletedEventDetail.tsx` → `completed-event-detail.css`
- `EventLedger.tsx` → `event-ledger.css` ✅

## Class Naming Convention

Use semantic, descriptive class names:
- `.event-ledger-header` - main page header
- `.event-ledger-summary-card` - summary cards
- `.event-ledger-list` - list containers
- `.event-ledger-list-item` - individual list items

Avoid:
- Generic names like `.container`, `.box`, `.wrapper`
- Styling-specific names like `.blue-text`, `.large-button`

## Import Order

Import order in components:
1. React imports
2. External library imports
3. Context imports
4. Component imports
5. **CSS imports** (NEW)
6. Type definitions

## Maintaining Styles

When migrating:
1. Keep ALL visual styles exactly the same
2. Test each page after migration
3. Ensure responsive breakpoints are preserved
4. Maintain hover states and transitions

