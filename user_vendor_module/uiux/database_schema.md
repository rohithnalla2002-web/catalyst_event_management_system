# Event Vendor Dashboard - Snowflake Schema Design

## Fact Tables

### 1. FactBookings
Primary fact table for event bookings
```sql
CREATE TABLE FactBookings (
    booking_id INT PRIMARY KEY,
    vendor_id INT,
    client_id INT,
    service_id INT,
    event_id INT,
    location_id INT,
    payment_id INT,
    booking_date_id INT,
    event_date_id INT,
    total_amount DECIMAL(10,2),
    paid_amount DECIMAL(10,2),
    balance_amount DECIMAL(10,2),
    guest_count INT,
    status_id INT,
    booking_source_id INT,
    FOREIGN KEY (vendor_id) REFERENCES DimVendors(vendor_id),
    FOREIGN KEY (client_id) REFERENCES DimClients(client_id),
    FOREIGN KEY (service_id) REFERENCES DimServices(service_id),
    FOREIGN KEY (event_id) REFERENCES DimEvents(event_id),
    FOREIGN KEY (location_id) REFERENCES DimLocations(location_id),
    FOREIGN KEY (payment_id) REFERENCES DimPayments(payment_id),
    FOREIGN KEY (booking_date_id) REFERENCES DimDates(date_id),
    FOREIGN KEY (event_date_id) REFERENCES DimDates(date_id),
    FOREIGN KEY (status_id) REFERENCES DimStatus(status_id),
    FOREIGN KEY (booking_source_id) REFERENCES DimBookingSources(source_id)
);
```

### 2. FactPayments
Tracks all payment transactions
```sql
CREATE TABLE FactPayments (
    payment_id INT PRIMARY KEY,
    booking_id INT,
    vendor_id INT,
    client_id INT,
    payment_date_id INT,
    payment_method_id INT,
    payment_status_id INT,
    amount DECIMAL(10,2),
    transaction_fee DECIMAL(10,2),
    net_amount DECIMAL(10,2),
    payment_type_id INT,
    FOREIGN KEY (booking_id) REFERENCES FactBookings(booking_id),
    FOREIGN KEY (vendor_id) REFERENCES DimVendors(vendor_id),
    FOREIGN KEY (client_id) REFERENCES DimClients(client_id),
    FOREIGN KEY (payment_date_id) REFERENCES DimDates(date_id),
    FOREIGN KEY (payment_method_id) REFERENCES DimPaymentMethods(method_id),
    FOREIGN KEY (payment_status_id) REFERENCES DimStatus(status_id),
    FOREIGN KEY (payment_type_id) REFERENCES DimPaymentTypes(type_id)
);
```

### 3. FactExpenses
Tracks vendor expenses
```sql
CREATE TABLE FactExpenses (
    expense_id INT PRIMARY KEY,
    vendor_id INT,
    expense_date_id INT,
    expense_category_id INT,
    amount DECIMAL(10,2),
    status_id INT,
    receipt_url VARCHAR(255),
    description TEXT,
    FOREIGN KEY (vendor_id) REFERENCES DimVendors(vendor_id),
    FOREIGN KEY (expense_date_id) REFERENCES DimDates(date_id),
    FOREIGN KEY (expense_category_id) REFERENCES DimExpenseCategories(category_id),
    FOREIGN KEY (status_id) REFERENCES DimStatus(status_id)
);
```

### 4. FactFeedback
Stores client feedback and ratings
```sql
CREATE TABLE FactFeedback (
    feedback_id INT PRIMARY KEY,
    booking_id INT,
    vendor_id INT,
    client_id INT,
    service_id INT,
    rating_value DECIMAL(2,1),
    feedback_date_id INT,
    feedback_text TEXT,
    FOREIGN KEY (booking_id) REFERENCES FactBookings(booking_id),
    FOREIGN KEY (vendor_id) REFERENCES DimVendors(vendor_id),
    FOREIGN KEY (client_id) REFERENCES DimClients(client_id),
    FOREIGN KEY (service_id) REFERENCES DimServices(service_id),
    FOREIGN KEY (feedback_date_id) REFERENCES DimDates(date_id)
);
```

