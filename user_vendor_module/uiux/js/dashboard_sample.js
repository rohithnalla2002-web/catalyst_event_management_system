// Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Sidebar Toggle
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
            mainContent.classList.toggle('expanded');
        });
    }
    
    // Initialize Booking Chart
    initBookingChart();
    
    // Initialize Dropdown Functionality
    initDropdowns();
    
    // Initialize Notification Functionality
    initNotifications();
});

// Initialize Booking Chart
function initBookingChart() {
    const ctx = document.getElementById('bookingChart');
    
    if (ctx) {
        const bookingChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Bookings',
                    data: [5, 8, 12, 7, 10, 15, 9],
                    backgroundColor: 'rgba(30, 136, 229, 0.2)',
                    borderColor: '#1E88E5',
                    borderWidth: 2,
                    tension: 0.4,
                    pointBackgroundColor: '#FF5A8C',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: '#343A40',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        titleFont: {
                            family: 'Nunito',
                            size: 14,
                            weight: 'bold'
                        },
                        bodyFont: {
                            family: 'Nunito',
                            size: 14
                        },
                        padding: 12,
                        cornerRadius: 8,
                        displayColors: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: {
                                family: 'Nunito',
                                size: 12
                            }
                        }
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        },
                        ticks: {
                            font: {
                                family: 'Nunito',
                                size: 12
                            },
                            stepSize: 5
                        }
                    }
                }
            }
        });
        
        // Handle booking period change
        const bookingPeriod = document.getElementById('bookingPeriod');
        if (bookingPeriod) {
            bookingPeriod.addEventListener('change', function() {
                let newData;
                let newLabels;
                
                switch(this.value) {
                    case 'daily':
                        newLabels = ['Morning', 'Afternoon', 'Evening', 'Night'];
                        newData = [3, 7, 12, 5];
                        break;
                    case 'weekly':
                        newLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
                        newData = [5, 8, 12, 7, 10, 15, 9];
                        break;
                    case 'monthly':
                        newLabels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
                        newData = [25, 32, 40, 35];
                        break;
                }
                
                bookingChart.data.labels = newLabels;
                bookingChart.data.datasets[0].data = newData;
                bookingChart.update();
            });
        }
    }
}

// Initialize Dropdowns
function initDropdowns() {
    const userProfile = document.querySelector('.user-profile');
    
    if (userProfile) {
        userProfile.addEventListener('click', function() {
            // Toggle dropdown menu
            const dropdown = document.createElement('div');
            dropdown.className = 'dropdown-menu';
            dropdown.innerHTML = `
                <ul>
                    <li><a href="#"><i class="fas fa-user"></i> Profile</a></li>
                    <li><a href="#"><i class="fas fa-cog"></i> Settings</a></li>
                    <li><a href="#"><i class="fas fa-sign-out-alt"></i> Logout</a></li>
                </ul>
            `;
            
            // Check if dropdown already exists
            const existingDropdown = document.querySelector('.dropdown-menu');
            if (existingDropdown) {
                existingDropdown.remove();
            } else {
                document.body.appendChild(dropdown);
                
                // Position the dropdown
                const rect = userProfile.getBoundingClientRect();
                dropdown.style.top = `${rect.bottom + 10}px`;
                dropdown.style.right = `${window.innerWidth - rect.right}px`;
                
                // Close dropdown when clicking outside
                document.addEventListener('click', function closeDropdown(e) {
                    if (!userProfile.contains(e.target) && !dropdown.contains(e.target)) {
                        dropdown.remove();
                        document.removeEventListener('click', closeDropdown);
                    }
                });
            }
        });
    }
}

