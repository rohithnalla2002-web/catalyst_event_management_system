// Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize charts
    initializeCharts();
    
    // Initialize tabs
    initializeTabs();

    // Submenu functionality
    const submenuItems = document.querySelectorAll('.has-submenu > a');
    if (submenuItems) {
        submenuItems.forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                const parent = this.parentElement;
                // Toggle submenu visibility
                parent.classList.toggle('open');
                // Rotate arrow
                const arrow = this.querySelector('.submenu-arrow');
                if (arrow) {
                    arrow.style.transform = parent.classList.contains('open') ? 'rotate(180deg)' : '';
                }
            });
        });
    }
    
    // Mobile sidebar toggle (safe)
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');

    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
    
    // Notification dropdown
    const notificationIcon = document.querySelector('.notification-icon');
    const notificationDropdown = document.querySelector('.notification-dropdown');
    
    if (notificationIcon && notificationDropdown) {
        notificationIcon.addEventListener('click', function() {
            notificationDropdown.classList.toggle('show');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(event) {
            if (!notificationIcon.contains(event.target) && !notificationDropdown.contains(event.target)) {
                notificationDropdown.classList.remove('show');
            }
        });
    }
    
    // User profile dropdown
    const userProfile = document.querySelector('.user-profile');
    const userDropdown = document.querySelector('.user-dropdown');
    
    if (userProfile && userDropdown) {
        userProfile.addEventListener('click', function() {
            userDropdown.classList.toggle('show');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(event) {
            if (!userProfile.contains(event.target) && !userDropdown.contains(event.target)) {
                userDropdown.classList.remove('show');
            }
        });
    }
    
    // Calendar date selection
    const calendarDays = document.querySelectorAll('.calendar-day');
    
    if (calendarDays.length > 0) {
        calendarDays.forEach(day => {
            day.addEventListener('click', function() {
                // deselect siblings
                calendarDays.forEach(d => d.classList.remove('selected'));
                this.classList.add('selected');
                // trigger any custom data update events if needed
                const evt = new CustomEvent('calendar:daySelected', { detail: { day: this } });
                document.dispatchEvent(evt);
            });
        });
    }
    
    // Service status toggle
    const statusToggles = document.querySelectorAll('.status-toggle');
    
    if (statusToggles.length > 0) {
        statusToggles.forEach(toggle => {
            toggle.addEventListener('change', function() {
                const serviceId = this.getAttribute('data-service-id');
                const status = this.checked ? 'active' : 'inactive';
                
                // Here you would typically make an API call to update the service status
                console.log(`Service ${serviceId} status changed to ${status}`);
            });
        });
    }

    initializeDiscountControls();

    // Add Service modal wiring: open any element with [data-toggle="modal"][data-target="#addServiceModal"]
    document.querySelectorAll('[data-toggle="modal"][data-target="#addServiceModal"]').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const modal = document.getElementById('addServiceModal');
            if (!modal) return; modal.style.display = 'flex'; modal.classList.add('show'); modal.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open');
            // focus first input
            const first = modal.querySelector('#serviceName'); if (first) first.focus();
        });
    });

    // handle add service form
    const addServiceForm = document.getElementById('addServiceForm');
    if (addServiceForm) {
        addServiceForm.addEventListener('submit', function(ev) {
            ev.preventDefault();
            const name = document.getElementById('serviceName').value.trim();
            const type = document.getElementById('serviceCategory').value;
            const price = parseFloat(document.getElementById('servicePrice').value) || 0;
            const desc = document.getElementById('serviceDescription').value.trim();
            const active = document.getElementById('serviceStatus').checked;
            if (!name || !price) { alert('Please enter a service name and price.'); return; }
            const key = 'demoServicesV1';
            const existing = JSON.parse(localStorage.getItem(key) || '[]');
            const id = name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
            const item = { id, title: name, type: type || '', price: price, description: desc, active: !!active };
            existing.unshift(item);
            localStorage.setItem(key, JSON.stringify(existing));
            // close modal and refresh to surface new service in lists
            const modal = document.getElementById('addServiceModal');
            if (modal) { modal.style.display = 'none'; modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); document.body.classList.remove('modal-open'); }
            // small feedback
            alert('Service added (demo).');
            // refresh page to reflect new service cards (simple approach)
            setTimeout(() => window.location.reload(), 250);
        });
    }

    // set active sidebar link based on current page
    try { setActiveSidebarLink(); } catch (e) { /* ignore if helper not available */ }
});

// highlight active sidebar link by matching href to current location
function setActiveSidebarLink() {
    const links = Array.from(document.querySelectorAll('.sidebar-menu a'));
    if (!links.length) return;
    const loc = window.location.pathname.replace(/\\\\/g, '/').toLowerCase();
    // compare trailing filename of each link
    links.forEach(a => {
        try {
            const href = a.getAttribute('href') || '';
            // build an absolute-ish path for comparison
            const linkPath = href.split('?')[0].replace(/\\\\/g, '/').toLowerCase();
            if (!linkPath) return;
            // check if current path ends with linkPath (handles pages/ vs root)
            if (loc.endsWith(linkPath) || loc === linkPath || loc.endsWith('/' + linkPath)) {
                a.classList.add('active');
            } else {
                a.classList.remove('active');
            }
        } catch (err) { /* ignore per-link */ }
    });
}

function initializeDiscountControls() {
    const openModalButton = document.getElementById('openDiscountModal');
    const discountModal = document.getElementById('discountModal');
    const discountForm = document.getElementById('discountForm');
    const discountValueInput = document.getElementById('discountValue');
    const discountTypeSelect = document.getElementById('discountType');
    const discountHint = document.getElementById('discountValueHint');
    const discountTags = document.querySelectorAll('.discount-tag');

    if (!openModalButton || !discountModal || !discountForm) {
        return;
    }

    function toggleBodyModalState(open) {
        document.body.classList.toggle('modal-open', open);
        discountModal.setAttribute('aria-hidden', open ? 'false' : 'true');
    }

    function openModal() {
        discountModal.classList.add('show');
        toggleBodyModalState(true);
        discountValueInput.focus();
    }

    // populate services select when opening modal (single-select)
    const discountServicesSelect = document.getElementById('discountServices');
    function populateDiscountServices() {
        if (!discountServicesSelect) return;
        // seed demo services if not present (uses same seed as service helpers)
        const saved = localStorage.getItem('demoServicesV1');
        if (!saved) {
            const demo = [
                { id: 'wedding-photography', title: 'Wedding Photography' },
                { id: 'event-catering', title: 'Event Catering' },
                { id: 'venue-decoration', title: 'Venue Decoration' },
                { id: 'dj-services', title: 'DJ Services' }
            ];
            localStorage.setItem('demoServicesV1', JSON.stringify(demo));
        }
        const services = JSON.parse(localStorage.getItem('demoServicesV1') || '[]');
        // preserve the 'All services' option at top
        const currentVal = discountServicesSelect.value || '__all__';
        discountServicesSelect.innerHTML = '<option value="__all__">All services (apply to all)</option>';
        services.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.id;
            opt.textContent = s.title || s.id;
            discountServicesSelect.appendChild(opt);
        });
        discountServicesSelect.value = currentVal;
    }

    function closeModal() {
        discountModal.classList.remove('show');
        toggleBodyModalState(false);
        discountForm.reset();
        discountHint.textContent = 'Enter the percentage off (1-100).';
        const event = new CustomEvent('discount:modalClosed');
        document.dispatchEvent(event);
    }

    openModalButton.addEventListener('click', openModal);

    openModalButton.addEventListener('click', populateDiscountServices);

    discountModal.querySelectorAll('.close-btn').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });

    discountModal.addEventListener('click', event => {
        if (event.target === discountModal) {
            closeModal();
        }
    });

    discountTypeSelect.addEventListener('change', event => {
        const isPercentage = event.target.value === 'percentage';
        discountValueInput.setAttribute('max', isPercentage ? '100' : '99999');
        discountValueInput.placeholder = isPercentage ? 'e.g., 15' : 'e.g., 100';
        discountHint.textContent = isPercentage
            ? 'Enter the percentage off (1-100).'
            : 'Enter the flat amount to deduct.';
    });

    discountForm.addEventListener('submit', event => {
        event.preventDefault();

        const discountType = discountTypeSelect.value;
        const discountValue = parseFloat(discountValueInput.value);
        const discountName = document.getElementById('discountName').value.trim();

        if (!Number.isFinite(discountValue) || discountValue <= 0) {
            alert('Please enter a valid discount value.');
            return;
        }

        const labelPrefix = discountType === 'percentage' ? `${discountValue}% off` : `$${discountValue} off`;
        const label = discountName ? `${labelPrefix} • ${discountName}` : labelPrefix;

        discountTags.forEach(tag => {
            tag.textContent = label;
            tag.dataset.discountLabel = label;
        });

        // Apply discount label to the chosen service row (or to all if __all__)
        try {
            const chosen = discountServicesSelect ? discountServicesSelect.value : '__all__';
            const rows = document.querySelectorAll('[data-service-id]');
            if (rows && rows.length) {
                rows.forEach(r => {
                    const id = r.getAttribute('data-service-id');
                    const tagEl = r.querySelector('.discount-tag');
                    if (!tagEl) return;
                    if (!chosen || chosen === '__all__') {
                        tagEl.textContent = label;
                        tagEl.dataset.discountLabel = label;
                    } else if (chosen === id) {
                        tagEl.textContent = label;
                        tagEl.dataset.discountLabel = label;
                    }
                });
            }
        } catch (e) { console.warn('Could not apply discount to service rows', e); }

        closeModal();
    });
}

