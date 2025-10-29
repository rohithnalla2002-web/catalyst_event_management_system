// general-ledger.js — aggregates demo data, populates Services center and revenue-by-service chart
(function(){
    function safeParse(v, fallback){ try { return JSON.parse(v||'null')||fallback; } catch(e) { return fallback; } }

    function seedServicesIfMissing(){
        const key = 'demoServicesV1';
        const existing = localStorage.getItem(key);
        if (existing) return JSON.parse(existing);
        const demo = [
            { id: 'wedding-photography', title: 'Wedding Photography' },
            { id: 'event-catering', title: 'Event Catering' },
            { id: 'venue-decoration', title: 'Venue Decoration' },
            { id: 'dj-services', title: 'DJ Services' }
        ];
        localStorage.setItem(key, JSON.stringify(demo));
        return demo;
    }

    function loadOrdersAll(){
        return safeParse(localStorage.getItem('demoServiceOrdersV1'), {});
    }

    function sumApprovedRevenueForService(orders){
        if (!Array.isArray(orders)) return 0;
        return orders.filter(o=>o.status==='approved').reduce((s,o)=>s + (parseFloat(o.amount)||0), 0);
    }

    function countBookings(orders){
        if (!Array.isArray(orders)) return 0;
        return orders.length;
    }

    function buildServiceCard(s){
        const card = document.createElement('div');
        card.className = 'summary-card';
        card.style.padding = '12px';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.gap = '8px';

        const title = document.createElement('div');
        title.style.fontWeight = 700;
        title.style.color = 'var(--text-primary)';
        title.textContent = s.title || s.id;

        const meta = document.createElement('div');
        meta.style.display = 'flex';
        meta.style.justifyContent = 'space-between';
        meta.style.alignItems = 'center';

        const rev = document.createElement('div');
        rev.className = 'summary-value';
        rev.style.fontSize = '16px';
        rev.textContent = '$0.00';
        rev.dataset.serviceId = s.id;

        const bookings = document.createElement('div');
        bookings.style.fontSize = '13px';
        bookings.style.color = 'var(--text-muted)';
        bookings.textContent = '0 bookings';
        bookings.dataset.serviceId = s.id;

        meta.appendChild(rev);
        meta.appendChild(bookings);

        const actions = document.createElement('div');
        actions.style.display = 'flex';
        actions.style.gap = '8px';

        const viewBtn = document.createElement('a');
        viewBtn.className = 'action-btn btn-outline';
        viewBtn.href = `service-overview.html?id=${encodeURIComponent(s.id)}`;
        viewBtn.innerHTML = '<i class="fas fa-eye"></i> View';

        const exportBtn = document.createElement('button');
        exportBtn.className = 'action-btn btn-outline';
        exportBtn.type = 'button';
        exportBtn.innerHTML = '<i class="fas fa-file-csv"></i> Export';
        exportBtn.addEventListener('click', function(){ exportServiceCSV(s.id); });

        actions.appendChild(viewBtn);
        actions.appendChild(exportBtn);

        card.appendChild(title);
        card.appendChild(meta);
        card.appendChild(actions);
        return card;
    }

    function buildServicesCenter(services, ordersAll){
        const container = document.getElementById('servicesCenter');
        if (!container) return;
        container.innerHTML = '';
        services.forEach(s => {
            const card = buildServiceCard(s);
            container.appendChild(card);
            // fill values
            const orders = ordersAll[s.id] || [];
            const revenue = sumApprovedRevenueForService(orders);
            const bookingsCount = countBookings(orders);
            const revEl = card.querySelector('.summary-value');
            const bookEl = card.querySelector('[data-service-id] ~ [data-service-id]') || card.querySelector('div[style]');
            if (revEl) revEl.textContent = '$' + revenue.toFixed(2);
            // find the bookings element inside meta — easier to query the second child
            const metaChildren = card.querySelectorAll('div');
            // set the bookings text via the known bookings element
            const bookingsDiv = card.querySelector('[style]') ;
            // fallback: update the element we created earlier
            const bookingsTag = card.querySelector('[data-service-id]')?.nextSibling || card.querySelector('div[style]');
            // simpler: update the 'bookings' node we created earlier
            const bookingNode = card.querySelector('div');
            // set the specific bookings element directly (we have reference above as bookings variable in outer scope)
            // but since we can't access outer variable, find using text
            const possible = card.querySelectorAll('div');
            // naive: find node containing 'bookings' string placeholder
            for (let el of possible){ if (el.textContent && el.textContent.indexOf('bookings')!==-1){ el.textContent = bookingsCount + ' bookings'; break; } }
        });
    }

    function aggregateForChart(services, ordersAll){
        const labels = [];
        const data = [];
        services.forEach(s => {
            const orders = ordersAll[s.id] || [];
            const r = sumApprovedRevenueForService(orders);
            labels.push(s.title || s.id);
            data.push(r);
        });
        return { labels, data };
    }

    function renderRevenueByServiceChart(labels, data){
        const ctx = document.getElementById('revenueByServiceChart');
        if (!ctx || typeof Chart === 'undefined') return;
        // destroy existing chart instance if present
        if (ctx._ledgerChart) { try { ctx._ledgerChart.destroy(); } catch(e){} }
        const colors = [ '#1E88E5','#10b981','#f59e0b','#ef4444','#5BAEFF','#115293' ];
        ctx._ledgerChart = new Chart(ctx, {
            type: 'doughnut',
            data: { labels: labels, datasets: [{ data: data, backgroundColor: labels.map((_,i)=>colors[i%colors.length]) }] },
            options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom'}} }
        });
    }

    function exportServiceCSV(serviceId){
        const all = loadOrdersAll();
        const rows = all[serviceId] || [];
        if (!rows.length) { alert('No orders for this service (demo).'); return; }
        const headers = ['Order ID','Client','Date','Amount','Status','Notes'];
        const csv = [headers.join(',')].concat(rows.map(r=>{
            const date = r.date ? new Date(r.date).toLocaleString() : '';
            const amount = (parseFloat(r.amount)||0).toFixed(2);
            return [escapeCsv(r.id), escapeCsv(r.client), escapeCsv(date), amount, escapeCsv(r.status), escapeCsv(r.notes || '')].join(',');
        })).join('\n');
        downloadBlob(csv, `service-${serviceId}-orders.csv`, 'text/csv;charset=utf-8;');
    }

    function exportAllServicesCSV(){
        const services = seedServicesIfMissing();
        const all = loadOrdersAll();
        const headers = ['Service ID','Service Title','Order ID','Client','Date','Amount','Status','Notes'];
        const lines = [headers.join(',')];
        services.forEach(s => {
            const rows = all[s.id] || [];
            rows.forEach(r => {
                const date = r.date ? new Date(r.date).toLocaleString() : '';
                const amount = (parseFloat(r.amount)||0).toFixed(2);
                lines.push([escapeCsv(s.id), escapeCsv(s.title||''), escapeCsv(r.id), escapeCsv(r.client||''), escapeCsv(date), amount, escapeCsv(r.status||''), escapeCsv(r.notes||'')].join(','));
            });
        });
        if (lines.length===1) { alert('No orders to export (demo).'); return; }
        downloadBlob(lines.join('\n'), 'all-services-orders.csv', 'text/csv;charset=utf-8;');
    }

    function escapeCsv(v){ if (v===null || v===undefined) return ''; return '"'+String(v).replace(/"/g,'""')+'"'; }
    function downloadBlob(text, filename, mime){ const blob = new Blob([text], { type: mime }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); setTimeout(()=>{ a.remove(); URL.revokeObjectURL(url); }, 250); }

    function init(){
        const services = seedServicesIfMissing();
        const ordersAll = loadOrdersAll();

        // Render center service cards
        buildServicesCenter(services, ordersAll);

        // Render chart
        const ag = aggregateForChart(services, ordersAll);
        renderRevenueByServiceChart(ag.labels, ag.data);

        // wire export all
        const expAll = document.getElementById('exportAllServicesBtn');
        if (expAll) expAll.addEventListener('click', exportAllServicesCSV);

        // wire period filter (re-render on change)
        const period = document.getElementById('serviceRevenuePeriod');
        if (period) period.addEventListener('change', function(){
            // Period filtering is demo-only; in a real app we'd filter orders by date here
            // For demo just re-run aggregation so user sees immediate feedback if data changed
            const ag2 = aggregateForChart(services, loadOrdersAll());
            renderRevenueByServiceChart(ag2.labels, ag2.data);
        });

        // Credits/Debits rendering and filters
        function loadPayments() {
            try { return JSON.parse(localStorage.getItem('paymentsReceived') || '[]'); } catch(e){ return []; }
        }

        function seedExpensesIfMissing(){
            const key = 'demoExpensesV1';
            const existing = localStorage.getItem(key);
            if (existing) return JSON.parse(existing);
            const demo = [
                { id: 'exp-1', date: new Date(Date.now()-6*24*3600*1000).toISOString(), account: 'Office Supplies', amount: 245.00, serviceId: '' },
                { id: 'exp-2', date: new Date(Date.now()-12*24*3600*1000).toISOString(), account: 'Equipment', amount: 850.00, serviceId: '' },
                { id: 'exp-3', date: new Date(Date.now()-3*24*3600*1000).toISOString(), account: 'Travel', amount: 120.50, serviceId: '' }
            ];
            localStorage.setItem(key, JSON.stringify(demo));
            return demo;
        }

        function loadExpenses(){ return seedExpensesIfMissing(); }

        function formatCurrency(v){ return '$' + (parseFloat(v)||0).toFixed(2); }

        function renderEntries(){
            const servicesList = seedServicesIfMissing();
            const payments = loadPayments();
            const expenses = loadExpenses();

            // populate service selects
            const creditsSelect = document.getElementById('creditsServiceFilter');
            const debitsSelect = document.getElementById('debitsServiceFilter');
            [creditsSelect, debitsSelect].forEach(sel => {
                if (!sel) return;
                const cur = sel.value || 'all';
                sel.innerHTML = '<option value="all">All Services</option>';
                servicesList.forEach(s=>{ const o=document.createElement('option'); o.value=s.id; o.textContent=s.title||s.id; sel.appendChild(o); });
                sel.value = cur;
            });

            // read filters
            const cService = (document.getElementById('creditsServiceFilter')||{}).value || 'all';
            const dService = (document.getElementById('debitsServiceFilter')||{}).value || 'all';
            const cFrom = (document.getElementById('creditsFrom')||{}).value;
            const cTo = (document.getElementById('creditsTo')||{}).value;
            const dFrom = (document.getElementById('debitsFrom')||{}).value;
            const dTo = (document.getElementById('debitsTo')||{}).value;

            function inRange(dateISO, from, to){ if(!dateISO) return false; const t=new Date(dateISO).getTime(); if(from && t < new Date(from).getTime()) return false; if(to && t > new Date(to).getTime() + (24*3600*1000-1)) return false; return true; }

            // Credits come from paymentsReceived (and also approved orders if payments empty)
            const creditsSource = payments.length ? payments : (function(){
                // fallback: build from approved orders
                const arr = [];
                Object.keys(ordersAll).forEach(sid=> ordersAll[sid].forEach(o=>{ if(o.status==='approved') arr.push({ payer: o.client, amount: parseFloat(o.amount)||0, date: o.date, serviceId: sid, note: o.notes }); }));
                return arr;
            })();

            const creditsFiltered = creditsSource.filter(p=>{
                if (cService && cService!=='all') { if ((p.serviceId||'') !== cService) return false; }
                if (cFrom || cTo) { if (!inRange(p.date, cFrom, cTo)) return false; }
                return true;
            });

            // Debits from expenses list — we allow linking to a serviceId if present
            const debitsFiltered = expenses.filter(e=>{
                if (dService && dService!=='all') { if ((e.serviceId||'') !== dService) return false; }
                if (dFrom || dTo) { if (!inRange(e.date, dFrom, dTo)) return false; }
                return true;
            });

            // render lists
            const creditsListEl = document.getElementById('creditsList');
            const debitsListEl = document.getElementById('debitsList');
            const creditsTotalEl = document.getElementById('creditsTotal');
            const debitsTotalEl = document.getElementById('debitsTotal');
            const profitEl = document.getElementById('profitValue');

            if (creditsListEl) creditsListEl.innerHTML = '';
            if (debitsListEl) debitsListEl.innerHTML = '';

            let creditsSum = 0;
            creditsFiltered.slice(0,50).forEach(p=>{
                creditsSum += parseFloat(p.amount)||0;
                const row = document.createElement('div');
                row.style.display='flex'; row.style.justifyContent='space-between'; row.style.alignItems='center'; row.style.padding='8px 6px'; row.style.borderBottom='1px solid var(--border-color)';
                row.innerHTML = `<div style="max-width:70%;"><div style="font-weight:600">${escapeHtml(p.payer||p.methodLabel||'Payment')}</div><div style="font-size:12px;color:var(--text-muted)">${new Date(p.date||'').toLocaleString()||''} ${p.serviceId?('<span style="margin-left:6px;font-weight:600">•</span> '+escapeHtml(p.serviceId)):''}</div></div><div style="text-align:right;font-weight:700;color:var(--success-green)">${formatCurrency(p.amount)}</div>`;
                creditsListEl.appendChild(row);
            });

            let debitsSum = 0;
            debitsFiltered.slice(0,50).forEach(e=>{
                debitsSum += parseFloat(e.amount)||0;
                const row = document.createElement('div');
                row.style.display='flex'; row.style.justifyContent='space-between'; row.style.alignItems='center'; row.style.padding='8px 6px'; row.style.borderBottom='1px solid var(--border-color)';
                row.innerHTML = `<div style="max-width:70%;"><div style="font-weight:600">${escapeHtml(e.account||'Expense')}</div><div style="font-size:12px;color:var(--text-muted)">${new Date(e.date||'').toLocaleString()||''} ${e.serviceId?('<span style="margin-left:6px;font-weight:600">•</span> '+escapeHtml(e.serviceId)):''}</div></div><div style="text-align:right;font-weight:700;color:var(--danger-red)">${formatCurrency(e.amount)}</div>`;
                debitsListEl.appendChild(row);
            });

            if (creditsTotalEl) creditsTotalEl.textContent = formatCurrency(creditsSum);
            if (debitsTotalEl) debitsTotalEl.textContent = formatCurrency(debitsSum);
            if (profitEl) profitEl.textContent = formatCurrency(creditsSum - debitsSum);

            // wire export buttons
            const exportCreditsBtn = document.getElementById('exportCreditsBtn');
            const exportDebitsBtn = document.getElementById('exportDebitsBtn');
            const exportProfitBtn = document.getElementById('exportProfitBtn');
            if (exportCreditsBtn) exportCreditsBtn.onclick = () => exportEntriesCSV('credits', creditsFiltered);
            if (exportDebitsBtn) exportDebitsBtn.onclick = () => exportEntriesCSV('debits', debitsFiltered);
            if (exportProfitBtn) exportProfitBtn.onclick = () => {
                const lines = [`Metric,Amount`,`Credits,${creditsSum.toFixed(2)}`,`Debits,${debitsSum.toFixed(2)}`,`Profit,${(creditsSum-debitsSum).toFixed(2)}`];
                downloadBlob(lines.join('\n'), 'profit-summary.csv', 'text/csv;charset=utf-8;');
            };
        }

        function exportEntriesCSV(type, items){
            if (!items || !items.length) { alert('No records to export (filtered).'); return; }
            if (type==='credits'){
                const rows = ['Payer,Date,Amount,Service,Note'];
                items.forEach(p=> rows.push(`"${(p.payer||p.methodLabel||'Payment').replace(/"/g,'""')}","${new Date(p.date||'').toLocaleString()}","${(parseFloat(p.amount)||0).toFixed(2)}","${(p.serviceId||'').replace(/"/g,'""')}","${(p.note||'').replace(/"/g,'""')}"`));
                downloadBlob(rows.join('\n'), 'credits-export.csv', 'text/csv;charset=utf-8;');
            } else {
                const rows = ['Account,Date,Amount,Service,Note'];
                items.forEach(e=> rows.push(`"${(e.account||'Expense').replace(/"/g,'""')}","${new Date(e.date||'').toLocaleString()}","${(parseFloat(e.amount)||0).toFixed(2)}","${(e.serviceId||'').replace(/"/g,'""')}","${(e.note||'').replace(/"/g,'""')}"`));
                downloadBlob(rows.join('\n'), 'debits-export.csv', 'text/csv;charset=utf-8;');
            }
        }

        // helper used above
        function escapeHtml(unsafe) { return String(unsafe||'').replace(/[&<>"]+/g, function(s){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[s]||s; }); }

        // attach filter events
        ['creditsServiceFilter','debitsServiceFilter','creditsFrom','creditsTo','debitsFrom','debitsTo'].forEach(id=>{
            const el = document.getElementById(id);
            if (el) el.addEventListener('change', renderEntries);
        });

        // initial render
        renderEntries();

        // update services/chart when storage changes (other pages may seed orders/payments)
        window.addEventListener('storage', function(){
            const s = seedServicesIfMissing();
            const all = loadOrdersAll();
            buildServicesCenter(s, all);
            const ag3 = aggregateForChart(s, all);
            renderRevenueByServiceChart(ag3.labels, ag3.data);
            renderEntries();
        });
    }

    // defer until DOM ready
    if (document.readyState === 'complete' || document.readyState === 'interactive') setTimeout(init,50); else document.addEventListener('DOMContentLoaded', init);
})();
