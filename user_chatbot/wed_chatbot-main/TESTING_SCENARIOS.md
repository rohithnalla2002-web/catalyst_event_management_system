# 🧪 Testing Scenarios for Enhanced Chatbot

## Test Scenarios to Verify All Features

### Scenario 1: First Impression ⭐
**Goal:** Test opening animations and initial experience

**Steps:**
1. Open the demo page
2. Observe the pulsing purple chat button
3. Click the chat button
4. Watch the window slide up with bounce effect
5. See the welcome message appear
6. Notice the rotating flower emoji in header
7. See the blinking green "Online" indicator

**Expected Results:**
- ✅ Button pulses with glow effect
- ✅ Window slides up smoothly (0.4s)
- ✅ Welcome message is visible
- ✅ Avatar rotates gently
- ✅ Online indicator blinks

---

### Scenario 2: Makeup Magic Featured Display ⭐⭐⭐
**Goal:** Verify special treatment for Makeup Magic

**Steps:**
1. Type: "Show me makeup artists in Bengaluru"
2. Press Enter or click Send
3. Wait for response
4. Observe the vendor cards that appear
5. Find the "Makeup Magic" card
6. Hover over the Makeup Magic card
7. Compare with other vendor cards

**Expected Results:**
- ✅ Makeup Magic has pink gradient background
- ✅ "Featured" badge with sparkle icon visible
- ✅ Card has pulsing pink glow
- ✅ Business name is larger and pink gradient
- ✅ Price box is pink themed
- ✅ Contact buttons are pink
- ✅ Hover effect is more pronounced
- ✅ Other cards have standard purple theme

