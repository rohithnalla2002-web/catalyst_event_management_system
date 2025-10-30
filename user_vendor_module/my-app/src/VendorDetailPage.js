import React, { useEffect, useMemo, useState } from "react";
import "./VendorSignupPage.css";
import "./VendorDetailPage.css";
import { vendorCategories } from "./vendorData";
import { FaCalendarAlt, FaClock, FaUsers, FaMapMarkerAlt, FaPhone, FaEnvelope, FaStar, FaCheck, FaHeart, FaInfoCircle, FaGlobe, FaWhatsapp } from "react-icons/fa";

function VendorDetailPage() {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [service, setService] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedCalendarEntry, setSelectedCalendarEntry] = useState(null);
  const [vendorCalendar, setVendorCalendar] = useState([]);
  const [form, setForm] = useState({ 
    message: "",
    eventType: "",
    eventDate: "",
    eventTime: "",
    guestCount: ""
  });
  const [userData, setUserData] = useState(null);
  const [toast, setToast] = useState("");
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showConfirmationPopup, setShowConfirmationPopup] = useState(false);
  const [showChatPanel, setShowChatPanel] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [userId, setUserId] = useState(null);
  const [dateError, setDateError] = useState("");

  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const id = params.get('id');
  const type = params.get('type');

  // Fetch user data when component loads (if logged in)
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetch(`${API_BASE}/users/me`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(r => r.json())
        .then(data => {
          if (data.user) {
            setUserData({
              name: data.user.name || '',
              email: data.user.email || '',
              mobile: data.user.mobile || data.user.phone || ''
            });
          }
        })
        .catch(err => {
          console.error('Error fetching user data:', err);
        });
    }
  }, [API_BASE]);

  useEffect(() => {
    if (!id) return;
    fetch(`${API_BASE}/vendor-services/${id}`)
      .then(async (r) => {
        if (r.ok) return r.json();
        throw new Error('not-found');
      })
      .then(d => {
        const serviceData = d.service || null;
        setService(serviceData);
        // Fetch vendor calendar if service has vendorId
        if (serviceData?.vendorId) {
          // Convert vendorId to string if it's an ObjectId
          const vendorIdStr = serviceData.vendorId.toString ? serviceData.vendorId.toString() : serviceData.vendorId;
          console.log('Service loaded, fetching calendar for vendorId:', vendorIdStr);
          fetchVendorCalendar(vendorIdStr);
        } else {
          console.warn('Service has no vendorId, cannot fetch calendar');
        }
      })
      .catch(() => {
        const cat = vendorCategories[type || 'photographers'];
        const found = cat?.vendors?.find(v => String(v.id) === String(id));
        if (found) {
          setService({
            _id: id,
            name: found.name,
            city: found.city,
            location: found.location,
            image: found.image,
            price: found.price,
            priceUnit: found.priceUnit,
            services: found.services,
            vegPrice: found.vegPrice,
            nonVegPrice: found.nonVegPrice,
            capacity: found.capacity,
            rooms: found.rooms,
            venueTypes: found.venueTypes,
            features: found.features || [],
            rating: found.rating || 4.5,
            reviews: found.reviews || 10,
            phone: found.phone || '+91 1234567890',
            email: found.email || 'vendor@example.com',
            description: found.description || 'Experience exceptional service with our premium offerings. We are committed to providing the best quality and memorable experiences for your special occasions.',
            website: found.website || 'www.vendorwebsite.com',
          });
        }
      });
  }, [API_BASE, id, type]);

  const fetchVendorCalendar = async (vendorId) => {
    if (!vendorId) {
      console.warn('No vendorId provided for calendar fetch');
      setVendorCalendar([]);
      return;
    }
    
    try {
      // Use public endpoint to get vendor's calendar without authentication
      const url = `${API_BASE}/vendor/${vendorId}/calendar`;
      console.log('Fetching calendar from:', url);
      
      const res = await fetch(url);
      
      if (!res.ok) {
        console.error('Failed to fetch calendar:', res.status, res.statusText);
        setVendorCalendar([]);
        return;
      }
      
        const data = await res.json();
      const calendars = data.calendars || [];
      
      // Normalize dates when fetching to ensure consistent format
      // Backend sends dates as ISO strings, we'll store them as Date objects for consistent handling
      const normalizedCalendars = calendars.map(cal => {
        if (!cal || !cal.date) {
          console.warn('Calendar entry missing date:', cal);
          return null;
        }
        
        try {
          // Parse the date - backend sends ISO strings
          const dateObj = new Date(cal.date);
          
          if (isNaN(dateObj.getTime())) {
            console.warn('Invalid date in calendar entry:', cal.date, typeof cal.date);
            return null;
          }
          
          return {
            ...cal,
            date: dateObj, // Store as Date object for consistent handling
            // Ensure status is valid
            status: cal.status || 'available'
          };
        } catch (error) {
          console.error('Error parsing calendar entry date:', error, cal);
          return null;
        }
      }).filter(cal => cal !== null); // Remove invalid entries
      
      console.log(`Fetched ${normalizedCalendars.length} calendar entries for vendor ${vendorId}`);
      if (normalizedCalendars.length > 0) {
        // Log first entry for debugging (without calling normalizeCalendarDate here to avoid hoisting issues)
        const firstEntry = normalizedCalendars[0];
        const firstDate = firstEntry.date instanceof Date ? firstEntry.date : new Date(firstEntry.date);
        console.log('Sample calendar entry:', {
          originalDate: firstEntry.date,
          dateType: typeof firstEntry.date,
          parsedDate: firstDate,
          dateString: firstDate.toISOString(),
          status: firstEntry.status,
          reason: firstEntry.reason
        });
      }
      
      setVendorCalendar(normalizedCalendars);
      // Validation will be handled by useEffect when calendar and form.eventDate change
    } catch (error) {
      console.error('Error fetching vendor calendar:', error);
      setVendorCalendar([]); // Set empty array on error
    }
  };

  // Helper function to normalize date to YYYY-MM-DD format (consistent with calendar display)
  // Handles timezone issues by using local date components
  const normalizeDateStr = (dateValue) => {
    if (!dateValue) return null;
    try {
      // If it's already a string in YYYY-MM-DD format, return it
      if (typeof dateValue === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateValue.trim())) {
        return dateValue.trim();
      }
      
      // Parse the date value
      let date;
      if (typeof dateValue === 'string') {
        // If it's a date string, parse it
        date = new Date(dateValue);
      } else if (dateValue instanceof Date) {
        date = dateValue;
      } else {
        date = new Date(dateValue);
      }
      
      if (isNaN(date.getTime())) {
        console.warn('Invalid date:', dateValue);
        return null;
      }
      
      // Use local date components to avoid timezone issues
      // This ensures the date matches what the user sees in their timezone
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    } catch (e) {
      console.error('Error normalizing date:', e, dateValue);
      return null;
    }
  };

  // Helper to normalize calendar date from database (handles timezone)
  const normalizeCalendarDate = (dbDate) => {
    if (!dbDate) {
      console.warn('normalizeCalendarDate: No date provided');
      return null;
    }
    
    try {
      // Handle both Date objects and date strings
      let date;
      if (dbDate instanceof Date) {
        date = dbDate;
      } else if (typeof dbDate === 'string') {
        // If it's already in YYYY-MM-DD format, return it
        if (/^\d{4}-\d{2}-\d{2}$/.test(dbDate.trim())) {
          return dbDate.trim();
        }
        date = new Date(dbDate);
      } else {
        date = new Date(dbDate);
      }
      
      if (isNaN(date.getTime())) {
        console.warn('normalizeCalendarDate: Invalid date:', dbDate);
        return null;
      }
      
      // Use local date components to match user's timezone
      // This ensures the date shown to user matches database date regardless of timezone
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const normalized = `${year}-${month}-${day}`;
      
      return normalized;
    } catch (e) {
      console.error('Error normalizing calendar date:', e, dbDate, typeof dbDate);
      return null;
    }
  };

  // Helper function to check if a date is blocked (frozen_manual) or booked (frozen_auto)
  // Uses the SAME date comparison logic as the calendar display for consistency
  const isDateBlocked = (dateStr) => {
    if (!dateStr || !dateStr.trim()) return false;
    if (!vendorCalendar || !Array.isArray(vendorCalendar) || vendorCalendar.length === 0) {
      // Can't definitively say it's available if calendar not loaded
      return false;
    }
    
    // Normalize input date using local timezone
    const normalizedInput = normalizeDateStr(dateStr);
    if (!normalizedInput) {
      console.warn('Could not normalize input date:', dateStr);
      return false;
    }
    
    // Check against vendor calendar entries - USE SAME LOGIC AS CALENDAR DISPLAY
    const calendarEntry = vendorCalendar.find(c => {
      if (!c || !c.date) return false;
      
      // Normalize calendar date using local timezone (same as calendar display)
      const calDateNormalized = normalizeCalendarDate(c.date);
      if (!calDateNormalized) return false;
      
      // Compare normalized dates (case-insensitive string comparison)
      const matches = calDateNormalized === normalizedInput;
      return matches;
    });
    
    // Returns true for both blocked (frozen_manual) and booked (frozen_auto) dates
    if (calendarEntry && calendarEntry.status) {
      const isBlocked = calendarEntry.status === 'frozen_manual' || calendarEntry.status === 'frozen_auto';
      
      return isBlocked;
    }
    
    return false;
  };

  // Helper function to get blocked/booked dates as an array for date input
  const getBlockedDates = () => {
    return vendorCalendar
      .filter(c => c.status === 'frozen_manual' || c.status === 'frozen_auto')
      .map(c => normalizeCalendarDate(c.date))
      .filter(Boolean); // Remove null values
  };

  // Helper function to get status text for blocked/booked dates
  // Uses same date comparison as calendar and isDateBlocked for consistency
  const getDateStatusText = (dateStr) => {
    if (!dateStr) return null;
    if (!vendorCalendar || !Array.isArray(vendorCalendar) || vendorCalendar.length === 0) return null;
    
    const normalizedInput = normalizeDateStr(dateStr);
    if (!normalizedInput) return null;
    
    const calendarEntry = vendorCalendar.find(c => {
      if (!c || !c.date) return false;
      // Use exact same date comparison as calendar display and isDateBlocked
      const calDateNormalized = normalizeCalendarDate(c.date);
      return calDateNormalized === normalizedInput;
    });
    
    if (!calendarEntry || !calendarEntry.status) return null;
    return calendarEntry.status === 'frozen_auto' ? 'booked' : 'blocked';
  };

  // Helper function to check if date should show as available (explicit check)
  const isDateAvailable = (dateStr) => {
    if (!dateStr || !dateStr.trim()) return false;
    if (!vendorCalendar || !Array.isArray(vendorCalendar) || vendorCalendar.length === 0) {
      return false; // Can't confirm availability if calendar not loaded
    }
    // Date is available only if it's NOT blocked
    return !isDateBlocked(dateStr);
  };

  // Helper function to format date as YYYY-MM-DD
  const formatDateForInput = (date) => {
    if (!date) return "";
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const handleDateClick = (dayData) => {
    // Only allow clicking available dates (not booked/blocked/other month)
    if (dayData.otherMonth || dayData.booked || dayData.blocked) {
      return;
    }
    
    setSelectedDate(dayData);
    setSelectedCalendarEntry(dayData.calendarEntry || null);
    
    // Auto-populate the event date in the form if booking form is open
    if (showBookingForm) {
      const dateStr = formatDateForInput(dayData.fullDate);
      update('eventDate', dateStr);
      setDateError(""); // Clear any previous date errors
    }
  };

  const handleDateChange = (value) => {
    // Handle empty value
    if (!value || !value.trim()) {
      setForm((p) => ({ ...p, eventDate: '' }));
      setDateError("");
      return;
    }
    
    // Wait for calendar to load before validating - prevents false positives
    if (!vendorCalendar || !Array.isArray(vendorCalendar) || vendorCalendar.length === 0) {
      // Calendar not loaded yet, set date but will validate when calendar loads via useEffect
      setForm((p) => ({ ...p, eventDate: value }));
      setDateError("");
      return;
    }
    
    // Now validate using unified date comparison (same as calendar display)
    if (isDateBlocked(value)) {
      const statusText = getDateStatusText(value);
      const displayText = statusText === 'booked' ? 'already booked' : 'blocked';
      
      // Show clear error message for both booked and blocked dates
      setDateError(`This date is ${displayText} and not available for booking. Please select another date.`);
      setToast(`⚠ This date is ${displayText}! Please choose an available date.`);
      setTimeout(() => setToast(''), 4000);
      
      // IMMEDIATELY clear the blocked/booked date - don't allow it to be set in form state
      setForm((p) => ({ ...p, eventDate: '' }));
      setSelectedDate(null);
      
      // Force clear any DOM input value to ensure UI reflects cleared state
      setTimeout(() => {
        const dateInput = document.querySelector('input[type="date"]');
        if (dateInput && dateInput.value === value) {
          dateInput.value = '';
        }
      }, 0);
      
      return;
    }
    
    // Valid date - update form and clear errors
    setForm((p) => ({ ...p, eventDate: value }));
    setDateError("");
    
    // Also update selectedDate if it matches (find in current month's calendar)
    if (value) {
      // Create a date object from the value
      const dateObj = new Date(value + 'T00:00:00'); // Ensure same timezone
      const valueMonth = dateObj.getMonth();
      const valueYear = dateObj.getFullYear();
      
      // Only update selectedDate if it's in the current displayed month
      if (valueMonth === currentMonth && valueYear === currentYear) {
        // Find matching day in current calendar view
        const firstDay = new Date(valueYear, valueMonth, 1).getDay();
        const dayNum = dateObj.getDate();
        
        // Check if this date exists in vendorCalendar as available
        const dateStr = dateObj.toISOString().split('T')[0];
        const calendarEntry = vendorCalendar.find(c => {
          const calDate = new Date(c.date).toISOString().split('T')[0];
          return calDate === dateStr;
        });
        
        // Only set if not blocked/booked
        if (!calendarEntry || (calendarEntry.status !== 'frozen_manual' && calendarEntry.status !== 'frozen_auto')) {
          const matchingDay = {
            day: dayNum,
            otherMonth: false,
            booked: false,
            blocked: false,
            fullDate: dateObj,
            calendarEntry: calendarEntry || null
          };
          setSelectedDate(matchingDay);
        }
      }
    }
  };

  const update = (k, v) => {
    if (k === 'eventDate') {
      handleDateChange(v);
    } else {
      setForm((p) => ({ ...p, [k]: v }));
    }
  };

  const bookNow = async (e) => {
    e.preventDefault();
    if (!service?._id) return;
    
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (!token) {
      setToast('Please login to book this service');
      setTimeout(() => {
        setToast('');
        // Redirect to login page
        window.location.href = '/?page=login';
      }, 2000);
      return;
    }
    
    // Validate user data is available
    if (!userData || !userData.name || !userData.email || !userData.mobile) {
      setToast('Please ensure your profile is complete (name, email, phone) before booking.');
      // Fetch user data again to refresh
      fetch(`${API_BASE}/users/me`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(r => r.json())
        .then(data => {
          if (data.user) {
            setUserData({
              name: data.user.name || '',
              email: data.user.email || '',
              mobile: data.user.mobile || data.user.phone || ''
            });
          }
        });
      setTimeout(() => setToast(''), 3000);
      return;
    }
    
    // Validate that selected date is not blocked or booked (double-check before submission)
    if (!form.eventDate) {
      setToast('Please select an event date.');
      setTimeout(() => setToast(''), 3000);
      return;
    }
    
    if (isDateBlocked(form.eventDate)) {
      // Final validation - prevent submission with blocked/booked dates
      const statusText = getDateStatusText(form.eventDate);
      const displayText = statusText === 'booked' ? 'already booked' : 'blocked';
      
      setDateError(`This date is ${displayText} and not available for booking.`);
      setToast(`⚠ Cannot book: This date is ${displayText}! Please select an available date from the calendar.`);
      
      // Immediately clear the blocked/booked date from form
      setForm((p) => ({ ...p, eventDate: '' }));
      setSelectedDate(null);
      
      // Also clear DOM input
      const dateInput = document.querySelector('input[type="date"][name="eventDate"], input[type="date"]');
      if (dateInput) {
        dateInput.value = '';
      }
      
      setTimeout(() => setToast(''), 4000);
      return;
    }
    
    // Calculate review deadline (48 hours from now)
    const reviewDeadline = new Date();
    reviewDeadline.setHours(reviewDeadline.getHours() + 48);
    
    try {
      const res = await fetch(`${API_BASE}/vendor-services/${service._id}/orders`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          ...form, 
          fromName: userData?.name || '',
          fromEmail: userData?.email || '',
          fromPhone: userData?.mobile || '',
          type: 'booking',
          reviewDeadline: reviewDeadline.toISOString()
        })
      });
      const data = await res.json();
      
      if (!res.ok) {
        // If error is due to authentication, redirect to login
        if (res.status === 401) {
          setToast('Session expired. Please login again.');
          setTimeout(() => {
            localStorage.removeItem('token');
            window.location.href = '/?page=login';
          }, 2000);
          return;
        }
        return setToast(data.message || 'Booking failed');
      }
      
      // Show confirmation popup
      setShowConfirmationPopup(true);
      setShowBookingForm(false);
      
      // Reset form after a delay
      setTimeout(() => {
        setForm({ message: "", eventType: "", eventDate: "", eventTime: "", guestCount: "" });
      }, 1000);
    } catch (error) {
      console.error('Booking error:', error);
      setToast('Failed to submit booking. Please try again.');
      setTimeout(() => setToast(''), 3000);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!service?._id) return;
    
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (!token) {
      setToast('Please login to send a message');
      setTimeout(() => {
        setToast('');
        window.location.href = '/?page=login';
      }, 2000);
      return;
    }
    
    // Validate user data is available
    if (!userData || !userData.name || !userData.email || !userData.mobile) {
      setToast('Please ensure your profile is complete before sending a message.');
      // Fetch user data again to refresh
      fetch(`${API_BASE}/users/me`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(r => r.json())
        .then(data => {
          if (data.user) {
            setUserData({
              name: data.user.name || '',
              email: data.user.email || '',
              mobile: data.user.mobile || data.user.phone || ''
            });
          }
        });
      setTimeout(() => setToast(''), 3000);
      return;
    }
    
    try {
    const res = await fetch(`${API_BASE}/vendor-services/${service._id}/orders`, {
      method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          fromName: userData?.name || '',
          fromEmail: userData?.email || '',
          fromPhone: userData?.mobile || '',
          message: form.message, 
          type: 'message' 
        })
    });
    const data = await res.json();
      
      if (!res.ok) {
        if (res.status === 401) {
          setToast('Session expired. Please login again.');
          setTimeout(() => {
            localStorage.removeItem('token');
            window.location.href = '/?page=login';
          }, 2000);
          return;
        }
        return setToast(data.message || 'Failed');
      }
      
      setToast('Message sent successfully!');
      setTimeout(() => {
        setToast('');
        setShowBookingForm(false);
      }, 2000);
    } catch (error) {
      console.error('Message error:', error);
      setToast('Failed to send message. Please try again.');
      setTimeout(() => setToast(''), 3000);
    }
  };

  // Chat messaging functions
  const openChatPanel = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setToast('Please login to send a message');
      setTimeout(() => {
        setToast('');
        window.location.href = '/?page=login';
      }, 2000);
      return;
    }

    // Get user ID from token
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      setUserId(payload.id);
      
      // Fetch existing messages
      if (service?.vendorId) {
        const response = await fetch(`${API_BASE}/messages/${payload.id}/${service.vendorId}`);
        if (response.ok) {
          const data = await response.json();
          setMessages(data.messages || []);
        }
      }
      
      setShowChatPanel(true);
    } catch (error) {
      console.error('Error opening chat:', error);
      setToast('Failed to open chat');
    }
  };

  const sendChatMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !userId || !service?.vendorId) return;

    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`${API_BASE}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          receiverId: service.vendorId,
          message: newMessage
        })
      });

      if (response.ok) {
        const data = await response.json();
        setMessages([...messages, data.message]);
        setNewMessage("");
      } else {
        setToast('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setToast('Failed to send message');
    }
  };

  const handlePrevMonth = () => {
    setCurrentMonth((prev) => {
      if (prev === 0) {
        setCurrentYear((y) => y - 1);
        return 11;
      }
      return prev - 1;
    });
  };

  const handleNextMonth = () => {
    setCurrentMonth((prev) => {
      if (prev === 11) {
        setCurrentYear((y) => y + 1);
        return 0;
      }
      return prev + 1;
    });
  };

  // Refresh calendar when month/year changes or service vendorId changes
  useEffect(() => {
    if (service?.vendorId) {
      // Convert vendorId to string if needed
      const vendorIdStr = service.vendorId.toString ? service.vendorId.toString() : service.vendorId;
      fetchVendorCalendar(vendorIdStr);
    }
  }, [currentMonth, currentYear, service?.vendorId]);

  // Safety check: Clear eventDate and set error if it becomes blocked/booked (e.g., due to calendar update)
  // This runs whenever calendar loads or eventDate changes
  useEffect(() => {
    if (form.eventDate && vendorCalendar && Array.isArray(vendorCalendar) && vendorCalendar.length > 0) {
      // Use EXACT same date normalization as calendar display
      const normalizedInput = normalizeDateStr(form.eventDate);
      if (!normalizedInput) return;
      
      // Find calendar entry using EXACT same logic as getDaysInMonth calendar rendering
      const calendarEntry = vendorCalendar.find(c => {
        if (!c || !c.date) return false;
        // Use same normalization function as calendar display
        const calDateNormalized = normalizeCalendarDate(c.date);
        return calDateNormalized === normalizedInput;
      });
      
      // Check if date is blocked or booked
      const isBlocked = calendarEntry && (
        calendarEntry.status === 'frozen_manual' || 
        calendarEntry.status === 'frozen_auto'
      );
      
      if (isBlocked) {
        const statusText = calendarEntry.status === 'frozen_auto' ? 'booked' : 'blocked';
        const displayText = statusText === 'booked' ? 'already booked' : 'blocked';
        
        setDateError(`This date is ${displayText} and not available for booking.`);
        setToast(`⚠ This date is ${displayText}! Clearing selection.`);
        
        // Clear the blocked/booked date IMMEDIATELY
        setForm((p) => ({ ...p, eventDate: '' }));
        setSelectedDate(null);
        
        // Force clear DOM input as well
        setTimeout(() => {
          const dateInput = document.querySelector('input[type="date"]');
          if (dateInput) {
            dateInput.value = '';
          }
        }, 0);
        
        setTimeout(() => setToast(''), 3000);
      } else if (dateError) {
        // Clear error if date is now valid (not blocked/booked)
        setDateError("");
      }
    }
  }, [vendorCalendar, form.eventDate]);

  const getDaysInMonth = () => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const days = [];
    
    const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();
    for (let i = firstDay - 1; i >= 0; i--) {
      const dayDate = new Date(currentYear, currentMonth - 1, prevMonthDays - i);
      days.push({ day: prevMonthDays - i, otherMonth: true, booked: false, blocked: false, fullDate: dayDate });
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
      const dayDate = new Date(currentYear, currentMonth, i);
      // Use same normalization function for consistency (handles Date objects)
      const dateStr = normalizeDateStr(dayDate);
      
      // Check if this date is in vendor calendar (blocked or booked)
      // Use same normalization as validation functions
      const calendarEntry = vendorCalendar.find(c => {
        if (!c || !c.date) return false;
        const calDateNormalized = normalizeCalendarDate(c.date);
        return calDateNormalized === dateStr;
      });
      
      const isBooked = calendarEntry?.status === 'frozen_auto';
      const isBlocked = calendarEntry?.status === 'frozen_manual';
      
      days.push({ 
        day: i, 
        otherMonth: false, 
        booked: isBooked,
        blocked: isBlocked,
        isToday: new Date().getDate() === i && new Date().getMonth() === currentMonth && new Date().getFullYear() === currentYear,
        fullDate: dayDate,
        calendarEntry: calendarEntry
      });
    }
    
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      const dayDate = new Date(currentYear, currentMonth + 1, i);
      days.push({ day: i, otherMonth: true, booked: false, fullDate: dayDate });
    }
    
    return days;
  };

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  if (!service) return <div style={{ padding: 24 }}>Loading...</div>;

  return (
    <div className="vendor-detail-page">
      {toast && (
        <div className="success-toast floating-toast">{toast}</div>
      )}

      {/* Hero Section */}
      <div className="vendor-hero-header">
        <div className="hero-image-wrapper">
          <img src={service.image} alt={service.name} className="hero-image" />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="hero-rating">
            <FaStar /> {service.rating} ({service.reviews} reviews)
          </div>
          <h1 className="hero-title">{service.name}</h1>
          <p className="hero-location">
            <FaMapMarkerAlt /> {service.city}{service.location ? `, ${service.location}` : ''}
          </p>
              {(service.vegPrice || service.nonVegPrice) && (
            <div className="hero-pricing">
              {service.vegPrice && <span className="price-tag">Veg: {service.vegPrice}</span>}
              {service.nonVegPrice && <span className="price-tag">Non-Veg: {service.nonVegPrice}</span>}
                </div>
              )}
            </div>
          </div>

             <div className="vendor-content-wrapper">
         <div className="vendor-main-column">
           {/* Vendor Information */}
          {service.vendor && (
            <div className="service-info-card">
              <h2 className="card-title">Business Information</h2>
              <div className="service-info-grid">
                {service.vendor.businessName && (
                  <div className="info-item">
                    <div className="info-icon"><FaInfoCircle /></div>
                    <div>
                      <h4>Business Name</h4>
                      <p>{service.vendor.businessName}</p>
                    </div>
                  </div>
                )}
                {service.vendor.contactName && (
                  <div className="info-item">
                    <div className="info-icon"><FaUsers /></div>
                    <div>
                      <h4>Contact Person</h4>
                      <p>{service.vendor.contactName}</p>
                    </div>
                  </div>
                )}
                {service.vendor.city && (
                  <div className="info-item">
                    <div className="info-icon"><FaMapMarkerAlt /></div>
                    <div>
                      <h4>Location</h4>
                      <p>{service.vendor.city}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* About Section */}
          <div className="service-info-card">
            <h2 className="card-title">About This Service</h2>
            <p className="about-description">
              {service.description || 'Experience exceptional service with our premium offerings. We are committed to providing the best quality and memorable experiences for your special occasions. Our team of professionals ensures every detail is perfect, making your event truly special and unforgettable.'}
            </p>
          </div>

          {/* Contact Information */}
          <div className="service-info-card">
            <h2 className="card-title">Contact Information</h2>
            <div className="contact-details-grid">
              {service.vendor?.phone && (
                <div className="contact-detail-item">
                  <div className="contact-icon phone-icon">
                    <FaPhone />
                  </div>
                  <div className="contact-info">
                    <h4>Phone</h4>
                    <p>{service.vendor.phone}</p>
                    <a href={`tel:${service.vendor.phone}`} className="contact-link">Call Now</a>
                  </div>
                </div>
              )}

              {service.vendor?.email && (
                <div className="contact-detail-item">
                  <div className="contact-icon email-icon">
                    <FaEnvelope />
                  </div>
                  <div className="contact-info">
                    <h4>Email</h4>
                    <p>{service.vendor.email}</p>
                    <a href={`mailto:${service.vendor.email}`} className="contact-link">Send Email</a>
                  </div>
                </div>
              )}

              {service.vendor?.phone && (
                <div className="contact-detail-item">
                  <div className="contact-icon whatsapp-icon">
                    <FaWhatsapp />
                  </div>
                  <div className="contact-info">
                    <h4>WhatsApp</h4>
                    <p>{service.vendor.phone}</p>
                    <a href={`https://wa.me/${service.vendor.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="contact-link">Chat Now</a>
                  </div>
            </div>
          )}

              {service.website && (
                <div className="contact-detail-item">
                  <div className="contact-icon website-icon">
                    <FaGlobe />
                  </div>
                  <div className="contact-info">
                    <h4>Website</h4>
                    <p>{service.website}</p>
                    <a href={`https://${service.website.replace(/^https?:\/\//, '')}`} target="_blank" rel="noopener noreferrer" className="contact-link">Visit Website</a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Tags */}
          {(service.venueTypes?.length > 0 || service.features?.length > 0) && (
            <div className="service-info-card">
          {service.venueTypes?.length > 0 && (
                <div>
                  <h3 className="tags-heading">Venue Types</h3>
                  <div className="tags-container">
                    {service.venueTypes.map((type, i) => (
                      <span key={i} className="service-tag">{type}</span>
                    ))}
                  </div>
            </div>
          )}
          {service.features?.length > 0 && (
                <div style={{ marginTop: '20px' }}>
                  <h3 className="tags-heading">Features</h3>
                  <div className="tags-container">
                    {service.features.map((feature, i) => (
                      <span key={i} className="feature-tag">
                        <FaCheck /> {feature}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Calendar - Small & Compact */}
          <div className="service-info-card">
            <div className="calendar-header-small">
              <h2 className="card-title" style={{ margin: 0 }}>Check Availability</h2>
              <div className="calendar-nav-small">
                <button onClick={handlePrevMonth} className="calendar-nav-btn-small">&lt;</button>
                <span className="calendar-month-small">{months[currentMonth]} {currentYear}</span>
                <button onClick={handleNextMonth} className="calendar-nav-btn-small">&gt;</button>
              </div>
            </div>
            
            <div className="calendar-compact">
              <div className="calendar-weekdays-compact">
                <div className="weekday-compact">S</div>
                <div className="weekday-compact">M</div>
                <div className="weekday-compact">T</div>
                <div className="weekday-compact">W</div>
                <div className="weekday-compact">T</div>
                <div className="weekday-compact">F</div>
                <div className="weekday-compact">S</div>
              </div>
              <div className="calendar-days-compact">
                {getDaysInMonth().map((day, idx) => {
                  const isSelected = selectedDate?.fullDate && day.fullDate && 
                    selectedDate.fullDate.getTime() === day.fullDate.getTime();
                  
                  return (
                    <div
                      key={idx}
                      className={`calendar-day-compact ${day.otherMonth ? 'other-month' : ''} ${day.isToday ? 'today' : ''} ${day.booked ? 'booked' : ''} ${day.blocked ? 'blocked' : ''} ${isSelected ? 'selected' : ''}`}
                      onClick={() => !day.otherMonth && !day.booked && !day.blocked && handleDateClick(day)}
                      title={day.calendarEntry ? 
                        `${day.calendarEntry.status === 'frozen_auto' ? 'Booked - ' : 'Blocked - '}${day.calendarEntry.reason || 'Not available'}` : 
                        'Available'}
                    >
                      {day.day}
                    </div>
                  );
                })}
              </div>
              {selectedDate && (
                <div className="selected-date-text">
                  {selectedDate.booked ? (
                    <span style={{ color: '#e74c3c' }}>
                      ⚠ {months[currentMonth]} {selectedDate.day}, {currentYear} - Already Booked
                    </span>
                  ) : selectedDate.blocked ? (
                    <span style={{ color: '#e67e22' }}>
                      ⚠ {months[currentMonth]} {selectedDate.day}, {currentYear} - Blocked
                    </span>
                  ) : (
                    <span>
                  Selected: {months[currentMonth]} {selectedDate.day}, {currentYear}
                    </span>
                  )}
                </div>
              )}
        </div>

            <div className="calendar-legend-compact">
              <div className="legend-compact"><div className="legend-dot-compact available"></div> Available</div>
              <div className="legend-compact"><div className="legend-dot-compact blocked"></div> Blocked</div>
              <div className="legend-compact"><div className="legend-dot-compact booked"></div> Booked</div>
            </div>
          </div>

          {/* Event Details Section - Show when booked date is selected */}
          {selectedCalendarEntry && selectedCalendarEntry.status === 'frozen_auto' && (
            <div className="service-info-card" style={{ marginTop: '20px' }}>
              <h2 className="card-title">Event Details</h2>
              <div className="event-details-grid">
                <div className="detail-item">
                  <div className="detail-label">Event</div>
                  <div className="detail-value">{selectedCalendarEntry.serviceName || 'Service'}</div>
                </div>
                {selectedCalendarEntry.userName && (
                  <div className="detail-item">
                    <div className="detail-label">Client</div>
                    <div className="detail-value">{selectedCalendarEntry.userName}</div>
                  </div>
                )}
                {selectedCalendarEntry.eventId?.eventTime && (
                  <div className="detail-item">
                    <div className="detail-label">Time</div>
                    <div className="detail-value">{selectedCalendarEntry.eventId.eventTime}</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="service-info-card">
            <div className="action-buttons-row">
              <button onClick={() => {
                setShowBookingForm(!showBookingForm);
                // If opening form and a date is selected, populate it
                if (!showBookingForm && selectedDate && !selectedDate.booked && !selectedDate.blocked && !selectedDate.otherMonth) {
                  const dateStr = formatDateForInput(selectedDate.fullDate);
                  update('eventDate', dateStr);
                }
              }} className="btn-book-now-main">
                <FaCalendarAlt /> Book Now
              </button>
              <button onClick={openChatPanel} className="btn-message-main">
                <FaEnvelope /> Send Message
              </button>
                </div>
                </div>
              </div>

        {/* Booking Form Sidebar */}
        {showBookingForm && (
          <div className="booking-form-sidebar">
            <div className="booking-form-card-stylish">
              <h2 className="form-title-stylish">Book This Service</h2>
              {userData && (
                <div style={{ marginBottom: '20px', padding: '15px', background: '#f8f9ff', borderRadius: '10px', border: '1px solid #e8ebff' }}>
                  <div style={{ fontSize: '0.9rem', fontWeight: '600', color: '#667eea', marginBottom: '10px' }}>Your Details</div>
                  <div style={{ fontSize: '0.85rem', color: '#4a5568' }}>
                    <div style={{ marginBottom: '6px' }}><strong>Name:</strong> {userData.name || 'N/A'}</div>
                    <div style={{ marginBottom: '6px' }}><strong>Email:</strong> {userData.email || 'N/A'}</div>
                    <div><strong>Phone:</strong> {userData.mobile || 'N/A'}</div>
                </div>
                </div>
              )}
              <form onSubmit={bookNow} className="booking-form-stylish">
                <div className="form-row-stylish">
                  <div className="form-group-stylish">
                    <label>Event Type *</label>
                    <select value={form.eventType} onChange={(e) => update('eventType', e.target.value)} required>
                      <option value="">Select</option>
                      <option value="Wedding">Wedding</option>
                      <option value="Birthday">Birthday</option>
                      <option value="Corporate">Corporate Event</option>
                      <option value="Anniversary">Anniversary</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-group-stylish">
                    <label>Guests *</label>
                    <input type="number" value={form.guestCount} onChange={(e) => update('guestCount', e.target.value)} required min="1" />
                  </div>
                </div>

                <div className="form-row-stylish">
                  <div className="form-group-stylish">
                    <label>Event Date *</label>
                    <input 
                      type="date" 
                      value={form.eventDate} 
                      onChange={(e) => {
                        const newValue = e.target.value;
                        // Always call handleDateChange which will validate and clear if blocked
                        handleDateChange(newValue);
                      }}
                      onBlur={(e) => {
                        // Validate again on blur to catch any edge cases (paste, manual typing, etc.)
                        const value = e.target.value;
                        if (value && isDateBlocked(value)) {
                          // Force clear both the DOM input and form state
                          e.target.value = '';
                          handleDateChange('');
                        }
                      }}
                      onInput={(e) => {
                        // Additional validation on input event - catches booked/blocked dates immediately
                        const value = e.target.value;
                        if (value && isDateBlocked(value)) {
                          // Clear immediately after input is processed
                          setTimeout(() => {
                            e.target.value = '';
                            handleDateChange('');
                          }, 0);
                        }
                      }}
                      onKeyUp={(e) => {
                        // Additional check on key up for any remaining edge cases
                        if (e.key === 'Enter' || e.key === 'Tab') {
                          const value = e.target.value;
                          if (value && isDateBlocked(value)) {
                            e.target.value = '';
                            handleDateChange('');
                          }
                        }
                      }}
                      required 
                      min={new Date().toISOString().split('T')[0]}
                      className={dateError ? 'error-input' : ''}
                      title={dateError || "Select an available date (blocked/booked dates are not selectable)"}
                    />
                    {dateError && (
                      <div className="error-message" style={{ color: '#e74c3c', fontSize: '0.875rem', marginTop: '0.25rem', fontWeight: '600' }}>
                        ⚠ {dateError}
                      </div>
                    )}
                    {form.eventDate && (
                      <>
                        {/* Show loading state if calendar not loaded yet */}
                        {vendorCalendar.length === 0 && !dateError ? (
                          <div style={{ fontSize: '0.875rem', color: '#666', marginTop: '0.25rem', fontStyle: 'italic' }}>
                            Checking availability...
                          </div>
                        ) : null}
                        
                        {/* Show warning/success - Use isDateBlocked function directly for consistency */}
                        {(() => {
                          if (!form.eventDate || !form.eventDate.trim()) return null;
                          if (vendorCalendar.length === 0) return null;
                          if (dateError) return null; // Error message already showing
                          
                          // Use the isDateBlocked function directly - this ensures 100% consistency
                          const blocked = isDateBlocked(form.eventDate);
                          
                          if (blocked) {
                            const statusText = getDateStatusText(form.eventDate);
                            const displayText = statusText === 'booked' ? 'already booked' : 'blocked';
                            return (
                              <div style={{ fontSize: '0.875rem', color: '#e74c3c', marginTop: '0.25rem', fontWeight: '600' }}>
                                ⚠ This date is {displayText} and not available
                              </div>
                            );
                          }
                          
                          // Only show success if explicitly NOT blocked and calendar is loaded
                          return (
                            <div style={{ fontSize: '0.875rem', color: '#27ae60', marginTop: '0.25rem', fontWeight: '500' }}>
                              ✓ Date available for booking
                            </div>
                          );
                        })()}
                      </>
                    )}
                    <div style={{ fontSize: '0.75rem', color: '#666', marginTop: '0.25rem', fontStyle: 'italic' }}>
                      💡 Tip: Click an available date on the calendar above to auto-select. Blocked and booked dates are automatically prevented.
                    </div>
                  </div>
                  <div className="form-group-stylish">
                    <label>Event Time *</label>
                    <input type="time" value={form.eventTime} onChange={(e) => update('eventTime', e.target.value)} required />
                </div>
              </div>

                <div className="form-group-stylish">
                  <label>Additional Message</label>
                  <textarea value={form.message} onChange={(e) => update('message', e.target.value)} rows="3" placeholder="Any special requirements..."></textarea>
                </div>

                <button type="submit" className="btn-submit-booking">
                  <FaCheck /> Book Now
                </button>
            </form>
          </div>
        </div>
        )}
      </div>

      {/* Booking Confirmation Popup */}
      {showConfirmationPopup && (
        <div className="booking-confirmation-popup-overlay">
          <div className="booking-confirmation-popup">
            <div className="popup-icon success-icon">
              <FaCheck />
            </div>
            <h2 className="popup-title">Booking Request Sent!</h2>
            <p className="popup-message">
              Your booking request has been successfully submitted to the vendor. 
              The vendor will review and respond to your request within <strong>24-48 hours</strong>.
            </p>
            <div className="popup-details">
              <h3>What happens next?</h3>
              <ul>
                <li>The vendor will review your booking request</li>
                <li>You'll receive a confirmation email once they respond</li>
                <li>Check your email for updates on the booking status</li>
              </ul>
            </div>
            <button onClick={() => setShowConfirmationPopup(false)} className="popup-close-btn">
              Got it!
            </button>
      </div>
        </div>
      )}

      {/* Chat Panel Sidebar */}
      {showChatPanel && (
        <div className="chat-panel-container">
          <div className="chat-panel-header">
            <h3>Chat with {service?.vendor?.businessName || service?.vendor?.contactName || 'Vendor'}</h3>
            <button className="chat-close-btn" onClick={() => setShowChatPanel(false)}>×</button>
          </div>
          <div className="chat-messages-container">
            {messages.map((msg, idx) => (
              <div key={idx} className={`chat-message ${msg.senderId === userId ? 'sent' : 'received'}`}>
                <div className="chat-message-content">{msg.message}</div>
                <div className="chat-message-time">{new Date(msg.createdAt).toLocaleString()}</div>
              </div>
            ))}
          </div>
          <form onSubmit={sendChatMessage} className="chat-input-form">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="chat-input"
            />
            <button type="submit" className="chat-send-btn">Send</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default VendorDetailPage;