### 5. FactMessages
Tracks communication between vendors and clients
```sql
CREATE TABLE FactMessages (
    message_id INT PRIMARY KEY,
    vendor_id INT,
    client_id INT,
    booking_id INT,
    message_date_id INT,
    message_type_id INT,
    status_id INT,
    has_attachments BOOLEAN,
    FOREIGN KEY (vendor_id) REFERENCES DimVendors(vendor_id),
    FOREIGN KEY (client_id) REFERENCES DimClients(client_id),
    FOREIGN KEY (booking_id) REFERENCES FactBookings(booking_id),
    FOREIGN KEY (message_date_id) REFERENCES DimDates(date_id),
    FOREIGN KEY (message_type_id) REFERENCES DimMessageTypes(type_id),
    FOREIGN KEY (status_id) REFERENCES DimStatus(status_id)
);
```

## Dimension Tables

### 1. DimVendors
```sql
CREATE TABLE DimVendors (
    vendor_id INT PRIMARY KEY,
    vendor_name VARCHAR(100),
    business_name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    registration_date DATE,
    subscription_type_id INT,
    status_id INT,
    rating DECIMAL(2,1),
    profile_image_url VARCHAR(255),
    commission_rate DECIMAL(4,2),
    FOREIGN KEY (subscription_type_id) REFERENCES DimSubscriptionTypes(type_id),
    FOREIGN KEY (status_id) REFERENCES DimStatus(status_id)
);
```

### 2. DimClients
```sql
CREATE TABLE DimClients (
    client_id INT PRIMARY KEY,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    email VARCHAR(100),
    phone VARCHAR(20),
    registration_date DATE,
    status_id INT,
    profile_image_url VARCHAR(255),
    FOREIGN KEY (status_id) REFERENCES DimStatus(status_id)
);
```

### 3. DimServices
```sql
CREATE TABLE DimServices (
    service_id INT PRIMARY KEY,
    vendor_id INT,
    service_name VARCHAR(100),
    category_id INT,
    subcategory_id INT,
    base_price DECIMAL(10,2),
    description TEXT,
    duration_minutes INT,
    max_capacity INT,
    is_active BOOLEAN,
    created_date DATE,
    last_modified_date DATE,
    FOREIGN KEY (vendor_id) REFERENCES DimVendors(vendor_id),
    FOREIGN KEY (category_id) REFERENCES DimCategories(category_id),
    FOREIGN KEY (subcategory_id) REFERENCES DimSubCategories(subcategory_id)
);
```

### 4. DimEvents
```sql
CREATE TABLE DimEvents (
    event_id INT PRIMARY KEY,
    event_name VARCHAR(100),
    event_type_id INT,
    start_time TIME,
    end_time TIME,
    description TEXT,
    is_full_day BOOLEAN,
    FOREIGN KEY (event_type_id) REFERENCES DimEventTypes(type_id)
);
```

### 5. DimLocations
```sql
CREATE TABLE DimLocations (
    location_id INT PRIMARY KEY,
    venue_name VARCHAR(100),
    address_line1 VARCHAR(100),
    address_line2 VARCHAR(100),
    city VARCHAR(50),
    state VARCHAR(50),
    country VARCHAR(50),
    postal_code VARCHAR(20),
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8)
);
```

### 6. DimDates
```sql
CREATE TABLE DimDates (
    date_id INT PRIMARY KEY,
    full_date DATE,
    day_of_week INT,
    day_name VARCHAR(10),
    day_of_month INT,
    day_of_year INT,
    week_of_year INT,
    month_number INT,
    month_name VARCHAR(10),
    quarter_number INT,
    year INT,
    is_weekend BOOLEAN,
    is_holiday BOOLEAN
);
```

### 7. DimStatus
```sql
CREATE TABLE DimStatus (
    status_id INT PRIMARY KEY,
    status_name VARCHAR(50),
    status_category VARCHAR(50),
    description TEXT
);
```

### 8. DimCategories
```sql
CREATE TABLE DimCategories (
    category_id INT PRIMARY KEY,
    category_name VARCHAR(50),
    description TEXT
);
```

### 9. DimSubCategories
```sql
CREATE TABLE DimSubCategories (
    subcategory_id INT PRIMARY KEY,
    category_id INT,
    subcategory_name VARCHAR(50),
    description TEXT,
    FOREIGN KEY (category_id) REFERENCES DimCategories(category_id)
);
```

### 10. DimPaymentMethods
```sql
CREATE TABLE DimPaymentMethods (
    method_id INT PRIMARY KEY,
    method_name VARCHAR(50),
    is_active BOOLEAN,
    processing_fee_percentage DECIMAL(4,2)
);
```