**Visual Checklist for Makeup Magic:**
- [ ] Pink background (#fff5f7 to #fff0f5)
- [ ] Pink border (#ff6b9d)
- [ ] Featured badge in top-right
- [ ] Pulsing glow animation
- [ ] Larger name (20px vs 18px)
- [ ] Pink gradient text
- [ ] Pink contact buttons
- [ ] Enhanced hover (lifts 6px vs 4px)

---

### Scenario 3: Multiple Vendor Cards
**Goal:** Test card animations and layout

**Steps:**
1. Type: "Show me all photographers"
2. Send the message
3. Watch cards appear one by one
4. Hover over each card
5. Try clicking Call/Email buttons
6. Scroll through the cards

**Expected Results:**
- ✅ Cards slide in from left
- ✅ Each card has 0.1s delay (staggered)
- ✅ Cards have gradient left border
- ✅ Hover lifts card up 4px
- ✅ Shadow increases on hover
- ✅ Border changes to purple on hover
- ✅ Call/Email buttons are clickable
- ✅ Smooth scrolling

---

### Scenario 4: Message Animations
**Goal:** Test message appearance and styling

**Steps:**
1. Type: "Hello"
2. Send message
3. Watch your message appear
4. Wait for bot response
5. Watch bot message appear
6. Send another message
7. Observe the conversation flow

**Expected Results:**
- ✅ User message slides in from bottom-right
- ✅ User message has purple gradient background
- ✅ Bot message slides in from bottom-left
- ✅ Bot message has white background
- ✅ Timestamp visible on each message
- ✅ Messages have hover effect (lift 2px)
- ✅ Smooth auto-scroll to bottom

---

### Scenario 5: Interactive Elements
**Goal:** Test all interactive components

**Steps:**
1. Hover over quick action buttons
2. Click "💄 Makeup" quick action
3. Hover over the Send button
4. Click Reset button
5. Hover over Close button
6. Type in input field
7. Focus and unfocus input

**Expected Results:**
- ✅ Quick actions change to gradient on hover
- ✅ Quick actions lift up 2px
- ✅ Send button rotates 15° on hover
- ✅ Send button scales to 1.1
- ✅ Reset button scales on hover
- ✅ Input gets blue border on focus
- ✅ Input has shadow ring on focus

---

### Scenario 6: Vendor Card Details
**Goal:** Verify all vendor information is displayed correctly

**Steps:**
1. Ask for any vendor type
2. Examine a vendor card
3. Check all information fields
4. Verify icons are present
5. Test contact buttons

**Expected Card Structure:**
```
┌─────────────────────────────┐
│ Business Name               │ ← Gradient text
│ by Contact Person           │ ← Italic, gray
│                             │
│ Services: ...               │ ← Label + value
│ 💰 Price Range              │ ← Colored box
│ 📍 Locations                │ ← Icon + text
│                             │
│ ─────────────────────────── │
│ [📞 Call] [✉️ Email]       │ ← Buttons
└─────────────────────────────┘
```

**Expected Results:**
- ✅ Business name is prominent
- ✅ Contact person shown if available
- ✅ Services listed clearly
- ✅ Price in colored box with $ icon
- ✅ Locations with map pin icon
- ✅ Call button links to tel:
- ✅ Email button links to mailto:

---

### Scenario 7: Responsive Design
**Goal:** Test mobile and tablet views

**Steps:**
1. Open browser DevTools (F12)
2. Toggle device toolbar
3. Select iPhone 12 Pro
4. Test all features
5. Switch to iPad
6. Test again
7. Return to desktop

**Expected Results:**
- ✅ Chat window adjusts to screen
- ✅ Vendor cards remain readable
- ✅ Buttons are touch-friendly
- ✅ Text doesn't overflow
- ✅ Animations still smooth
- ✅ All features work

---

### Scenario 8: Edge Cases
**Goal:** Test unusual situations

**Test Cases:**

**A. No Vendors Found:**
```
Query: "Show me vendors in Antarctica"
Expected: Bot message only, no cards
```

**B. Single Vendor:**
```
Query: "Tell me about Makeup Magic"
Expected: One featured card
```

**C. Long Conversation:**
```
Send 10+ messages
Expected: Smooth scrolling, no lag
```

**D. Rapid Messages:**
```
Send 3 messages quickly
Expected: All appear in order
```

**E. Special Characters:**
```
Query: "Find vendors with ₹50,000 budget"
Expected: Proper display of currency
```

---

### Scenario 9: Performance Test
**Goal:** Ensure smooth performance

**Steps:**
1. Open browser Performance tab
2. Start recording
3. Open chatbot
4. Send message requesting vendors
5. Wait for cards to appear
6. Stop recording
7. Analyze results

**Expected Results:**
- ✅ FPS stays above 50
- ✅ No layout thrashing
- ✅ Animations use GPU
- ✅ No memory leaks
- ✅ Quick response time

---

### Scenario 10: Accessibility Test
**Goal:** Verify accessibility features

**Steps:**
1. Use Tab key to navigate
2. Press Enter to open chat
3. Tab through elements
4. Use screen reader (if available)
5. Check color contrast
6. Test keyboard-only usage

**Expected Results:**
- ✅ All elements focusable
- ✅ Focus indicators visible
- ✅ ARIA labels present
- ✅ Keyboard shortcuts work
- ✅ Contrast ratios pass WCAG
- ✅ Screen reader compatible

---

## Quick Test Checklist

### Visual Elements:
- [ ] Purple gradient theme throughout
- [ ] Pink theme for Makeup Magic
- [ ] Smooth animations (no jank)
- [ ] Icons display correctly
- [ ] Gradients render properly
- [ ] Shadows visible
- [ ] Borders styled correctly

### Animations:
- [ ] Toggle button pulses
- [ ] Window slides up
- [ ] Messages slide in
- [ ] Cards slide in with stagger
- [ ] Makeup Magic pulses
- [ ] Featured badge floats
- [ ] Avatar rotates
- [ ] Online indicator blinks
- [ ] Hover effects work
- [ ] Send button rotates

### Functionality:
- [ ] Messages send correctly
- [ ] Vendor parsing works
- [ ] Cards display all info
- [ ] Call buttons work
- [ ] Email buttons work
- [ ] Quick actions work
- [ ] Reset works
- [ ] Close works
- [ ] Scrolling smooth
- [ ] Input focus works

### Makeup Magic Specific:
- [ ] Pink background
- [ ] Featured badge
- [ ] Pulsing glow
- [ ] Larger name
- [ ] Pink buttons
- [ ] Enhanced hover
- [ ] Stands out clearly

---

## Bug Report Template

If you find any issues, use this template:

```
**Issue:** [Brief description]
**Scenario:** [Which test scenario]
**Steps to Reproduce:**
1. 
2. 
3. 

**Expected:** [What should happen]
**Actual:** [What actually happened]
**Browser:** [Chrome/Firefox/etc.]
**Screenshot:** [If applicable]
```

---

## Success Criteria

The chatbot passes testing if:
- ✅ All 10 scenarios pass
- ✅ Makeup Magic is clearly featured
- ✅ Animations are smooth (60fps)
- ✅ No console errors
- ✅ Responsive on mobile
- ✅ Accessible via keyboard
- ✅ All vendor info displays
- ✅ Contact buttons work
- ✅ Visual design is attractive
- ✅ User experience is smooth

---

**Happy Testing! 🎉**