// Simple tickets helper using localStorage for demo purposes
(function () {
  const KEY = 'supportTickets_v1';

  function nowISO() { return new Date().toISOString(); }

  function getTickets() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '[]');
    } catch (e) { return []; }
  }

  function saveTickets(tickets) {
    localStorage.setItem(KEY, JSON.stringify(tickets));
  }

  function generateId() {
    return 't_' + Math.random().toString(36).slice(2,9);
  }

  function createTicket({title, description, priority, email, attachmentName}){
    const tickets = getTickets();
    const ticket = {
      id: generateId(),
      title: title || 'No title',
      description: description || '',
      priority: priority || 'Normal',
      email: email || '',
      attachment: attachmentName || '',
      status: 'Open',
      createdAt: nowISO(),
      updatedAt: nowISO()
    };
    tickets.unshift(ticket);
    saveTickets(tickets);
    return ticket;
  }

  function updateTicket(id, updates) {
    const tickets = getTickets();
    const idx = tickets.findIndex(t => t.id === id);
    if (idx === -1) return null;
    tickets[idx] = Object.assign({}, tickets[idx], updates, {updatedAt: nowISO()});
    saveTickets(tickets);
    return tickets[idx];
  }

  function filterTickets(tickets, filters = {}) {
    return tickets.filter(ticket => {
      // Status filter
      if (filters.status && filters.status !== 'all' && ticket.status !== filters.status) {
        return false;
      }
      
      // Priority filter
      if (filters.priority && filters.priority !== 'all' && ticket.priority !== filters.priority) {
        return false;
      }
      
      // Date range filter
      if (filters.startDate) {
        const ticketDate = new Date(ticket.createdAt);
        const startDate = new Date(filters.startDate);
        startDate.setHours(0, 0, 0, 0);
        if (ticketDate < startDate) return false;
      }
      
      if (filters.endDate) {
        const ticketDate = new Date(ticket.createdAt);
        const endDate = new Date(filters.endDate);
        endDate.setHours(23, 59, 59, 999);
        if (ticketDate > endDate) return false;
      }
      
      // Search filter
      if (filters.search) {
        const search = filters.search.toLowerCase();
        const inTitle = ticket.title.toLowerCase().includes(search);
        const inDescription = (ticket.description || '').toLowerCase().includes(search);
        if (!inTitle && !inDescription) return false;
      }
      
      return true;
    });
  }

  function updateActiveFilters() {
    const activeFilters = document.getElementById('activeFilters');
    if (!activeFilters) return;
    
    const filters = [];
    const status = document.getElementById('statusFilter')?.value;
    const priority = document.getElementById('priorityFilter')?.value;
    const startDate = document.getElementById('startDate')?.value;
    const endDate = document.getElementById('endDate')?.value;
    const search = document.querySelector('.search-bar input')?.value;
    
    if (status && status !== 'all') filters.push(`Status: ${status}`);
    if (priority && priority !== 'all') filters.push(`Priority: ${priority}`);
    if (startDate || endDate) {
      const dateRange = [];
      if (startDate) dateRange.push(`From: ${startDate}`);
      if (endDate) dateRange.push(`To: ${endDate}`);
      filters.push(dateRange.join(' '));
    }
    if (search) filters.push(`Search: "${search}"`);
    
    if (filters.length) {
      activeFilters.innerHTML = filters.map(f => `<span class="filter-tag">${f}</span>`).join('');
    } else {
      activeFilters.innerHTML = 'No active filters';
    }
  }

  function renderTickets(containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    
    // Get filters
    const filters = {
      status: document.getElementById('statusFilter')?.value,
      priority: document.getElementById('priorityFilter')?.value,
      startDate: document.getElementById('startDate')?.value,
      endDate: document.getElementById('endDate')?.value,
      search: document.querySelector('.search-bar input')?.value
    };
    
    let tickets = getTickets();
    
    // Apply filters
    if (Object.values(filters).some(v => v)) {
      tickets = filterTickets(tickets, filters);
    }
    
    // Update ticket count
    const ticketCount = document.getElementById('ticketCount');
    if (ticketCount) {
      ticketCount.textContent = `${tickets.length} ticket${tickets.length !== 1 ? 's' : ''}`;
    }
    
    // Update active filters display
    updateActiveFilters();
    
    if (tickets.length === 0) {
      container.innerHTML = '<p>No tickets found matching your filters.</p>';
      return;
    }

    const rows = tickets.map(t => {
      const created = new Date(t.createdAt).toLocaleString();
      return `
        <tr data-id="${t.id}">
          <td>${t.title}</td>
          <td>${t.priority}</td>
          <td>${t.email || '-'}</td>
          <td>${t.status}</td>
          <td>${created}</td>
          <td style="white-space:nowrap;">
            <button class="btn btn-outline btn-sm view-ticket">View</button>
            ${t.status === 'Open'? '<button class="btn btn-danger btn-sm close-ticket">Close</button>':''}
          </td>
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Priority</th>
              <th>Contact</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>
    `;

    // attach handlers
    container.querySelectorAll('.close-ticket').forEach(btn => {
      btn.addEventListener('click', (e)=>{
        const tr = e.target.closest('tr');
        const id = tr.getAttribute('data-id');
        updateTicket(id, {status: 'Closed'});
        renderTickets(containerSelector);
      });
    });

    container.querySelectorAll('.view-ticket').forEach(btn => {
      btn.addEventListener('click', (e)=>{
        const tr = e.target.closest('tr');
        const id = tr.getAttribute('data-id');
        const tickets = getTickets();
        const t = tickets.find(x => x.id === id);
        if (!t) return;
        // simple modal
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'block';
        modal.innerHTML = `
          <div class="modal-content card" role="dialog" style="max-width:700px;margin:2rem auto;">
            <div class="modal-header card-header">
              <h2 class="card-title">Ticket: ${t.title}</h2>
              <button class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
              <p><strong>Priority:</strong> ${t.priority}</p>
              <p><strong>Contact:</strong> ${t.email || '-'}</p>
              <p><strong>Status:</strong> ${t.status}</p>
              <p><strong>Description:</strong></p>
              <p>${t.description || '—'}</p>
              ${t.attachment? `<p><strong>Attachment:</strong> ${t.attachment}</p>`: ''}
              <p style="font-size:0.85rem;color:var(--muted-gray);">Created: ${new Date(t.createdAt).toLocaleString()}</p>
            </div>
            <div class="modal-footer card-actions">
              <button class="btn btn-secondary close-btn">Close</button>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
        modal.querySelectorAll('.close-btn').forEach(b=>b.addEventListener('click', ()=> modal.remove()));
      });
    });
  }

  // wire forms if present
  document.addEventListener('DOMContentLoaded', function(){
    const form = document.getElementById('raiseTicketForm');
    if (form) {
      form.addEventListener('submit', function(e){
        e.preventDefault();
        const fd = new FormData(form);
        const title = fd.get('title');
        const description = fd.get('description');
        const priority = fd.get('priority');
        const email = fd.get('email');
        const file = fd.get('attachment');
        const attachmentName = (file && file.name) ? file.name : '';
        const ticket = createTicket({title, description, priority, email, attachmentName});
        // simple success feedback
        alert('Ticket raised — ID: ' + ticket.id);
        // redirect to tickets list if present
        if (window.location.pathname.endsWith('/raise-ticket.html')) {
          window.location.href = 'tickets.html';
        }
      });
    }

    const ticketsContainer = document.getElementById('ticketsList');
    if (ticketsContainer) {
      // Initialize filters
      const applyFilters = () => renderTickets('#ticketsList');
      
      // Filter button handlers
      document.getElementById('applyFilters')?.addEventListener('click', applyFilters);
      
      document.getElementById('clearFilters')?.addEventListener('click', () => {
        // Reset all filters
        document.getElementById('statusFilter').value = 'all';
        document.getElementById('priorityFilter').value = 'all';
        document.getElementById('startDate').value = '';
        document.getElementById('endDate').value = '';
        document.querySelector('.search-bar input').value = '';
        applyFilters();
      });
      
      // Search input handler
      let searchTimeout;
      document.querySelector('.search-bar input')?.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
          applyFilters();
        }, 300);
      });
      
      // Date range validation
      document.getElementById('startDate')?.addEventListener('change', function() {
        const endDate = document.getElementById('endDate');
        endDate.min = this.value; // Prevent end date before start date
      });
      
      document.getElementById('endDate')?.addEventListener('change', function() {
        const startDate = document.getElementById('startDate');
        startDate.max = this.value; // Prevent start date after end date
      });
      
      // Select handlers
      document.getElementById('statusFilter')?.addEventListener('change', applyFilters);
      document.getElementById('priorityFilter')?.addEventListener('change', applyFilters);
      
      // Initial render
      renderTickets('#ticketsList');
    }
  });

  // expose helpers for console/debug
  window._tickets = {getTickets, createTicket, updateTicket, renderTickets};
})();