// Initialize chart.js charts
function initializeCharts() {
    // Check if Chart.js is loaded and if the elements exist
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js is not loaded');
        return;
    }
    
    // Booking Overview Chart
    const bookingChartEl = document.getElementById('bookingOverviewChart');
    if (bookingChartEl) {
        const bookingChart = new Chart(bookingChartEl, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Bookings',
                    data: [12, 19, 15, 17, 22, 30, 35, 40, 35, 30, 25, 20],
                    backgroundColor: 'rgba(30, 136, 229, 0.2)',
                    borderColor: '#1E88E5',
                    borderWidth: 2,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 1200,
                    easing: 'easeOutQuart'
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Revenue Chart
    const revenueChartEl = document.getElementById('revenueChart');
    if (revenueChartEl) {
        const revenueChart = new Chart(revenueChartEl, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Revenue',
                    data: [1200, 1900, 1500, 1700, 2200, 3000, 3500, 4000, 3500, 3000, 2500, 2000],
                    backgroundColor: 'rgba(30, 136, 229, 0.7)',
                    borderColor: '#1E88E5',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 1200,
                    easing: 'easeOutQuart'
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Service Performance Chart
    const serviceChartEl = document.getElementById('servicePerformanceChart');
    if (serviceChartEl) {
        const serviceChart = new Chart(serviceChartEl, {
            type: 'doughnut',
            data: {
                labels: ['Photography', 'Catering', 'Venue', 'Decoration'],
                datasets: [{
                    data: [35, 25, 20, 20],
                    backgroundColor: [
                        '#1E88E5',
                        '#5BAEFF',
                        '#D0E9FF',
                        '#115293'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    animateScale: true,
                    animateRotate: true,
                    duration: 1200,
                    easing: 'easeOutQuart'
                },
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
}

// Initialize tabs
function initializeTabs() {
    const tabItems = document.querySelectorAll('.tab-item');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabItems.length > 0 && tabContents.length > 0) {
        tabItems.forEach(tab => {
            tab.addEventListener('click', function() {
                const target = this.getAttribute('data-tab');
                
                // Remove active class from all tabs and contents
                tabItems.forEach(item => item.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to current tab and content
                this.classList.add('active');
                document.getElementById(target).classList.add('active');
            });
        });
    }
}

// Generic modal open/close handlers and helpers
document.addEventListener('click', function(e) {
    // open modal: elements with [data-toggle="modal"][data-target="#id"]
    const open = e.target.closest('[data-toggle="modal"]');
    if (open) {
        const target = open.getAttribute('data-target');
        if (target) {
            const modal = document.querySelector(target);
            if (modal) modal.style.display = 'block';
        }
    }

    // close modal by .close-btn or click on .modal (outside content)
    if (e.target.classList.contains('close-btn')) {
        const modal = e.target.closest('.modal');
        if (modal) {
            modal.style.display = 'none';
            modal.classList.remove('show');
            modal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('modal-open');
        }
    }
});

// Close modals with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
    }
});

// Failsafe delegated handler: ensure approve/reject buttons and confirm buttons work
document.addEventListener('click', function (e) {
    try {
        const approveBtn = e.target.closest && e.target.closest('#approveBookingBtn');
        const rejectBtn = e.target.closest && e.target.closest('#rejectBookingBtn');
        const approveConfirm = e.target.closest && e.target.closest('#approveConfirmBtn');
        const rejectConfirm = e.target.closest && e.target.closest('#rejectConfirmBtn');

        // helper to open a modal
        function openModalEl(id) {
            const m = document.getElementById(id);
            if (!m) return; m.style.display = 'flex'; m.classList.add('show'); m.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open');
        }
        function closeModalEl(id) { const m = document.getElementById(id); if (!m) return; m.style.display = 'none'; m.classList.remove('show'); m.setAttribute('aria-hidden','true'); document.body.classList.remove('modal-open'); }

        if (approveBtn) {
            openModalEl('approveModal');
            return;
        }
        if (rejectBtn) {
            openModalEl('rejectModal');
            return;
        }
        // Manage Payments button: navigate to payments page with client name
        const managePayments = e.target.closest && e.target.closest('#managePaymentBtn');
        if (managePayments) {
            // try to find client name on page
            const clientEl = document.getElementById('clientName');
            const clientName = clientEl ? clientEl.textContent.trim() : (new URLSearchParams(window.location.search).get('client') || 'Client');
            window.location.href = `payments.html?client=${encodeURIComponent(clientName)}`;
            return;
        }

        // Confirm Approve: update orders and payments
        if (approveConfirm) {
            const params = new URLSearchParams(window.location.search);
            const serviceId = params.get('serviceId');
            const orderId = params.get('orderId');
            const amtEl = document.getElementById('advanceAmountInput');
            const amt = parseFloat((amtEl && amtEl.value) || 0) || 0;
            const all = JSON.parse(localStorage.getItem('demoServiceOrdersV1') || '{}');
            const list = all[serviceId] || [];
            const idx = list.findIndex(o => o.id === orderId);
            if (idx !== -1) { list[idx].status = 'approved'; all[serviceId] = list; localStorage.setItem('demoServiceOrdersV1', JSON.stringify(all)); }
            const payments = JSON.parse(localStorage.getItem('paymentsReceived') || '[]');
            payments.unshift({ payer: (list[idx] && list[idx].client) || 'Client', amount: amt || (list[idx] && list[idx].amount) || 0, methodLabel: 'Offline', date: new Date().toISOString() });
            localStorage.setItem('paymentsReceived', JSON.stringify(payments));
            closeModalEl('approveModal');
            const amtText = document.getElementById('approvedAmountText'); if (amtText) amtText.textContent = `$${(amt || (list[idx] && list[idx].amount) || 0).toFixed(2)}`;
            openModalEl('approveConfirmModal');
            return;
        }

        // Confirm Reject: update orders, store reason and open reject confirmation
        if (rejectConfirm) {
            const params = new URLSearchParams(window.location.search);
            const serviceId = params.get('serviceId');
            const orderId = params.get('orderId');
            const reasonEl = document.getElementById('rejectReasonInput');
            const reason = (reasonEl && reasonEl.value.trim()) || '—';
            const all = JSON.parse(localStorage.getItem('demoServiceOrdersV1') || '{}');
            const list = all[serviceId] || [];
            const idx = list.findIndex(o => o.id === orderId);
            if (idx !== -1) { list[idx].status = 'rejected'; list[idx].rejectReason = reason; all[serviceId] = list; localStorage.setItem('demoServiceOrdersV1', JSON.stringify(all)); }
            closeModalEl('rejectModal');
            // populate confirmation
            const clientEl = document.getElementById('rejectConfirmClient');
            const serviceEl = document.getElementById('rejectConfirmService');
            const dateEl = document.getElementById('rejectConfirmDate');
            const reasonOut = document.getElementById('rejectConfirmReason');
            if (clientEl) clientEl.textContent = (list[idx] && list[idx].client) || '';
            if (serviceEl) serviceEl.textContent = document.getElementById('bookingTitle') ? document.getElementById('bookingTitle').textContent : '';
            if (dateEl) dateEl.textContent = (list[idx] && new Date(list[idx].date).toLocaleString()) || '';
            if (reasonOut) reasonOut.textContent = reason;
            openModalEl('rejectConfirmModal');
            return;
        }
    } catch (err) {
        console.error('Modal delegated handler error', err);
    }
});

// Simple view toggle helper for pages that implement grid/list toggles
document.addEventListener('DOMContentLoaded', function() {
    const gridViewBtn = document.getElementById('gridViewBtn');
    const listViewBtn = document.getElementById('listViewBtn');
    const gridView = document.getElementById('gridView');
    const listView = document.getElementById('listView');

    if (gridViewBtn && listViewBtn && gridView && listView) {
        gridViewBtn.addEventListener('click', function() {
            gridView.style.display = 'grid';
            listView.style.display = 'none';
            gridViewBtn.classList.add('active');
            listViewBtn.classList.remove('active');
        });

        listViewBtn.addEventListener('click', function() {
            gridView.style.display = 'none';
            listView.style.display = 'block';
            gridViewBtn.classList.remove('active');
            listViewBtn.classList.add('active');
        });
    }
});

/* Payout Settings UI helpers */
document.addEventListener('DOMContentLoaded', function() {
    const payoutForm = document.getElementById('addPayoutForm');
    const payoutList = document.getElementById('payoutMethodsList');
    const payoutBottom = document.getElementById('payoutMethodsBottom');

    if (payoutForm && payoutList) {
        // load from localStorage for demo persistence
        const saved = localStorage.getItem('payoutMethods');
        let methods = saved ? JSON.parse(saved) : [];

                function buildItem(m, idx) {
                        const li = document.createElement('div');
                        li.className = 'payout-item card';
                        li.innerHTML = `
                                <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
                                    <div>
                                        <div class="payout-type">${m.type}</div>
                                        <div class="payout-meta">${m.label}</div>
                                    </div>
                                    <div>
                                        <button class="btn btn-outline btn-sm remove-payout" data-idx="${idx}"><i class="fas fa-trash"></i></button>
                                    </div>
                                </div>
                        `;
                        return li;
                }

                function renderMethods() {
                        // top list
                        if (payoutList) payoutList.innerHTML = '';
                        // bottom list
                        if (payoutBottom) payoutBottom.innerHTML = '';

                        methods.forEach((m, idx) => {
                                const topItem = buildItem(m, idx);
                                if (payoutList) payoutList.appendChild(topItem);

                                const bottomItem = buildItem(m, idx);
                                if (payoutBottom) payoutBottom.appendChild(bottomItem);
                        });
                }

        renderMethods();

        payoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const type = payoutForm.querySelector('select[name="type"]').value;
            const label = payoutForm.querySelector('input[name="label"]').value.trim();
            const details = payoutForm.querySelector('input[name="details"]').value.trim();

            // simple validation
            if (!label || !details) {
                alert('Please provide a label and details for the payout method.');
                return;
            }

            const method = { type, label, details };
            methods.push(method);
            localStorage.setItem('payoutMethods', JSON.stringify(methods));
            renderMethods();
            payoutForm.reset();
        });

        // delegate remove from both lists (top and bottom)
        function delegateRemove(e) {
            const btn = e.target.closest('.remove-payout');
            if (!btn) return;
            const idx = parseInt(btn.getAttribute('data-idx'));
            if (Number.isFinite(idx)) {
                methods.splice(idx, 1);
                localStorage.setItem('payoutMethods', JSON.stringify(methods));
                renderMethods();
            }
        }

        if (payoutList) payoutList.addEventListener('click', delegateRemove);
        if (payoutBottom) payoutBottom.addEventListener('click', delegateRemove);
    }

    // Accept payment simulation
    const paymentForm = document.getElementById('acceptPaymentForm');
    const paymentSelect = document.getElementById('paymentMethodSelect');
    const paymentsListEl = document.getElementById('paymentsReceivedList');

    function loadMethods() {
        const saved = localStorage.getItem('payoutMethods');
        return saved ? JSON.parse(saved) : [];
    }

    function renderPaymentMethodsSelect() {
        if (!paymentSelect) return;
        const methods = loadMethods();
        paymentSelect.innerHTML = '';
        if (methods.length === 0) {
            paymentSelect.innerHTML = '<option disabled>No methods saved</option>';
            return;
        }
        methods.forEach((m, idx) => {
            const opt = document.createElement('option');
            opt.value = idx;
            opt.textContent = `${m.type} - ${m.label}`;
            paymentSelect.appendChild(opt);
        });
    }

    function renderPaymentsReceived() {
        if (!paymentsListEl) return;
        const saved = localStorage.getItem('paymentsReceived');
        const payments = saved ? JSON.parse(saved) : [];
        paymentsListEl.innerHTML = '';
        if (payments.length === 0) {
            paymentsListEl.innerHTML = '<p class="text-muted">No payments recorded yet.</p>';
            return;
        }

        // apply active filters/search
        const search = (document.getElementById('paymentSearchInput') || {}).value || '';
        const filterMethod = (document.getElementById('paymentFilterMethod') || {}).value || 'all';
        const fromDateVal = (document.getElementById('paymentFilterFrom') || {}).value || '';
        const toDateVal = (document.getElementById('paymentFilterTo') || {}).value || '';
        const minAmountVal = parseFloat((document.getElementById('paymentFilterMin') || {}).value || '0');

        const fromTime = fromDateVal ? new Date(fromDateVal).getTime() : null;
        const toTime = toDateVal ? new Date(toDateVal).getTime() + (24*60*60*1000 - 1) : null; // end of day

        const filtered = payments.filter(p => {
            const text = `${p.payer} ${p.methodLabel}`.toLowerCase();
            if (search && !text.includes(search.toLowerCase())) return false;
            if (filterMethod !== 'all' && p.methodLabel.indexOf(filterMethod) === -1) return false;
            const t = new Date(p.date).getTime();
            if (fromTime && t < fromTime) return false;
            if (toTime && t > toTime) return false;
            if (!Number.isNaN(minAmountVal) && minAmountVal > 0 && p.amount < minAmountVal) return false;
            return true;
        });

        if (filtered.length === 0) {
            paymentsListEl.innerHTML = '<p class="text-muted">No payments match your filters.</p>';
            return;
        }

        filtered.forEach((p, idx) => {
            const el = document.createElement('div');
            el.className = 'payout-item';
            el.innerHTML = `<div><strong>${escapeHtml(p.payer)}</strong> — $${p.amount.toFixed(2)}<div class="payout-meta">Method: ${escapeHtml(p.methodLabel)} • ${new Date(p.date).toLocaleString()}</div></div>`;
            paymentsListEl.appendChild(el);
        });
    }

    if (paymentForm) {
        renderPaymentMethodsSelect();
        renderPaymentsReceived();

        // populate method filter with methods
        const methodFilter = document.getElementById('paymentFilterMethod');
        if (methodFilter) {
            const methods = loadMethods();
            methods.forEach(m => {
                const opt = document.createElement('option');
                opt.value = `${m.type} - ${m.label}`;
                opt.textContent = `${m.type} - ${m.label}`;
                methodFilter.appendChild(opt);
            });
            // wire change to re-render
            methodFilter.addEventListener('change', renderPaymentsReceived);
        }

        // wire search and date/min inputs
        const searchInput = document.getElementById('paymentSearchInput');
        const fromInput = document.getElementById('paymentFilterFrom');
        const toInput = document.getElementById('paymentFilterTo');
        const minInput = document.getElementById('paymentFilterMin');
    [searchInput, fromInput, toInput, minInput].forEach(el => { if (el) el.addEventListener('input', renderPaymentsReceived); });
    const searchBtn = document.getElementById('paymentSearchBtn');
    if (searchBtn) searchBtn.addEventListener('click', renderPaymentsReceived);

        paymentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const methods = loadMethods();
            if (methods.length === 0) {
                alert('Please add a payout method first.');
                return;
            }
            const idx = parseInt(paymentSelect.value);
            if (!Number.isFinite(idx) || !methods[idx]) {
                alert('Please select a valid payment method.');
                return;
            }
            const payer = document.getElementById('payerName').value.trim();
            const amount = parseFloat(document.getElementById('paymentAmount').value);
            if (!payer || !amount || amount <= 0) {
                alert('Please enter a valid payer name and amount.');
                return;
            }

            const payment = {
                payer,
                amount,
                methodLabel: `${methods[idx].type} - ${methods[idx].label}`,
                date: new Date().toISOString()
            };

            const savedPayments = localStorage.getItem('paymentsReceived');
            const arr = savedPayments ? JSON.parse(savedPayments) : [];
            arr.unshift(payment);
            localStorage.setItem('paymentsReceived', JSON.stringify(arr));

            // clear form
            paymentForm.reset();
            renderPaymentsReceived();
        });
    }

    // small helper to avoid XSS in injected strings
    function escapeHtml(unsafe) {
        return String(unsafe).replace(/[&<>"'`]/g, function (s) {
            return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;','`':'&#96;'})[s];
        });
    }
});

    /* Service detail helpers (page-specific) */
    (function() {
        // Seed demo services if not present
        const demoKey = 'demoServicesV1';
        function seedServices() {
            const existing = localStorage.getItem(demoKey);
            if (existing) return JSON.parse(existing);
            const demo = [
                { id: 'wedding-photography', title: 'Wedding Photography', type: 'Photography', subcategory: 'Weddings', city: 'Mumbai', location: 'South Mumbai', price: 1200, vegPrice: 0, nonVegPrice:0, capacity: 'N/A', rooms: '', rentalCost:0, venueTypes: [], features: ['Two photographers','Full-day coverage'], notes: '', duration: '8 hours', tags: ['wedding','photography'], imageUrl: '', description: 'Full-day wedding photography with 2 photographers.', images: [], bookings: 15, rating: 4.9, active: true },
                { id: 'event-catering', title: 'Event Catering', type: 'Catering', subcategory: 'Weddings', city: 'Bengaluru', location: 'Indiranagar', price: 800, vegPrice:1700, nonVegPrice:1900, capacity: '250-700', rooms: '', rentalCost:110000, venueTypes: ['Banquet Halls'], features: ['Custom menus','Tasting available'], notes: 'Menu customization available', duration: '4 hours', tags: ['catering','food'], imageUrl: '', description: 'Catering for up to 200 guests with custom menus.', images: [], bookings: 10, rating: 4.7, active: true },
                { id: 'venue-decoration', title: 'Venue Decoration', type: 'Decoration', subcategory: 'Venue Styling', city: 'Delhi', location: 'Connaught Place', price: 500, vegPrice:0, nonVegPrice:0, capacity: 'Flexible', rooms: '', rentalCost:50000, venueTypes: ['Resorts','Banquet Halls'], features: ['Theme setups','Floral arrangements'], notes: '', duration: 'Full day', tags: ['decoration','venue'], imageUrl: '', description: 'Venue styling and decoration packages.', images: [], bookings: 8, rating: 4.8, active: true },
                { id: 'dj-services', title: 'DJ Services', type: 'Entertainment', subcategory: 'DJ', city: 'Pune', location: 'Viman Nagar', price: 350, vegPrice:0, nonVegPrice:0, capacity: 'N/A', rooms: '', rentalCost:0, venueTypes: [], features: ['Sound system','Lighting'], notes: 'Includes sound tech', duration: '5 hours', tags: ['music','dj'], imageUrl: '', description: 'Professional DJ and sound for events.', images: [], bookings: 5, rating: 4.5, active: false }
            ];
            localStorage.setItem(demoKey, JSON.stringify(demo));
            return demo;
        }

        function getServices() {
            seedServices();
            return JSON.parse(localStorage.getItem(demoKey) || '[]');
        }

        function getServiceById(id) {
            const list = getServices();
            return list.find(s => s.id === id) || null;
        }

        function saveService(updated) {
            const list = getServices();
            const idx = list.findIndex(s => s.id === updated.id);
            if (idx === -1) {
                list.push(updated);
            } else {
                list[idx] = updated;
            }
            localStorage.setItem(demoKey, JSON.stringify(list));
        }

        // Only run on service-detail page
        if (document.getElementById('serviceTitle')) {
            const params = new URLSearchParams(window.location.search);
            const id = params.get('id');
            const service = id ? getServiceById(id) : null;

            const titleEl = document.getElementById('serviceTitle');
            const metaEl = document.getElementById('serviceMeta');
            const nameInput = document.getElementById('serviceNameInput');
            const priceInput = document.getElementById('servicePriceInput');
            const descInput = document.getElementById('serviceDescInput');
            const imageEl = document.getElementById('serviceImage');
            const galleryEl = document.getElementById('serviceGallery');
            const statsEl = document.getElementById('serviceStats');
            const toggleStatusBtn = document.getElementById('toggleStatusBtn');
            const deleteBtn = document.getElementById('deleteServiceBtn');
            const saveBtn = document.getElementById('saveServiceBtn');
            const shareLink = document.getElementById('shareLink');

            if (!service) {
                titleEl.textContent = 'Service not found';
                metaEl.textContent = '';
            } else {
                titleEl.textContent = service.title;
                metaEl.textContent = `${service.bookings} Bookings • ${service.rating} (${service.bookings} reviews)`;
                nameInput.value = service.title;
                priceInput.value = service.price;
                descInput.value = service.description;
                // prefer explicit imageUrl if provided, otherwise first gallery image, otherwise default
                imageEl.src = (service.imageUrl && service.imageUrl.length) ? service.imageUrl : (service.images && service.images.length ? (service.images[0].src || service.images[0]) : 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80');
                galleryEl.innerHTML = '';
                (service.images || []).forEach(src => {
                    const img = document.createElement('img');
                    img.src = src; img.style.width = '84px'; img.style.height = '64px'; img.style.objectFit='cover'; img.style.borderRadius='8px';
                    galleryEl.appendChild(img);
                });
                statsEl.textContent = `Bookings: ${service.bookings} • Rating: ${service.rating}`;
                toggleStatusBtn.textContent = service.active ? 'Deactivate' : 'Activate';
                shareLink.href = `mailto:?subject=${encodeURIComponent('Service: '+service.title)}&body=${encodeURIComponent(window.location.href)}`;

                // New fields wiring
                const typeInput = document.getElementById('serviceTypeInput');
                const subcategoryInput = document.getElementById('serviceSubcategoryInput');
                const cityInput = document.getElementById('serviceCityInput');
                const locationInput = document.getElementById('serviceLocationInput');
                const vegPriceInput = document.getElementById('serviceVegPriceInput');
                const nonVegPriceInput = document.getElementById('serviceNonVegPriceInput');
                const capacityInput = document.getElementById('serviceCapacityInput');
                const roomsInput = document.getElementById('serviceRoomsInput');
                const rentalCostInput = document.getElementById('serviceRentalCostInput');
                const venueTypesInput = document.getElementById('serviceVenueTypesInput');
                const featuresInput = document.getElementById('serviceFeaturesInput');
                const notesInput = document.getElementById('serviceNotesInput');
                const durationInput = document.getElementById('serviceDurationInput');
                const tagsInput = document.getElementById('serviceTagsInput');
                const imageUrlInput = document.getElementById('serviceImageUrlInput');

                if (typeInput) typeInput.value = service.type || '';
                if (subcategoryInput) subcategoryInput.value = service.subcategory || '';
                if (cityInput) cityInput.value = service.city || '';
                if (locationInput) locationInput.value = service.location || '';
                if (vegPriceInput) vegPriceInput.value = service.vegPrice || '';
                if (nonVegPriceInput) nonVegPriceInput.value = service.nonVegPrice || '';
                if (capacityInput) capacityInput.value = service.capacity || '';
                if (roomsInput) roomsInput.value = service.rooms || '';
                if (rentalCostInput) rentalCostInput.value = service.rentalCost || '';
                if (venueTypesInput) venueTypesInput.value = (service.venueTypes || []).join(', ');
                if (featuresInput) featuresInput.value = (service.features || []).join(', ');
                if (notesInput) notesInput.value = service.notes || '';
                if (durationInput) durationInput.value = service.duration || '';
                if (tagsInput) tagsInput.value = (service.tags || []).join(', ');
                if (imageUrlInput) imageUrlInput.value = service.imageUrl || '';

                // Save handler
                saveBtn.addEventListener('click', function() {
                    service.title = nameInput.value.trim() || service.title;
                    service.price = parseFloat(priceInput.value) || service.price;
                    service.description = descInput.value.trim() || service.description;
                    // save new fields
                    service.type = (typeInput && typeInput.value) || service.type;
                    service.subcategory = (subcategoryInput && subcategoryInput.value.trim()) || service.subcategory;
                    service.city = (cityInput && cityInput.value.trim()) || service.city;
                    service.location = (locationInput && locationInput.value.trim()) || service.location;
                    service.vegPrice = parseFloat((vegPriceInput && vegPriceInput.value) || service.vegPrice) || service.vegPrice;
                    service.nonVegPrice = parseFloat((nonVegPriceInput && nonVegPriceInput.value) || service.nonVegPrice) || service.nonVegPrice;
                    service.capacity = (capacityInput && capacityInput.value) || service.capacity;
                    service.rooms = (roomsInput && roomsInput.value) || service.rooms;
                    service.rentalCost = parseFloat((rentalCostInput && rentalCostInput.value) || service.rentalCost) || service.rentalCost;
                    service.venueTypes = (venueTypesInput && venueTypesInput.value.split(',').map(s => s.trim()).filter(Boolean)) || service.venueTypes;
                    service.features = (featuresInput && featuresInput.value.split(',').map(s => s.trim()).filter(Boolean)) || service.features;
                    service.notes = (notesInput && notesInput.value) || service.notes;
                    service.duration = (durationInput && durationInput.value) || service.duration;
                    service.tags = (tagsInput && tagsInput.value.split(',').map(s => s.trim()).filter(Boolean)) || service.tags;
                    service.imageUrl = (imageUrlInput && imageUrlInput.value) || service.imageUrl;

                    saveService(service);
                    titleEl.textContent = service.title;
                    metaEl.textContent = `Updated just now`;
                    alert('Service saved (demo local).');
                });

                toggleStatusBtn.addEventListener('click', function() {
                    service.active = !service.active;
                    saveService(service);
                    toggleStatusBtn.textContent = service.active ? 'Deactivate' : 'Activate';
                    alert('Status updated.');
                });

                deleteBtn.addEventListener('click', function() {
                    if (!confirm('Delete this service? This action cannot be undone (demo).')) return;
                    const list = getServices().filter(s => s.id !== service.id);
                    localStorage.setItem(demoKey, JSON.stringify(list));
                    window.location.href = 'services.html';
                });

                // Gallery and image upload controls
                const imageUploadInput = document.getElementById('serviceImageUpload');
                const addImagesBtn = document.getElementById('addImagesBtn');
                const imageDescInput = document.getElementById('imageDescriptionInput');

                function renderGallery() {
                    galleryEl.innerHTML = '';
                    const imgs = service.images || [];
                    imgs.forEach((it, idx) => {
                        const wrapper = document.createElement('div');
                        wrapper.className = 'gallery-thumb card';
                        wrapper.style.width = '120px';
                        wrapper.style.padding = '8px';
                        wrapper.style.display = 'flex';
                        wrapper.style.flexDirection = 'column';
                        wrapper.style.alignItems = 'stretch';

                        const img = document.createElement('img');
                        img.src = it.src || it; img.style.width = '100%'; img.style.height = '80px'; img.style.objectFit = 'cover'; img.style.borderRadius = '8px';

                        const desc = document.createElement('textarea');
                        desc.value = it.description || '';
                        desc.placeholder = 'Add description...';
                        desc.style.marginTop = '6px';
                        desc.style.fontSize = '12px';
                        desc.rows = 2;
                        desc.addEventListener('change', function() {
                            service.images[idx].description = desc.value;
                            saveService(service);
                        });

                        const remove = document.createElement('button');
                        remove.className = 'btn btn-danger btn-sm';
                        remove.textContent = 'Remove';
                        remove.style.marginTop = '6px';
                        remove.addEventListener('click', function() {
                            if (!confirm('Remove this image?')) return;
                            service.images.splice(idx, 1);
                            saveService(service);
                            renderGallery();
                            // update main image if removed first
                            if (!service.images.length) imageEl.src = 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80';
                            else imageEl.src = service.images[0].src || service.images[0];
                        });

                        wrapper.appendChild(img);
                        wrapper.appendChild(desc);
                        wrapper.appendChild(remove);
                        galleryEl.appendChild(wrapper);
                    });
                    // update main image
                    if (service.images && service.images.length) {
                        imageEl.src = service.images[0].src || service.images[0];
                    }
                    // Booking detail page renderer
                    (function() {
                        if (!document.getElementById('bookingTitle')) return;

                        const params = new URLSearchParams(window.location.search);
                        const serviceId = params.get('serviceId');
                        const orderId = params.get('orderId');

                        // helper to load orders
                        const ordersKey = 'demoServiceOrdersV1';
                        function loadAllOrders() { const raw = localStorage.getItem(ordersKey); return raw ? JSON.parse(raw) : {}; }

                        const bookingTitle = document.getElementById('bookingTitle');
                        const bookingMeta = document.getElementById('bookingMeta');
                        const bookingDate = document.getElementById('bookingDate');
                        const bookingTime = document.getElementById('bookingTime');
                        const bookingLocation = document.getElementById('bookingLocation');
                        const bookingServiceDetail = document.getElementById('bookingServiceDetail');
                        const bookingCost = document.getElementById('bookingCost');
                        const bookingNotes = document.getElementById('bookingNotes');
                        const clientAvatar = document.getElementById('clientAvatar');
                        const clientName = document.getElementById('clientName');
                        const clientEmail = document.getElementById('clientEmail');

                        const managePaymentBtn = document.getElementById('managePaymentBtn');
                        const clientManagePayments = document.getElementById('clientManagePayments');
                        const requestRescheduleBtn = document.getElementById('requestRescheduleBtn');
                        const cancelBookingBtn = document.getElementById('cancelBookingBtn');

                        const servicesRaw = localStorage.getItem('demoServicesV1');
                        const services = servicesRaw ? JSON.parse(servicesRaw) : [];
                        const svc = services.find(s => s.id === serviceId);
                        const allOrders = loadAllOrders();
                        const orders = allOrders[serviceId] || [];
                        const order = orders.find(o => o.id === orderId);

                        if (!order) {
                            bookingTitle.textContent = 'Booking not found';
                            bookingMeta.textContent = '';
                            return;
                        }

                        bookingTitle.textContent = svc ? svc.title : 'Booking';
                        bookingMeta.textContent = `Booking ID: #${order.id}`;

                        // date/time parsing from ISO; for demo we show date and time range
                        const d = new Date(order.date);
                        bookingDate.textContent = d.toLocaleDateString();
                        bookingTime.textContent = d.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) + ' - ' + new Date(d.getTime() + (4*3600*1000)).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
                        bookingLocation.textContent = svc ? (svc.location || 'Location not set') : 'Location not set';

                        bookingServiceDetail.innerHTML = `<strong>${escapeHtml(order.client)}</strong><div style="color:var(--dark-gray);margin-top:6px">${escapeHtml(order.notes || svc && svc.description || '')}</div>`;
                        bookingCost.textContent = `$${(parseFloat(order.amount)||0).toFixed(2)}`;
                        bookingNotes.textContent = order.notes || '—';

                        // client card
                        clientName.textContent = order.client;
                        clientEmail.textContent = order.client && (order.client.replace(/\s+/g,'.').toLowerCase() + '@example.com');

                        // demo handlers
                        if (managePaymentBtn) managePaymentBtn.addEventListener('click', function() { alert('Open payments modal (demo)'); });
                        if (clientManagePayments) clientManagePayments.addEventListener('click', function() { alert('Open client payment manager (demo)'); });
                        if (requestRescheduleBtn) requestRescheduleBtn.addEventListener('click', function() { alert('Request reschedule sent (demo)'); });
                        if (cancelBookingBtn) cancelBookingBtn.addEventListener('click', function() {
                            if (!confirm('Cancel this booking? This will mark the order as rejected (demo).')) return;
                            // mark rejected
                            const idx = orders.findIndex(o => o.id === orderId);
                            if (idx !== -1) { orders[idx].status = 'rejected'; allOrders[serviceId] = orders; localStorage.setItem(ordersKey, JSON.stringify(allOrders)); alert('Booking cancelled (demo).'); window.location.href = 'bookings.html'; }
                        });

                        // Approve / Reject modal wiring (custom flows)
                        const approveBtn = document.getElementById('approveBookingBtn');
                        const rejectBtn = document.getElementById('rejectBookingBtn');
                        const approveModal = document.getElementById('approveModal');
                        const rejectModal = document.getElementById('rejectModal');
                        const approveConfirmModal = document.getElementById('approveConfirmModal');
                        const rejectConfirmModal = document.getElementById('rejectConfirmModal');
                        const advanceInput = document.getElementById('advanceAmountInput');
                        const approveConfirmBtn = document.getElementById('approveConfirmBtn');
                        const rejectConfirmBtn = document.getElementById('rejectConfirmBtn');
                        const rejectReasonInput = document.getElementById('rejectReasonInput');

                        function openModal(modal) { if (!modal) return; modal.style.display = 'block'; modal.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open'); }
                        function closeModal(modal) { if (!modal) return; modal.style.display = 'none'; modal.setAttribute('aria-hidden','true'); document.body.classList.remove('modal-open'); }

                        // close buttons already handled globally for .close-btn in the script

                        if (approveBtn && approveModal) {
                            approveBtn.addEventListener('click', function() { advanceInput.value = ''; openModal(approveModal); });
                        }

                        if (approveConfirmBtn) {
                            approveConfirmBtn.addEventListener('click', function() {
                                const amt = parseFloat((advanceInput && advanceInput.value) || 0) || 0;
                                // mark approved
                                const idx = orders.findIndex(o => o.id === orderId);
                                if (idx !== -1) {
                                    orders[idx].status = 'approved';
                                    allOrders[serviceId] = orders; localStorage.setItem(ordersKey, JSON.stringify(allOrders));
                                }
                                closeModal(approveModal);
                                // show confirmation with amount
                                const approvedText = document.getElementById('approvedAmountText');
                                if (approvedText) approvedText.textContent = `$${amt.toFixed(2)}`;
                                openModal(approveConfirmModal);
                                // update UI
                                renderFinancialSummary(service);
                                renderOrdersList(service);
                                if (typeof renderPaymentsReceived === 'function') renderPaymentsReceived();
                            });
                        }

                        if (rejectBtn && rejectModal) {
                            rejectBtn.addEventListener('click', function() { rejectReasonInput.value = ''; openModal(rejectModal); });
                        }

                        if (rejectConfirmBtn) {
                            rejectConfirmBtn.addEventListener('click', function() {
                                const reason = (rejectReasonInput && rejectReasonInput.value.trim()) || '—';
                                const idx = orders.findIndex(o => o.id === orderId);
                                if (idx !== -1) { orders[idx].status = 'rejected'; orders[idx].rejectReason = reason; allOrders[serviceId] = orders; localStorage.setItem(ordersKey, JSON.stringify(allOrders)); }
                                closeModal(rejectModal);
                                // populate rejection confirmation modal
                                const clientEl = document.getElementById('rejectConfirmClient');
                                const serviceEl = document.getElementById('rejectConfirmService');
                                const dateEl = document.getElementById('rejectConfirmDate');
                                const reasonEl = document.getElementById('rejectConfirmReason');
                                if (clientEl) clientEl.textContent = order.client || '';
                                if (serviceEl) serviceEl.textContent = svc ? svc.title : '';
                                if (dateEl) dateEl.textContent = new Date(order.date).toLocaleString();
                                if (reasonEl) reasonEl.textContent = reason;
                                openModal(rejectConfirmModal);
                                renderFinancialSummary(service);
                                renderOrdersList(service);
                            });
                        }
                    })();
                }

                if (addImagesBtn && imageUploadInput) {
                    addImagesBtn.addEventListener('click', function() {
                        const files = imageUploadInput.files;
                        if (!files || files.length === 0) {
                            alert('Please choose one or more image files (use the Upload Photos button).');
                            return;
                        }

                        const descText = (imageDescInput && imageDescInput.value.trim()) || '';

                        // ensure images array
                        service.images = service.images || [];

                        const readers = [];
                        for (let i = 0; i < files.length; i++) {
                            const f = files[i];
                            if (!f.type.startsWith('image/')) continue;
                            readers.push(new Promise((resolve) => {
                                const r = new FileReader();
                                r.onload = function(ev) { resolve({ src: ev.target.result, description: descText, uploadedAt: new Date().toISOString() }); };
                                r.readAsDataURL(f);
                            }));
                        }

                        Promise.all(readers).then(newImages => {
                            // prepend so newest first
                            service.images = (newImages.concat(service.images || []));
                            saveService(service);
                            renderGallery();
                            imageUploadInput.value = ''; // clear
                            if (descText && imageDescInput) imageDescInput.value = '';
                            alert('Images added (demo).');
                        }).catch(err => {
                            console.error(err);
                            alert('Error reading images.');
                        });
                    });
                }

                renderGallery();

                // Service analytics (bookings and revenue mock)
                try {
                    if (typeof Chart !== 'undefined') {
                        const bookingsCtx = document.getElementById('serviceBookingsChart');
                        const revenueCtx = document.getElementById('serviceRevenueChart');
                        if (bookingsCtx) {
                            const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
                            // create mock series based on service.bookings
                            const base = Math.max(1, (service.bookings || 5));
                            const bookingsData = months.map((m, i) => Math.max(0, Math.round(base * (0.5 + Math.sin(i/2) * 0.5 + Math.random()*0.6))));
                            new Chart(bookingsCtx, {
                                type: 'line',
                                data: { labels: months, datasets: [{ label: 'Monthly Bookings', data: bookingsData, borderColor: '#1E88E5', backgroundColor: 'rgba(30,136,229,0.12)', tension: 0.35 }] },
                                options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index' }, scales: { y: { beginAtZero: true } } }
                            });
                        }

                        if (revenueCtx) {
                            const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
                            const avg = service.price || 300;
                            const revenueData = months.map((m, i) => Math.max(0, Math.round(avg * (service.bookings || 1) * (0.5 + Math.abs(Math.cos(i/3))) * (0.4 + Math.random()*0.8))));
                            new Chart(revenueCtx, {
                                type: 'bar',
                                data: { labels: months, datasets: [{ label: 'Estimated Revenue', data: revenueData, backgroundColor: 'rgba(30,136,229,0.7)', borderColor: '#1E88E5' }] },
                                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
                            });
                        }
                    }
                } catch (e) {
                    console.warn('Chart render failed', e);
                }

                // --- Orders & Financials ---
                // Seed sample orders for the service if none exist
                const ordersKey = 'demoServiceOrdersV1';

                function loadAllOrders() {
                    const raw = localStorage.getItem(ordersKey);
                    return raw ? JSON.parse(raw) : {};
                }

                function saveAllOrders(obj) {
                    localStorage.setItem(ordersKey, JSON.stringify(obj));
                }

                function ensureSeedOrdersForService(svc) {
                    const all = loadAllOrders();
                    if (!all[svc.id] || !Array.isArray(all[svc.id]) || all[svc.id].length === 0) {
                        // create 6 demo orders with mixed statuses
                        const seed = [
                            { id: svc.id + '-ord-1', client: 'Alice Johnson', amount: svc.price, status: 'approved', date: daysAgoISO(12), notes: 'Evening event' },
                            { id: svc.id + '-ord-2', client: 'Ben Carter', amount: Math.round(svc.price * 0.8), status: 'pending', date: daysAgoISO(30), notes: 'Half-day' },
                            { id: svc.id + '-ord-3', client: 'Clara Park', amount: Math.round(svc.price * 1.5), status: 'approved', date: daysAgoISO(45), notes: 'Premium package' },
                            { id: svc.id + '-ord-4', client: 'David Lee', amount: Math.round(svc.price * 0.5), status: 'rejected', date: daysAgoISO(8), notes: 'Budget constraint' },
                            { id: svc.id + '-ord-5', client: 'Eva Mendes', amount: svc.price, status: 'approved', date: daysAgoISO(3), notes: '' },
                            { id: svc.id + '-ord-6', client: 'Frank Gilbert', amount: Math.round(svc.price * 0.6), status: 'pending', date: daysAgoISO(1), notes: 'Needs AV' }
                        ];
                        all[svc.id] = seed;
                        saveAllOrders(all);
                    }
                }

                function daysAgoISO(n) { return new Date(Date.now() - n*24*3600*1000).toISOString(); }

                function computeFinancialsForService(svc) {
                    const all = loadAllOrders();
                    const orders = all[svc.id] || [];
                    const approved = orders.filter(o => o.status === 'approved');
                    const rejected = orders.filter(o => o.status === 'rejected');
                    const pending = orders.filter(o => o.status === 'pending');

                    const revenue = approved.reduce((s,o) => s + (parseFloat(o.amount) || 0), 0);
                    // demo expenditure heuristic: 30% of revenue + fixed costs per order
                    const expend = approved.reduce((s,o) => s + ((parseFloat(o.amount) || 0) * 0.3 + 20), 0);
                    const profit = revenue - expend;

                    return { revenue, expend, profit, counts: { approved: approved.length, rejected: rejected.length, pending: pending.length }, orders };
                }

                function renderFinancialSummary(svc) {
                    const elRev = document.getElementById('totalRevenue');
                    const elExp = document.getElementById('totalExpenditure');
                    const elProfit = document.getElementById('totalProfit');
                    if (!elRev || !elExp || !elProfit) return;
                    const f = computeFinancialsForService(svc);
                    elRev.textContent = `$${f.revenue.toFixed(2)}`;
                    elExp.textContent = `$${f.expend.toFixed(2)}`;
                    elProfit.textContent = `${f.profit >= 0 ? '$' + f.profit.toFixed(2) : '-$' + Math.abs(f.profit).toFixed(2)}`;
                    // small color hint
                    elProfit.style.color = f.profit >= 0 ? '#2a9d8f' : '#d64550';
                }

                function renderOrdersList(svc) {
                    const ordersEl = document.getElementById('ordersList');
                    if (!ordersEl) return;
                    const all = loadAllOrders();
                    const arr = all[svc.id] || [];
                    const search = (document.getElementById('orderSearchInput') || {}).value || '';
                    const filter = (document.getElementById('orderFilterStatus') || {}).value || 'all';

                    const filtered = arr.filter(o => {
                        if (filter !== 'all' && o.status !== filter) return false;
                        if (!search) return true;
                        const s = `${o.client} ${o.notes} ${o.id}`.toLowerCase();
                        return s.includes(search.toLowerCase());
                    });

                    ordersEl.innerHTML = '';
                    if (filtered.length === 0) {
                        ordersEl.innerHTML = '<p class="text-muted">No orders yet.</p>';
                        return;
                    }

                    filtered.forEach(o => {
                        const row = document.createElement('div');
                        row.className = 'payout-item';
                        row.style.display = 'flex';
                        row.style.justifyContent = 'space-between';
                        row.style.alignItems = 'center';
                        row.innerHTML = `<div><strong>${escapeHtml(o.client)}</strong> <div class="payout-meta">${new Date(o.date).toLocaleDateString()} • ${escapeHtml(o.notes || '')}</div></div><div style="text-align:right"><div style="font-weight:600">$${(parseFloat(o.amount)||0).toFixed(2)}</div><div style="font-size:12px;color:var(--dark-gray)">${escapeHtml(o.status)}</div></div>`;

                        const actions = document.createElement('div');
                        actions.style.marginLeft = '10px';
                        // Always show a single View button that links to booking detail
                        const viewOnly = document.createElement('button');
                        viewOnly.className = 'btn btn-primary btn-sm';
                        viewOnly.innerHTML = '<i class="fas fa-eye"></i> View';
                        viewOnly.addEventListener('click', function() { window.location.href = `booking-detail.html?serviceId=${encodeURIComponent(svc.id)}&orderId=${encodeURIComponent(o.id)}`; });
                        actions.appendChild(viewOnly);

                        row.appendChild(actions);
                        ordersEl.appendChild(row);
                    });
                }

                function updateOrderStatus(svcId, orderId, status) {
                    const all = loadAllOrders();
                    const list = all[svcId] || [];
                    const idx = list.findIndex(o => o.id === orderId);
                    if (idx === -1) return;
                    list[idx].status = status;
                    // if approved push a simulated payment into paymentsReceived for demo
                    if (status === 'approved') {
                        const payment = { payer: list[idx].client, amount: list[idx].amount, methodLabel: 'Offline', date: new Date().toISOString() };
                        const savedPayments = localStorage.getItem('paymentsReceived');
                        const arr = savedPayments ? JSON.parse(savedPayments) : [];
                        arr.unshift(payment);
                        localStorage.setItem('paymentsReceived', JSON.stringify(arr));
                    }
                    all[svcId] = list;
                    saveAllOrders(all);
                    renderFinancialSummary(service);
                    renderOrdersList(service);
                    // also update payments list if present on page
                    if (typeof renderPaymentsReceived === 'function') renderPaymentsReceived();
                }

                // Wire filters
                const orderSearch = document.getElementById('orderSearchInput');
                const orderFilter = document.getElementById('orderFilterStatus');
                if (orderSearch) orderSearch.addEventListener('input', function() { renderOrdersList(service); });
                if (orderFilter) orderFilter.addEventListener('change', function() { renderOrdersList(service); });

                // ensure seeded orders, then render
                ensureSeedOrdersForService(service);
                renderFinancialSummary(service);
                renderOrdersList(service);
            }
        }
    })();

