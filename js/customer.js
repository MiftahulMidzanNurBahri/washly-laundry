/**
 * Washly - Customer Experience Controller
 * Manages Customer Dashboard, Order Creation, Order Tracking, History & Profile
 */

document.addEventListener('DOMContentLoaded', () => {
  const page = detectCustomerPage();

  switch (page) {
    case 'dashboard':
      initCustomerDashboard();
      break;
    case 'order':
      initOrderCreationPage();
      break;
    case 'order-detail':
      initOrderDetailPage();
      break;
    case 'history':
      initCustomerHistoryPage();
      break;
    case 'profile':
      initCustomerProfilePage();
      break;
  }
});

function detectCustomerPage() {
  const path = window.location.pathname;
  if (/order-detail\.(php|html)$/i.test(path)) return 'order-detail';
  if (/order\.(php|html)$/i.test(path)) return 'order';
  if (/history\.(php|html)$/i.test(path)) return 'history';
  if (/profile\.(php|html)$/i.test(path)) return 'profile';
  if (/dashboard\.(php|html)$/i.test(path)) return 'dashboard';
  return '';
}

async function ensureCustomerSession(redirectRelativePath = '') {
  const user = window.WashlyAPI.ensureSession
    ? await window.WashlyAPI.ensureSession()
    : window.WashlyAPI.getCurrentUser();

  if (!user) {
    const query = redirectRelativePath
      ? `?redirect=${encodeURIComponent(redirectRelativePath)}`
      : '';
    window.location.href = `../login.php${query}`;
    return null;
  }

  if (user.role === 'admin') {
    window.location.href = '../admin/dashboard.php';
    return null;
  }

  return user;
}

function formatHandoverLabel(method) {
  if (method === 'antar-sendiri') return 'Antar Sendiri ke Outlet';
  return 'Penjemputan Kurir';
}

// --------------------------------------------------------------------------
// Customer Dashboard
// --------------------------------------------------------------------------
async function initCustomerDashboard() {
  const user = await ensureCustomerSession('customer/dashboard.php');
  if (!user) return;

  const greetingEl = document.getElementById('user-greeting-name');
  if (greetingEl) greetingEl.textContent = user.name;

  const spotlightContainer = document.getElementById('ongoing-order-spotlight');
  const recentTbody = document.getElementById('recent-orders-tbody');

  if (spotlightContainer) {
    spotlightContainer.innerHTML = `<div class="card"><div class="card-body text-sm text-muted">Memuat status pesanan berjalan...</div></div>`;
  }
  if (recentTbody) {
    recentTbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted" style="padding: 16px;">Memuat riwayat pesanan...</td></tr>`;
  }

  try {
    const orders = await window.WashlyAPI.orders.listCustomerOrders(user.id);

    const activeOrders = orders.filter(o => o.status === 'Menunggu Penyerahan' || o.status === 'Diproses');
    const readyOrders = orders.filter(o => o.status === 'Siap Diambil');
    const completedOrders = orders.filter(o => o.status === 'Diambil');

    const statActive = document.getElementById('stat-active-count');
    const statReady = document.getElementById('stat-ready-count');
    const statCompleted = document.getElementById('stat-completed-count');

    if (statActive) statActive.textContent = activeOrders.length;
    if (statReady) statReady.textContent = readyOrders.length;
    if (statCompleted) statCompleted.textContent = completedOrders.length;

    renderOngoingOrderCard(activeOrders.concat(readyOrders)[0]);
    renderRecentOrdersTable(orders.slice(0, 5));
  } catch (err) {
    console.error('Error loading dashboard data:', err);
    window.WashlyApp.showToast(err.message || 'Gagal memuat data dashboard.', 'error');
    if (spotlightContainer) {
      spotlightContainer.innerHTML = `
        <div class="card">
          <div class="card-body text-sm" style="color: var(--color-error);">
            Gagal memuat data pesanan: ${WashlyValidators.escapeHtml(err.message || 'Terjadi kesalahan koneksi.')}
          </div>
        </div>
      `;
    }
    if (recentTbody) {
      recentTbody.innerHTML = `
        <tr>
          <td colspan="7" class="text-center text-sm" style="padding: 16px; color: var(--color-error);">
            Gagal memuat riwayat pesanan.
          </td>
        </tr>
      `;
    }
  }

  const trackForm = document.getElementById('tracking-quick-form');
  if (trackForm) {
    trackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const codeInput = document.getElementById('tracking-input-code');
      const code = codeInput.value.trim().toUpperCase();
      if (!code) {
        window.WashlyApp.showToast('Masukkan kode pesanan terlebih dahulu.', 'warning');
        return;
      }
      window.location.href = `order-detail.php?id=${encodeURIComponent(code)}`;
    });
  }
}