### 11. DimPaymentTypes
```sql
CREATE TABLE DimPaymentTypes (
    type_id INT PRIMARY KEY,
    type_name VARCHAR(50),
    description TEXT
);
```

### 12. DimExpenseCategories
```sql
CREATE TABLE DimExpenseCategories (
    category_id INT PRIMARY KEY,
    category_name VARCHAR(50),
    description TEXT,
    is_tax_deductible BOOLEAN
);
```

### 13. DimSubscriptionTypes
```sql
CREATE TABLE DimSubscriptionTypes (
    type_id INT PRIMARY KEY,
    type_name VARCHAR(50),
    price DECIMAL(10,2),
    billing_cycle VARCHAR(20),
    features TEXT,
    commission_rate DECIMAL(4,2)
);
```

### 14. DimEventTypes
```sql
CREATE TABLE DimEventTypes (
    type_id INT PRIMARY KEY,
    type_name VARCHAR(50),
    description TEXT,
    typical_duration_hours INT
);
```

### 15. DimBookingSources
```sql
CREATE TABLE DimBookingSources (
    source_id INT PRIMARY KEY,
    source_name VARCHAR(50),
    description TEXT
);
```

### 16. DimMessageTypes
```sql
CREATE TABLE DimMessageTypes (
    type_id INT PRIMARY KEY,
    type_name VARCHAR(50),
    description TEXT
);
```

## Views

### 1. VwVendorRevenue
```sql
CREATE VIEW VwVendorRevenue AS
SELECT 
    v.vendor_id,
    v.vendor_name,
    d.year,
    d.month_name,
    COUNT(DISTINCT b.booking_id) as total_bookings,
    SUM(p.amount) as total_revenue,
    SUM(p.net_amount) as net_revenue,
    AVG(f.rating_value) as average_rating
FROM DimVendors v
JOIN FactBookings b ON v.vendor_id = b.vendor_id
JOIN FactPayments p ON b.booking_id = p.booking_id
JOIN DimDates d ON p.payment_date_id = d.date_id
LEFT JOIN FactFeedback f ON b.booking_id = f.booking_id
GROUP BY v.vendor_id, v.vendor_name, d.year, d.month_name;
```

### 2. VwServicePerformance
```sql
CREATE VIEW VwServicePerformance AS
SELECT 
    s.service_id,
    s.service_name,
    c.category_name,
    COUNT(DISTINCT b.booking_id) as total_bookings,
    SUM(b.total_amount) as total_revenue,
    AVG(f.rating_value) as average_rating,
    COUNT(DISTINCT CASE WHEN b.status_id = 1 THEN b.booking_id END) as completed_bookings,
    COUNT(DISTINCT CASE WHEN b.status_id = 2 THEN b.booking_id END) as cancelled_bookings
FROM DimServices s
JOIN DimCategories c ON s.category_id = c.category_id
LEFT JOIN FactBookings b ON s.service_id = b.service_id
LEFT JOIN FactFeedback f ON b.booking_id = f.booking_id
GROUP BY s.service_id, s.service_name, c.category_name;
```

### 3. VwClientEngagement
```sql
CREATE VIEW VwClientEngagement AS
SELECT 
    c.client_id,
    c.first_name,
    c.last_name,
    COUNT(DISTINCT b.booking_id) as total_bookings,
    SUM(p.amount) as total_spent,
    AVG(f.rating_value) as average_rating_given,
    COUNT(DISTINCT m.message_id) as total_messages
FROM DimClients c
LEFT JOIN FactBookings b ON c.client_id = b.client_id
LEFT JOIN FactPayments p ON b.booking_id = p.booking_id
LEFT JOIN FactFeedback f ON b.booking_id = f.booking_id
LEFT JOIN FactMessages m ON c.client_id = m.client_id
GROUP BY c.client_id, c.first_name, c.last_name;
```

### 4. VwExpenseAnalysis
```sql
CREATE VIEW VwExpenseAnalysis AS
SELECT 
    v.vendor_id,
    v.vendor_name,
    ec.category_name as expense_category,
    d.year,
    d.month_name,
    COUNT(e.expense_id) as expense_count,
    SUM(e.amount) as total_expenses
FROM DimVendors v
JOIN FactExpenses e ON v.vendor_id = e.vendor_id
JOIN DimExpenseCategories ec ON e.expense_category_id = ec.category_id
JOIN DimDates d ON e.expense_date_id = d.date_id
GROUP BY v.vendor_id, v.vendor_name, ec.category_name, d.year, d.month_name;
```