// Initialize Notifications
function initNotifications() {
    const notificationBell = document.querySelector('.notification-bell');
    
    if (notificationBell) {
        notificationBell.addEventListener('click', function() {
            // Toggle notification panel
            const notificationPanel = document.createElement('div');
            notificationPanel.className = 'notification-panel';
            notificationPanel.innerHTML = `
                <div class="notification-header">
                    <h3>Notifications</h3>
                    <button class="mark-all-read">Mark all as read</button>
                </div>
                <div class="notification-list">
                    <div class="notification-item unread">
                        <div class="notification-icon booking">
                            <i class="fas fa-calendar-check"></i>
                        </div>
                        <div class="notification-content">
                            <p>New booking request from Emily Johnson</p>
                            <span class="notification-time">2 hours ago</span>
                        </div>
                    </div>
                    <div class="notification-item unread">
                        <div class="notification-icon payment">
                            <i class="fas fa-credit-card"></i>
                        </div>
                        <div class="notification-content">
                            <p>Payment received for Corporate Event Catering</p>
                            <span class="notification-time">Yesterday</span>
                        </div>
                    </div>
                    <div class="notification-item">
                        <div class="notification-icon review">
                            <i class="fas fa-star"></i>
                        </div>
                        <div class="notification-content">
                            <p>New 5-star review from Michael Brown</p>
                            <span class="notification-time">2 days ago</span>
                        </div>
                    </div>
                    <div class="notification-item">
                        <div class="notification-icon message">
                            <i class="fas fa-comments"></i>
                        </div>
                        <div class="notification-content">
                            <p>New message from Sarah Williams</p>
                            <span class="notification-time">3 days ago</span>
                        </div>
                    </div>
                </div>
                <div class="notification-footer">
                    <a href="#">View all notifications</a>
                </div>
            `;
            
            // Check if notification panel already exists
            const existingPanel = document.querySelector('.notification-panel');
            if (existingPanel) {
                existingPanel.remove();
            } else {
                document.body.appendChild(notificationPanel);
                
                // Position the notification panel
                const rect = notificationBell.getBoundingClientRect();
                notificationPanel.style.top = `${rect.bottom + 10}px`;
                notificationPanel.style.right = `${window.innerWidth - rect.right}px`;
                
                // Close notification panel when clicking outside
                document.addEventListener('click', function closePanel(e) {
                    if (!notificationBell.contains(e.target) && !notificationPanel.contains(e.target)) {
                        notificationPanel.remove();
                        document.removeEventListener('click', closePanel);
                    }
                });
                
                // Mark all as read functionality
                const markAllReadBtn = notificationPanel.querySelector('.mark-all-read');
                if (markAllReadBtn) {
                    markAllReadBtn.addEventListener('click', function() {
                        const unreadItems = notificationPanel.querySelectorAll('.notification-item.unread');
                        unreadItems.forEach(item => {
                            item.classList.remove('unread');
                        });
                        
                        // Update notification count
                        const notificationCount = document.querySelector('.notification-count');
                        if (notificationCount) {
                            notificationCount.textContent = '0';
                        }
                    });
                }
            }
        });
    }
}

// Service Management Functions
function addService() {
    // Show add service modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Add New Service</h2>
                <button class="close-modal">&times;</button>
            </div>
            <div class="modal-body">
                <form id="addServiceForm">
                    <div class="form-group">
                        <label for="serviceName">Service Name</label>
                        <input type="text" id="serviceName" required>
                    </div>
                    <div class="form-group">
                        <label for="servicePrice">Price ($)</label>
                        <input type="number" id="servicePrice" min="0" step="0.01" required>
                    </div>
                    <div class="form-group">
                        <label for="serviceCategory">Category</label>
                        <select id="serviceCategory" required>
                            <option value="">Select Category</option>
                            <option value="photography">Photography</option>
                            <option value="catering">Catering</option>
                            <option value="decoration">Decoration</option>
                            <option value="music">Music & Entertainment</option>
                            <option value="venue">Venue</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="serviceDescription">Description</label>
                        <textarea id="serviceDescription" rows="4" required></textarea>
                    </div>
                    <div class="form-group">
                        <label for="serviceImage">Service Image</label>
                        <input type="file" id="serviceImage" accept="image/*">
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn-secondary cancel-modal">Cancel</button>
                        <button type="submit" class="btn-primary">Add Service</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-modal');
    const cancelBtn = modal.querySelector('.cancel-modal');
    
    function closeModal() {
        modal.remove();
    }
    
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    
    // Close when clicking outside the modal content
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Form submission
    const form = modal.querySelector('#addServiceForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('serviceName').value;
        const price = document.getElementById('servicePrice').value;
        const category = document.getElementById('serviceCategory').value;
        const description = document.getElementById('serviceDescription').value;
        
        // Here you would typically send this data to your backend
        console.log('Adding new service:', { name, price, category, description });
        
        // For demo purposes, show success message
        alert('Service added successfully!');
        closeModal();
        
        // Optionally refresh the service list
        // refreshServiceList();
    });
}

// Add event listener to "Add Service" button
document.addEventListener('DOMContentLoaded', function() {
    const addServiceBtn = document.querySelector('.service-management .btn-primary');
    if (addServiceBtn) {
        addServiceBtn.addEventListener('click', addService);
    }
});