function renderOngoingOrderCard(order) {
  const container = document.getElementById('ongoing-order-spotlight');
  if (!container) return;

  if (!order) {
    container.innerHTML = `
      <div class="card">
        <div class="empty-state">
          <div class="empty-state-title">Tidak Ada Pesanan Berjalan</div>
          <div class="empty-state-text">Semua pesanan Anda sudah selesai atau belum ada pesanan baru.</div>
          <a href="order.php" class="btn btn-primary btn-sm">Buat Pesanan Baru</a>
        </div>
      </div>
    `;
    return;
  }

  const statusDetails = window.WASHLY_CONFIG.STATUS_DETAILS[order.status];
  const stepIndex = statusDetails ? statusDetails.stepIndex : 1;

  container.innerHTML = `
    <div class="card">
      <div class="card-body">
        <div class="flex items-center justify-between mb-sm flex-wrap gap-xs">
          <div>
            <span class="text-xs text-muted font-medium">Pesanan Aktif</span>
            <h3 style="margin-top: 2px;">${WashlyValidators.escapeHtml(order.id)}</h3>
          </div>
          ${window.WashlyApp.renderStatusBadge(order.status)}
        </div>

        <p class="text-sm text-secondary mb-md">
          Layanan: <strong>${WashlyValidators.escapeHtml(order.serviceName)}</strong> &bull; Metode: <strong>${WashlyValidators.escapeHtml(formatHandoverLabel(order.handoverMethod))}</strong>
        </p>

        <div class="stepper mb-md">
          <div class="step-item ${stepIndex >= 1 ? (stepIndex > 1 ? 'completed' : 'active') : ''}">
            <div class="step-circle">1</div>
            <div class="step-title">Menunggu Penyerahan</div>
          </div>
          <div class="step-item ${stepIndex >= 2 ? (stepIndex > 2 ? 'completed' : 'active') : ''}">
            <div class="step-circle">2</div>
            <div class="step-title">Diproses</div>
          </div>
          <div class="step-item ${stepIndex >= 3 ? (stepIndex > 3 ? 'completed' : 'active') : ''}">
            <div class="step-circle">3</div>
            <div class="step-title">Siap Diambil</div>
          </div>
          <div class="step-item ${stepIndex >= 4 ? 'completed' : ''}">
            <div class="step-circle">4</div>
            <div class="step-title">Diambil</div>
          </div>
        </div>

        <div class="flex items-center justify-between pt-sm flex-wrap gap-xs" style="border-top: 1px solid var(--color-border-light);">
          <div class="text-xs text-secondary">
            ${order.actualWeight !== null
              ? `Berat Ditimbang: <strong>${order.actualWeight} ${WashlyValidators.escapeHtml(order.unit)}</strong> | Total: <strong style="color:var(--color-primary-navy);">${window.WashlyApp.formatRupiah(order.finalCost)}</strong>`
              : `Berat &amp; Tagihan: <strong>Menunggu Penimbangan di Outlet</strong>`}
          </div>
          <a href="order-detail.php?id=${encodeURIComponent(order.id)}" class="btn btn-outline-primary btn-sm">
            Lihat Detail
          </a>
        </div>
      </div>
    </div>
  `;
}