## Example Queries

### 1. Monthly Revenue Analysis
```sql
SELECT 
    d.year,
    d.month_name,
    COUNT(DISTINCT b.booking_id) as total_bookings,
    SUM(p.amount) as total_revenue,
    SUM(p.net_amount) as net_revenue,
    AVG(f.rating_value) as average_rating
FROM FactBookings b
JOIN FactPayments p ON b.booking_id = p.booking_id
JOIN DimDates d ON p.payment_date_id = d.date_id
LEFT JOIN FactFeedback f ON b.booking_id = f.booking_id
WHERE b.vendor_id = [VENDOR_ID]
GROUP BY d.year, d.month_name
ORDER BY d.year, d.month_number;
```

### 2. Service Performance Dashboard
```sql
SELECT 
    s.service_name,
    c.category_name,
    COUNT(DISTINCT b.booking_id) as total_bookings,
    SUM(b.total_amount) as revenue,
    AVG(f.rating_value) as average_rating,
    COUNT(DISTINCT CASE WHEN b.status_id = 1 THEN b.client_id END) as unique_clients
FROM DimServices s
JOIN DimCategories c ON s.category_id = c.category_id
LEFT JOIN FactBookings b ON s.service_id = b.service_id
LEFT JOIN FactFeedback f ON b.booking_id = f.booking_id
WHERE s.vendor_id = [VENDOR_ID]
AND b.event_date_id >= [START_DATE_ID]
GROUP BY s.service_name, c.category_name
ORDER BY revenue DESC;
```

### 3. Client Engagement Metrics
```sql
SELECT 
    c.first_name || ' ' || c.last_name as client_name,
    COUNT(DISTINCT b.booking_id) as total_bookings,
    SUM(p.amount) as total_spent,
    AVG(f.rating_value) as average_rating,
    MAX(d.full_date) as last_booking_date,
    COUNT(DISTINCT m.message_id) as message_count
FROM DimClients c
JOIN FactBookings b ON c.client_id = b.client_id
JOIN FactPayments p ON b.booking_id = p.booking_id
LEFT JOIN FactFeedback f ON b.booking_id = f.booking_id
LEFT JOIN FactMessages m ON c.client_id = m.client_id
JOIN DimDates d ON b.booking_date_id = d.date_id
WHERE b.vendor_id = [VENDOR_ID]
GROUP BY c.client_id, c.first_name, c.last_name
ORDER BY total_spent DESC;
```

### 4. Expense vs Revenue Analysis
```sql
SELECT 
    d.year,
    d.month_name,
    SUM(p.net_amount) as revenue,
    SUM(e.amount) as expenses,
    SUM(p.net_amount) - SUM(e.amount) as profit,
    CASE 
        WHEN SUM(p.net_amount) > 0 
        THEN (SUM(e.amount) / SUM(p.net_amount)) * 100 
        ELSE 0 
    END as expense_ratio
FROM DimDates d
LEFT JOIN FactPayments p ON d.date_id = p.payment_date_id
LEFT JOIN FactExpenses e ON d.date_id = e.expense_date_id
WHERE (p.vendor_id = [VENDOR_ID] OR e.vendor_id = [VENDOR_ID])
GROUP BY d.year, d.month_name, d.month_number
ORDER BY d.year, d.month_number;
```

## Implementation Notes

1. **Indexing Strategy**
   - Create indexes on frequently queried columns
   - Create composite indexes for common join conditions
   - Consider partitioning large fact tables by date

2. **Data Loading**
   - Implement daily ETL processes for DimDates
   - Set up real-time/near real-time updates for transactions
   - Implement batch processing for analytical data

3. **Maintenance**
   - Regular statistics updates
   - Periodic data archival strategy
   - Backup and recovery procedures

4. **Security**
   - Row-level security for vendor data
   - Encryption for sensitive client information
   - Audit logging for financial transactions

## Schema Benefits

1. **Performance**
   - Optimized for analytical queries
   - Efficient aggregation of metrics
   - Fast retrieval of historical data

2. **Flexibility**
   - Easy to add new dimensions
   - Supports multiple analytical perspectives
   - Accommodates future feature additions

3. **Reporting**
   - Comprehensive financial analytics
   - Detailed service performance metrics
   - Client engagement insights
   - Expense tracking and analysis