// Booking-detail standalone renderer (runs when booking-detail.html is loaded)
(function() {
    if (!document.getElementById('bookingTitle')) return;

    const params = new URLSearchParams(window.location.search);
    const serviceId = params.get('serviceId');
    const orderId = params.get('orderId');

    const services = JSON.parse(localStorage.getItem('demoServicesV1') || '[]');
    const ordersAll = JSON.parse(localStorage.getItem('demoServiceOrdersV1') || '{}');
    const svc = services.find(s => s.id === serviceId);
    // ensure there are seeded orders for this service for demo flows
    function daysAgoISO(n) { return new Date(Date.now() - n*24*3600*1000).toISOString(); }
    function seedOrdersForService(s) {
        const all = JSON.parse(localStorage.getItem('demoServiceOrdersV1') || '{}');
        if (!all[s.id] || !Array.isArray(all[s.id]) || all[s.id].length === 0) {
            const seed = [
                { id: s.id + '-ord-1', client: 'Alice Johnson', amount: s.price, status: 'approved', date: daysAgoISO(12), notes: 'Evening event' },
                { id: s.id + '-ord-2', client: 'Ben Carter', amount: Math.round(s.price * 0.8), status: 'pending', date: daysAgoISO(30), notes: 'Half-day' },
                { id: s.id + '-ord-3', client: 'Clara Park', amount: Math.round(s.price * 1.5), status: 'approved', date: daysAgoISO(45), notes: 'Premium package' }
            ];
            all[s.id] = seed;
            localStorage.setItem('demoServiceOrdersV1', JSON.stringify(all));
        }
    }
    if (svc) seedOrdersForService(svc);
    const orders = JSON.parse(localStorage.getItem('demoServiceOrdersV1') || '{}')[serviceId] || [];
    const order = orders.find(o => o.id === orderId);

    const bookingTitle = document.getElementById('bookingTitle');
    const bookingMeta = document.getElementById('bookingMeta');
    const bookingDate = document.getElementById('bookingDate');
    const bookingTime = document.getElementById('bookingTime');
    const bookingLocation = document.getElementById('bookingLocation');
    const bookingServiceDetail = document.getElementById('bookingServiceDetail');
    const bookingCost = document.getElementById('bookingCost');
    const bookingNotes = document.getElementById('bookingNotes');
    const clientName = document.getElementById('clientName');
    const clientEmail = document.getElementById('clientEmail');
    const bookingStatusBadge = document.getElementById('bookingStatusBadge');

    if (!order) {
        bookingTitle.textContent = 'Booking not found';
        bookingMeta.textContent = '';
        return;
    }

    bookingTitle.textContent = svc ? svc.title : 'Booking';
    bookingMeta.textContent = `Booking ID: #${order.id}`;
    const d = new Date(order.date);
    bookingDate.textContent = d.toLocaleDateString();
    bookingTime.textContent = d.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) + ' - ' + new Date(d.getTime() + (4*3600*1000)).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
    bookingLocation.textContent = svc ? (svc.location || 'Location not set') : 'Location not set';
    bookingServiceDetail.innerHTML = `<strong>${(order.client||'')}</strong><div style="color:var(--dark-gray);margin-top:6px">${(order.notes||'')}</div>`;
    bookingCost.textContent = `$${(parseFloat(order.amount)||0).toFixed(2)}`;
    bookingNotes.textContent = order.notes || '—';
    clientName.textContent = order.client || '';
    clientEmail.textContent = order.client && (order.client.replace(/\s+/g,'.').toLowerCase() + '@example.com');

    // update visible status badge
    if (bookingStatusBadge) {
        bookingStatusBadge.style.display = 'block';
        bookingStatusBadge.className = 'status-badge ' + (order.status || 'pending');
        bookingStatusBadge.innerHTML = (order.status === 'approved' ? '<i class="fas fa-check-circle"></i> Approved' : (order.status === 'rejected' ? '<i class="fas fa-times-circle"></i> Rejected' : '<i class="fas fa-hourglass-half"></i> '+ (order.status||'Pending')));
    }

    // modal helper (use flex + .show for CSS to center content)
    function openModal(modal) {
        if (!modal) return;
        modal.style.display = 'flex';
        modal.classList.add('show');
        modal.setAttribute('aria-hidden','false');
        document.body.classList.add('modal-open');
    }
    function closeModal(modal) {
        if (!modal) return;
        modal.style.display = 'none';
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden','true');
        document.body.classList.remove('modal-open');
    }

    // debug: log found elements
    console.log('Booking-detail renderer initialized. Elements:', {
        approveBtn: !!approveBtn,
        rejectBtn: !!rejectBtn,
        approveModal: !!approveModal,
        rejectModal: !!rejectModal
    });

    // fallback: delegated click handler in case direct listeners aren't attached
    document.addEventListener('click', function (ev) {
        const a = ev.target.closest && ev.target.closest('#approveBookingBtn');
        if (a) { if (advanceInput) advanceInput.value = ''; openModal(approveModal); return; }
        const r = ev.target.closest && ev.target.closest('#rejectBookingBtn');
        if (r) { if (rejectReasonInput) rejectReasonInput.value = ''; openModal(rejectModal); return; }
    });

    // wire buttons
    const approveBtn = document.getElementById('approveBookingBtn');
    const rejectBtn = document.getElementById('rejectBookingBtn');
    const approveModal = document.getElementById('approveModal');
    const rejectModal = document.getElementById('rejectModal');
    const approveConfirmModal = document.getElementById('approveConfirmModal');
    const rejectConfirmModal = document.getElementById('rejectConfirmModal');
    const advanceInput = document.getElementById('advanceAmountInput');
    const approveConfirmBtn = document.getElementById('approveConfirmBtn');
    const rejectConfirmBtn = document.getElementById('rejectConfirmBtn');
    const rejectReasonInput = document.getElementById('rejectReasonInput');

    if (approveBtn && approveModal) {
        approveBtn.addEventListener('click', function() {
            if (advanceInput) advanceInput.value = '';
            openModal(approveModal);
        });
    }

    if (approveConfirmBtn) {
        approveConfirmBtn.addEventListener('click', function() {
            const amt = parseFloat((advanceInput && advanceInput.value) || 0) || 0;
            // update order
            const idx = orders.findIndex(o => o.id === orderId);
            if (idx !== -1) { orders[idx].status = 'approved'; ordersAll[serviceId] = orders; localStorage.setItem('demoServiceOrdersV1', JSON.stringify(ordersAll)); }
            // simulate payment entry
            const payments = JSON.parse(localStorage.getItem('paymentsReceived') || '[]');
            payments.unshift({ payer: order.client, amount: amt || order.amount, methodLabel: 'Offline', date: new Date().toISOString() });
            localStorage.setItem('paymentsReceived', JSON.stringify(payments));
            closeModal(approveModal);
            const amtText = document.getElementById('approvedAmountText'); if (amtText) amtText.textContent = `$${(amt||order.amount).toFixed(2)}`;
            openModal(approveConfirmModal);
            // update badge
            if (bookingStatusBadge) { bookingStatusBadge.className = 'status-badge confirmed'; bookingStatusBadge.innerHTML = '<i class="fas fa-check-circle"></i> Approved'; }
        });
    }

    if (rejectBtn && rejectModal) {
        rejectBtn.addEventListener('click', function() { if (rejectReasonInput) rejectReasonInput.value = ''; openModal(rejectModal); });
    }

    if (rejectConfirmBtn) {
        rejectConfirmBtn.addEventListener('click', function() {
            const reason = (rejectReasonInput && rejectReasonInput.value.trim()) || '—';
            const idx = orders.findIndex(o => o.id === orderId);
            if (idx !== -1) { orders[idx].status = 'rejected'; orders[idx].rejectReason = reason; ordersAll[serviceId] = orders; localStorage.setItem('demoServiceOrdersV1', JSON.stringify(ordersAll)); }
            closeModal(rejectModal);
            // populate reject confirm modal
            const clientEl = document.getElementById('rejectConfirmClient');
            const serviceEl = document.getElementById('rejectConfirmService');
            const dateEl = document.getElementById('rejectConfirmDate');
            const reasonEl = document.getElementById('rejectConfirmReason');
            if (clientEl) clientEl.textContent = order.client || '';
            if (serviceEl) serviceEl.textContent = svc ? svc.title : '';
            if (dateEl) dateEl.textContent = new Date(order.date).toLocaleString();
            if (reasonEl) reasonEl.textContent = reason;
            openModal(rejectConfirmModal);
            if (bookingStatusBadge) { bookingStatusBadge.className = 'status-badge cancelled'; bookingStatusBadge.innerHTML = '<i class="fas fa-times-circle"></i> Rejected'; }
        });
    }

    // global close handlers (for modals added in HTML we still rely on existing .close-btn click listener)
})();