function renderRecentOrdersTable(orders) {
  const tbody = document.getElementById('recent-orders-tbody');
  if (!tbody) return;

  if (orders.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center" style="padding: 20px;">
          <p class="text-sm text-muted">Belum ada riwayat pesanan.</p>
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = orders.map(order => `
    <tr>
      <td><strong style="color:var(--color-primary-navy);">${WashlyValidators.escapeHtml(order.id)}</strong></td>
      <td>${WashlyValidators.escapeHtml(order.serviceName)}</td>
      <td>${window.WashlyApp.formatDateIndo(order.createdAt, false)}</td>
      <td>${order.actualWeight !== null ? `${order.actualWeight} ${WashlyValidators.escapeHtml(order.unit)}` : '<span class="text-muted">Menunggu Penimbangan</span>'}</td>
      <td><strong>${window.WashlyApp.formatRupiah(order.finalCost)}</strong></td>
      <td>${window.WashlyApp.renderStatusBadge(order.status)}</td>
      <td class="text-right">
        <a href="order-detail.php?id=${encodeURIComponent(order.id)}" class="btn btn-secondary btn-sm">Detail</a>
      </td>
    </tr>
  `).join('');
}

// --------------------------------------------------------------------------
// Order Creation Form
// --------------------------------------------------------------------------
async function initOrderCreationPage() {
  const form = document.getElementById('order-create-form');
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const preselectedServiceId = (params.get('service') || '').trim();
  const returnPath = preselectedServiceId
    ? `customer/order.php?service=${encodeURIComponent(preselectedServiceId)}`
    : 'customer/order.php';

  const user = await ensureCustomerSession(returnPath);
  if (!user) return;

  const custNameInput = document.getElementById('order-customer-name');
  const custPhoneInput = document.getElementById('order-customer-phone');
  const custAddressInput = document.getElementById('order-customer-address');
  if (custNameInput) custNameInput.value = user.name || '';
  if (custPhoneInput) custPhoneInput.value = user.phone || '';
  if (custAddressInput) custAddressInput.value = user.address || '';

  await renderServicesSelection(preselectedServiceId);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const selectedServiceEl = document.querySelector('.service-card.selected');
    if (!selectedServiceEl) {
      window.WashlyApp.showToast('Silakan pilih salah satu paket layanan laundry.', 'error');
      return;
    }

    const pickupAddress = custAddressInput ? custAddressInput.value.trim() : (user.address || '');
    if (!pickupAddress || pickupAddress.length < 5) {
      window.WashlyApp.showToast('Silakan lengkapi alamat penjemputan kurir (minimal 5 karakter).', 'error');
      if (custAddressInput) custAddressInput.focus();
      return;
    }

    const serviceId = selectedServiceEl.dataset.serviceId;
    const rawNotes = document.getElementById('order-notes').value.trim();
    const combinedNotes = rawNotes
      ? `Alamat Jemput: ${pickupAddress} | Catatan: ${rawNotes}`
      : `Alamat Jemput: ${pickupAddress}`;

    const submitBtn = document.getElementById('btn-submit-order');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Memproses Pesanan...';

    try {
      const payload = {
        customerId: user.id,
        customerName: custNameInput.value.trim() || user.name,
        customerPhone: custPhoneInput.value.trim() || user.phone,
        customerAddress: pickupAddress,
        serviceId: serviceId,
        notes: combinedNotes,
        handoverMethod: 'jemput-kurir'
      };

      const result = await window.WashlyAPI.orders.create(payload);
      window.WashlyApp.showToast(`Pesanan ${result.order.id} berhasil dibuat!`, 'success');

      setTimeout(() => {
        window.location.href = `order-detail.php?id=${encodeURIComponent(result.order.id)}`;
      }, 450);
    } catch (err) {
      window.WashlyApp.showToast(err.message || 'Gagal membuat pesanan.', 'error');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Konfirmasi & Buat Pesanan';
    }
  });
}

async function renderServicesSelection(preselectedServiceId = '') {
  const container = document.getElementById('services-grid-container');
  if (!container) return;

  container.innerHTML = `<div class="text-sm text-muted">Memuat daftar paket layanan...</div>`;

  const paintServices = (services) => {
    const matchedIdx = preselectedServiceId
      ? services.findIndex(s => s.id === preselectedServiceId)
      : 0;
    const activeIdx = matchedIdx >= 0 ? matchedIdx : 0;

    container.innerHTML = services.map((svc, idx) => `
      <div class="service-card ${idx === activeIdx ? 'selected' : ''}" data-service-id="${WashlyValidators.escapeHtml(svc.id)}" data-price="${svc.price}" data-unit="${WashlyValidators.escapeHtml(svc.unit)}">
        <div class="service-name">${WashlyValidators.escapeHtml(svc.name)}</div>
        <div class="service-price">${window.WashlyApp.formatRupiah(svc.price)} / ${WashlyValidators.escapeHtml(svc.unit)}</div>
        <div class="service-desc">${WashlyValidators.escapeHtml(svc.description)}</div>
        <div class="service-duration">
          <span>Estimasi: ${WashlyValidators.escapeHtml(svc.duration)}</span>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('click', () => {
        container.querySelectorAll('.service-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        updateOrderCalculation();
      });
    });

    updateOrderCalculation();
  };

  if (!window.WashlyAPI.isDemoMode()) {
    try {
      const remoteServices = await window.WashlyAPI.services.list();
      if (Array.isArray(remoteServices) && remoteServices.length > 0) {
        paintServices(remoteServices);
        return;
      }
    } catch (_err) {
      // Fallback to local config catalog if backend services endpoint fails
    }
  }

  paintServices(window.WASHLY_CONFIG.SERVICES);
}

function updateOrderCalculation() {
  const selectedCard = document.querySelector('.service-card.selected');
  if (!selectedCard) return;

  const pricePerUnit = parseInt(selectedCard.dataset.price, 10);
  const unit = selectedCard.dataset.unit;
  const serviceName = selectedCard.querySelector('.service-name').textContent;

  const elSvcName = document.getElementById('summary-service-name');
  const elSvcRate = document.getElementById('summary-service-rate');

  if (elSvcName) elSvcName.textContent = serviceName;
  if (elSvcRate) {
    elSvcRate.textContent = `${window.WashlyApp.formatRupiah(pricePerUnit)} / ${unit}`;
    window.WashlyApp.highlightUpdate(elSvcRate);
  }
}

// --------------------------------------------------------------------------
// Order Detail & Tracking Page
// --------------------------------------------------------------------------
async function initOrderDetailPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const orderId = (urlParams.get('id') || '').trim();

  if (!orderId) {
    window.location.href = 'dashboard.php';
    return;
  }

  // In live backend mode, /orders/detail.php requires an authenticated session
  if (!window.WashlyAPI.isDemoMode()) {
    const user = await window.WashlyAPI.ensureSession();
    if (!user) {
      const target = `customer/order-detail.php?id=${encodeURIComponent(orderId)}`;
      window.location.href = `../login.php?redirect=${encodeURIComponent(target)}&notice=track`;
      return;
    }
    if (user.role === 'admin') {
      window.location.href = `../admin/order-detail.php?id=${encodeURIComponent(orderId)}`;
      return;
    }
  }

  const weightBox = document.getElementById('detail-weight-cost-box');
  if (weightBox) {
    weightBox.innerHTML = `<div class="text-sm text-muted">Memuat rincian pesanan...</div>`;
  }

  try {
    const order = await window.WashlyAPI.orders.getById(orderId);
    renderOrderDetailView(order);
  } catch (err) {
    const mainContainer = document.getElementById('order-detail-container');
    const isGuest = !window.WashlyAPI.getCurrentUser();
    const backHref = isGuest ? '../login.php' : 'dashboard.php';
    const backLabel = isGuest ? 'Kembali ke Login' : 'Kembali ke Dashboard';

    if (mainContainer) {
      mainContainer.innerHTML = `
        <div class="card">
          <div class="empty-state">
            <div class="empty-state-title">Gagal Memuat Detail Pesanan</div>
            <div class="empty-state-text">
              ${WashlyValidators.escapeHtml(err.message || `Pesanan dengan kode ${orderId} tidak ditemukan.`)}
            </div>
            <a href="${backHref}" class="btn btn-secondary btn-sm">${backLabel}</a>
          </div>
        </div>
      `;
    }
  }
}

function renderOrderDetailView(order) {
  const codeEl = document.getElementById('detail-order-code');
  const badgeEl = document.getElementById('detail-status-badge');
  const dateEl = document.getElementById('detail-order-date');

  if (codeEl) codeEl.textContent = order.id;
  if (badgeEl) badgeEl.innerHTML = window.WashlyApp.renderStatusBadge(order.status);
  if (dateEl) dateEl.textContent = window.WashlyApp.formatDateIndo(order.createdAt);

  const statusDetails = window.WASHLY_CONFIG.STATUS_DETAILS[order.status] || { stepIndex: 1 };
  const currentStep = statusDetails.stepIndex;

  const stepperEl = document.getElementById('detail-stepper');
  if (stepperEl) {
    stepperEl.innerHTML = `
      <div class="step-item ${currentStep >= 1 ? (currentStep > 1 ? 'completed' : 'active') : ''}">
        <div class="step-circle">1</div>
        <div class="step-title">Menunggu Penyerahan</div>
        <div class="step-time">${findTimelineTime(order.timeline, 'Menunggu Penyerahan')}</div>
      </div>
      <div class="step-item ${currentStep >= 2 ? (currentStep > 2 ? 'completed' : 'active') : ''}">
        <div class="step-circle">2</div>
        <div class="step-title">Diproses</div>
        <div class="step-time">${findTimelineTime(order.timeline, 'Diproses')}</div>
      </div>
      <div class="step-item ${currentStep >= 3 ? (currentStep > 3 ? 'completed' : 'active') : ''}">
        <div class="step-circle">3</div>
        <div class="step-title">Siap Diambil</div>
        <div class="step-time">${findTimelineTime(order.timeline, 'Siap Diambil')}</div>
      </div>
      <div class="step-item ${currentStep >= 4 ? 'completed' : ''}">
        <div class="step-circle">4</div>
        <div class="step-title">Diambil</div>
        <div class="step-time">${findTimelineTime(order.timeline, 'Diambil')}</div>
      </div>
    `;
  }

  const scentDisplay = order.scentPrice > 0
    ? `${WashlyValidators.escapeHtml(order.scent)} (+${window.WashlyApp.formatRupiah(order.scentPrice)})`
    : `${WashlyValidators.escapeHtml(order.scent || 'Parfum Standar Laundry')} (Gratis)`;

  const weightBox = document.getElementById('detail-weight-cost-box');
  if (weightBox) {
    if (order.actualWeight === null) {
      weightBox.innerHTML = `
        <div class="order-notice mb-md" style="margin-top: 0;">
          <strong>Pakaian Menunggu Penimbangan Outlet</strong><br>
          Petugas laundry akan menimbang cucian Anda setelah pakaian diterima di outlet. Berat aktual dan total tagihan otomatis tampil di sini.
        </div>
        <div class="summary-row">
          <span>Berat Pakaian:</span>
          <strong class="text-muted">Belum Ditimbang</strong>
        </div>
        <div class="summary-row">
          <span>Tarif Layanan:</span>
          <strong>${window.WashlyApp.formatRupiah(order.pricePerUnit)} / ${WashlyValidators.escapeHtml(order.unit)}</strong>
        </div>
        <div class="summary-row">
          <span>Parfum:</span>
          <strong>${scentDisplay}</strong>
        </div>
        <div class="summary-total">
          <span class="summary-total-label">Total Tagihan:</span>
          <span class="summary-total-value">Menunggu Penimbangan</span>
        </div>
      `;
    } else {
      const subtotalWeight = Math.round(order.actualWeight * order.pricePerUnit);
      weightBox.innerHTML = `
        <div class="summary-row">
          <span>Berat Ditimbang:</span>
          <strong style="color:var(--color-electric-blue);">${order.actualWeight} ${WashlyValidators.escapeHtml(order.unit)}</strong>
        </div>
        <div class="summary-row">
          <span>Subtotal (${order.actualWeight} ${WashlyValidators.escapeHtml(order.unit)} x ${window.WashlyApp.formatRupiah(order.pricePerUnit)}):</span>
          <strong>${window.WashlyApp.formatRupiah(subtotalWeight)}</strong>
        </div>
        <div class="summary-row">
          <span>Parfum:</span>
          <strong>${scentDisplay}</strong>
        </div>
        <div class="summary-total">
          <span class="summary-total-label">Total Tagihan Final:</span>
          <span class="summary-total-value">${window.WashlyApp.formatRupiah(order.finalCost)}</span>
        </div>
      `;
    }
  }

  document.getElementById('detail-service-name').textContent = order.serviceName;
  document.getElementById('detail-customer-name').textContent = order.customerName;
  document.getElementById('detail-customer-phone').textContent = order.customerPhone || '-';
  document.getElementById('detail-handover-method').textContent = formatHandoverLabel(order.handoverMethod);
  document.getElementById('detail-order-notes').textContent = order.notes || 'Tidak ada catatan khusus.';

  const timelineListEl = document.getElementById('detail-timeline-list');
  if (timelineListEl && order.timeline) {
    if (order.timeline.length === 0) {
      timelineListEl.innerHTML = `<p class="text-xs text-muted">Belum ada catatan aktivitas.</p>`;
    } else {
      timelineListEl.innerHTML = [...order.timeline].reverse().map((item, idx) => `
        <div class="timeline-item ${idx === 0 ? 'active' : 'completed'}">
          <div class="timeline-node"></div>
          <div>
            <div class="flex items-center justify-between mb-2xs flex-wrap gap-xs">
              <strong style="color:var(--color-primary-navy);">${WashlyValidators.escapeHtml(item.status)}</strong>
              <span class="text-xs text-muted">${window.WashlyApp.formatDateIndo(item.timestamp)}</span>
            </div>
            <p class="text-xs text-secondary">${WashlyValidators.escapeHtml(item.note)}</p>
          </div>
        </div>
      `).join('');
    }
  }

  const btnCopy = document.getElementById('btn-copy-code');
  if (btnCopy) {
    btnCopy.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(order.id).then(() => {
          window.WashlyApp.showToast(`Kode ${order.id} disalin ke clipboard.`, 'success');
        });
      }
    });
  }

  const btnPrint = document.getElementById('btn-print-order');
  if (btnPrint) {
    btnPrint.addEventListener('click', () => {
      window.print();
    });
  }
}

function findTimelineTime(timeline, statusName) {
  if (!timeline) return '-';
  const item = timeline.find(t => t.status === statusName);
  return item ? window.WashlyApp.formatDateIndo(item.timestamp, true) : 'Belum tercapai';
}

// --------------------------------------------------------------------------
// Customer History Page
// --------------------------------------------------------------------------
async function initCustomerHistoryPage() {
  const user = await ensureCustomerSession('customer/history.php');
  if (!user) return;

  const tbody = document.getElementById('history-orders-tbody');
  if (tbody) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted" style="padding: 20px;">Memuat daftar transaksi...</td></tr>`;
  }

  let orders = [];
  try {
    orders = await window.WashlyAPI.orders.listCustomerOrders(user.id);
  } catch (err) {
    window.WashlyApp.showToast(err.message || 'Gagal memuat riwayat pesanan.', 'error');
    if (tbody) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="text-center text-sm" style="padding: 20px; color: var(--color-error);">
            Gagal memuat riwayat transaksi: ${WashlyValidators.escapeHtml(err.message || 'Terjadi kesalahan.')}
          </td>
        </tr>
      `;
    }
    return;
  }

  let activeStatusFilter = 'Semua';
  let searchQuery = '';

  const render = () => {
    let filtered = [...orders];

    if (activeStatusFilter !== 'Semua') {
      filtered = filtered.filter(o => o.status === activeStatusFilter);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(o =>
        o.id.toLowerCase().includes(q) ||
        o.serviceName.toLowerCase().includes(q)
      );
    }

    const countEl = document.getElementById('history-total-count');
    if (countEl) countEl.textContent = `${filtered.length} Pesanan`;

    if (!tbody) return;

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="text-center" style="padding: 24px;">
            <div class="empty-state">
              <div class="empty-state-title">Tidak ada pesanan ditemukan</div>
              <div class="empty-state-text">Ubah filter status atau kata kunci pencarian.</div>
            </div>
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered.map(order => `
      <tr>
        <td><strong style="color:var(--color-primary-navy);">${WashlyValidators.escapeHtml(order.id)}</strong></td>
        <td>${window.WashlyApp.formatDateIndo(order.createdAt, false)}</td>
        <td>${WashlyValidators.escapeHtml(order.serviceName)}</td>
        <td>${order.actualWeight !== null ? `${order.actualWeight} ${WashlyValidators.escapeHtml(order.unit)}` : '<span class="text-muted">Menunggu Penimbangan</span>'}</td>
        <td><strong>${window.WashlyApp.formatRupiah(order.finalCost)}</strong></td>
        <td>${window.WashlyApp.renderStatusBadge(order.status)}</td>
        <td class="text-right">
          <a href="order-detail.php?id=${encodeURIComponent(order.id)}" class="btn btn-secondary btn-sm">Lihat Detail</a>
        </td>
      </tr>
    `).join('');
  };

  const filterBtns = document.querySelectorAll('.history-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeStatusFilter = btn.dataset.status;
      render();
    });
  });

  const searchInput = document.getElementById('history-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      render();
    });
  }

  render();
}

// --------------------------------------------------------------------------
// Customer Profile Page
// --------------------------------------------------------------------------
async function initCustomerProfilePage() {
  const user = await ensureCustomerSession('customer/profile.php');
  if (!user) return;

  const nameInput = document.getElementById('profile-name');
  const emailInput = document.getElementById('profile-email');
  const phoneInput = document.getElementById('profile-phone');
  const addressInput = document.getElementById('profile-address');
  const form = document.getElementById('customer-profile-form');

  const cardTitleEl = document.querySelector('main .card-header .card-title');
  const cardAvatarEl = document.querySelector('main .card-header .user-avatar');
  if (cardTitleEl && user.name) cardTitleEl.textContent = user.name;
  if (cardAvatarEl) {
    cardAvatarEl.textContent = user.avatarText || (user.name ? user.name.substring(0, 2).toUpperCase() : 'U');
  }

  if (nameInput) nameInput.value = user.name || '';
  if (emailInput) emailInput.value = user.email || '';
  if (phoneInput) phoneInput.value = user.phone || '';
  if (addressInput) addressInput.value = user.address || '';

  if (!form) return;

  // In live backend mode, /auth/me.php provides read-only account info while /users/update-profile.php is not implemented on backend
  if (!window.WashlyAPI.isDemoMode()) {
    if (nameInput) nameInput.readOnly = true;
    if (phoneInput) phoneInput.readOnly = true;
    if (addressInput) addressInput.readOnly = true;

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.style.display = 'none';
    }

    const infoNotice = document.createElement('div');
    infoNotice.className = 'order-notice';
    infoNotice.style.backgroundColor = 'var(--color-surface-hover)';
    infoNotice.style.borderColor = 'var(--color-border)';
    infoNotice.style.color = 'var(--color-text-secondary)';
    infoNotice.innerHTML = 'Informasi akun dimuat langsung dari sesi pelanggan aktif. Anda tetap dapat menyesuaikan alamat penjemputan pada setiap pembuatan pesanan baru.';
    form.appendChild(infoNotice);
    return;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!WashlyValidators.minLength(nameInput.value, 3)) {
      window.WashlyApp.showToast('Nama minimal 3 karakter.', 'error');
      return;
    }

    if (!WashlyValidators.isIndonesianPhone(phoneInput.value)) {
      window.WashlyApp.showToast('Nomor HP tidak valid.', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Menyimpan...';
    }

    try {
      await window.WashlyAPI.users.updateProfile({
        id: user.id,
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        address: addressInput.value.trim()
      });
      window.WashlyApp.showToast('Profil berhasil diperbarui.', 'success');
      setTimeout(() => window.location.reload(), 350);
    } catch (err) {
      window.WashlyApp.showToast(err.message || 'Gagal memperbarui profil.', 'error');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });
}
