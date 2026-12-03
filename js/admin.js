/**
 * Washly - Admin Dashboard & Order Management Controller
 * Handles order inspection, weighing input, live cost calculation, status progression & deletion
 */

document.addEventListener('DOMContentLoaded', () => {
  const page = detectAdminPage();

  switch (page) {
    case 'dashboard':
      initAdminDashboard();
      break;
    case 'orders':
      initAdminOrdersList();
      break;
    case 'order-detail':
      initAdminOrderDetail();
      break;
  }
});

function detectAdminPage() {
  const path = window.location.pathname;
  if (/order-detail\.(php|html)$/i.test(path)) return 'order-detail';
  if (/orders\.(php|html)$/i.test(path)) return 'orders';
  if (/dashboard\.(php|html)$/i.test(path)) return 'dashboard';
  return '';
}

async function ensureAdminSession(redirectRelativePath = '') {
  const user = window.WashlyAPI.ensureSession
    ? await window.WashlyAPI.ensureSession()
    : window.WashlyAPI.getCurrentUser();

  if (user && user.role === 'admin') {
    return user;
  }
  if (user && user.role !== 'admin') {
    window.location.href = '../customer/dashboard.php';
    return null;
  }

  const query = redirectRelativePath
    ? `?redirect=${encodeURIComponent(redirectRelativePath)}`
    : '';
  window.location.href = `../login.php${query}`;
  return null;
}

function formatAdminHandoverLabel(method) {
  if (method === 'antar-sendiri') return 'Antar Sendiri ke Outlet';
  return 'Penjemputan Kurir';
}

function attachDeleteOrderHandlers(rootEl, onDeletedCallback) {
  if (!rootEl) return;
  rootEl.querySelectorAll('.btn-delete-order').forEach(btn => {
    btn.addEventListener('click', async () => {
      const orderId = decodeURIComponent(btn.dataset.orderId || '');
      if (!orderId) return;
      if (!window.confirm(`Hapus pesanan ${orderId}? Tindakan ini tidak dapat dibatalkan.`)) {
        return;
      }

      const originalLabel = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Menghapus...';

      try {
        await window.WashlyAPI.orders.delete(orderId);
        window.WashlyApp.showToast(`Pesanan ${orderId} berhasil dihapus.`, 'success');
        if (typeof onDeletedCallback === 'function') {
          await onDeletedCallback(orderId);
        }
      } catch (err) {
        window.WashlyApp.showToast(err.message || 'Gagal menghapus pesanan.', 'error');
        btn.disabled = false;
        btn.textContent = originalLabel;
      }
    });
  });
}

// --------------------------------------------------------------------------
// Admin Dashboard
// --------------------------------------------------------------------------
async function initAdminDashboard() {
  if (!(await ensureAdminSession('admin/dashboard.php'))) return;

  const queueContainer = document.getElementById('weighing-queue-container');
  const recentTbody = document.getElementById('admin-recent-orders-tbody');

  if (queueContainer) {
    queueContainer.innerHTML = `<div class="text-sm text-muted">Memuat antrean penimbangan...</div>`;
  }
  if (recentTbody) {
    recentTbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted" style="padding: 16px;">Memuat daftar pesanan...</td></tr>`;
  }

  const loadDashboardData = async () => {
    try {
      const [metrics, allOrders] = await Promise.all([
        window.WashlyAPI.orders.getMetrics(),
        window.WashlyAPI.orders.listAdminOrders()
      ]);

      const mTotal = document.getElementById('metric-total-orders');
      const mMenunggu = document.getElementById('metric-menunggu-count');
      const mDiproses = document.getElementById('metric-diproses-count');
      const mSiap = document.getElementById('metric-siap-count');
      const mRevenue = document.getElementById('metric-revenue-today');

      if (mTotal) mTotal.textContent = metrics.total;
      if (mMenunggu) mMenunggu.textContent = metrics.menunggu;
      if (mDiproses) mDiproses.textContent = metrics.diproses;
      if (mSiap) mSiap.textContent = metrics.siap;
      if (mRevenue) mRevenue.textContent = window.WashlyApp.formatRupiah(metrics.revenueToday);

      const weighingQueue = allOrders.filter(o => o.status === 'Menunggu Penyerahan');
      renderWeighingQueue(weighingQueue, loadDashboardData);
      renderAdminRecentOrders(allOrders.slice(0, 6), loadDashboardData);
    } catch (err) {
      console.error('Error loading admin dashboard:', err);
      window.WashlyApp.showToast(err.message || 'Gagal memuat data dashboard admin.', 'error');
      if (queueContainer) {
        queueContainer.innerHTML = `<div class="text-sm" style="color: var(--color-error);">Gagal memuat data antrean: ${WashlyValidators.escapeHtml(err.message || 'Terjadi kesalahan.')}</div>`;
      }
      if (recentTbody) {
        recentTbody.innerHTML = `<tr><td colspan="7" class="text-center text-sm" style="padding: 16px; color: var(--color-error);">Gagal memuat daftar pesanan.</td></tr>`;
      }
    }
  };

  await loadDashboardData();
}

function renderWeighingQueue(orders, onRefresh) {
  const container = document.getElementById('weighing-queue-container');
  if (!container) return;

  if (orders.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="padding: 16px;">
        <p class="text-sm text-secondary" style="margin: 0;">Tidak ada cucian yang menunggu penimbangan saat ini.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="grid gap-sm">
      ${orders.map(order => `
        <div class="card">
          <div class="card-body" style="padding: 12px 16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div>
              <div class="flex items-center gap-xs">
                <strong>${WashlyValidators.escapeHtml(order.id)}</strong>
                <span class="badge badge-status-menunggu">Perlu Ditimbang</span>
              </div>
              <div class="text-xs text-secondary mt-2xs">
                Pelanggan: <strong>${WashlyValidators.escapeHtml(order.customerName)}</strong> &bull; Layanan: ${WashlyValidators.escapeHtml(order.serviceName)}
              </div>
            </div>
            <div class="flex items-center gap-xs">
              <a href="order-detail.php?id=${encodeURIComponent(order.id)}" class="btn btn-primary btn-sm">
                Timbang &amp; Proses
              </a>
              <button type="button" class="btn btn-danger btn-sm btn-delete-order" data-order-id="${encodeURIComponent(order.id)}">
                Hapus
              </button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  attachDeleteOrderHandlers(container, onRefresh);
}

function renderAdminRecentOrders(orders, onRefresh) {
  const tbody = document.getElementById('admin-recent-orders-tbody');
  if (!tbody) return;

  if (orders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted" style="padding: 20px;">Belum ada pesanan masuk.</td></tr>`;
    return;
  }

  tbody.innerHTML = orders.map(order => `
    <tr>
      <td><strong>${WashlyValidators.escapeHtml(order.id)}</strong></td>
      <td>${WashlyValidators.escapeHtml(order.customerName)}</td>
      <td>${WashlyValidators.escapeHtml(order.serviceName)}</td>
      <td>${order.actualWeight !== null ? `${order.actualWeight} ${WashlyValidators.escapeHtml(order.unit)}` : '<span class="text-muted">Belum</span>'}</td>
      <td><strong>${window.WashlyApp.formatRupiah(order.finalCost)}</strong></td>
      <td>${window.WashlyApp.renderStatusBadge(order.status)}</td>
      <td class="text-right">
        <div class="flex items-center justify-end gap-xs">
          <a href="order-detail.php?id=${encodeURIComponent(order.id)}" class="btn btn-secondary btn-sm">Kelola</a>
          ${order.status === 'Menunggu Penyerahan' ? `
            <button type="button" class="btn btn-danger btn-sm btn-delete-order" data-order-id="${encodeURIComponent(order.id)}">Hapus</button>
          ` : ''}
        </div>
      </td>
    </tr>
  `).join('');

  attachDeleteOrderHandlers(tbody, onRefresh);
}

// --------------------------------------------------------------------------
// Admin Orders List Page
// --------------------------------------------------------------------------
async function initAdminOrdersList() {
  if (!(await ensureAdminSession('admin/orders.php'))) return;

  let currentSearch = '';
  let currentStatus = 'Semua';
  let currentService = 'Semua';

  const searchInput = document.getElementById('admin-order-search');
  const serviceSelect = document.getElementById('admin-service-filter');
  const filterTabs = document.querySelectorAll('.admin-filter-tab');
  const tbody = document.getElementById('admin-orders-tbody');

  // Sync service dropdown options from API/config catalog
  if (serviceSelect) {
    try {
      const services = await window.WashlyAPI.services.list();
      if (Array.isArray(services) && services.length > 0) {
        serviceSelect.innerHTML = `<option value="Semua">Semua Layanan</option>` +
          services.map(svc => `<option value="${WashlyValidators.escapeHtml(svc.id)}">${WashlyValidators.escapeHtml(svc.name)}</option>`).join('');
      }
    } catch (_err) {
      // Keep default server-rendered options on error
    }
  }

  const fetchAndRender = async () => {
    if (tbody) {
      tbody.innerHTML = `<tr><td colspan="8" class="text-center text-muted" style="padding: 20px;">Memuat data pesanan...</td></tr>`;
    }
    try {
      const orders = await window.WashlyAPI.orders.listAdminOrders({
        search: currentSearch,
        status: currentStatus,
        serviceId: currentService
      });

      renderAdminOrdersTable(orders, fetchAndRender);
    } catch (err) {
      window.WashlyApp.showToast(err.message || 'Gagal memuat pesanan.', 'error');
      if (tbody) {
        tbody.innerHTML = `<tr><td colspan="8" class="text-center text-sm" style="padding: 20px; color: var(--color-error);">Gagal memuat data pesanan: ${WashlyValidators.escapeHtml(err.message || 'Terjadi kesalahan.')}</td></tr>`;
      }
    }
  };

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value.trim();
      fetchAndRender();
    });
  }

  if (serviceSelect) {
    serviceSelect.addEventListener('change', (e) => {
      currentService = e.target.value;
      fetchAndRender();
    });
  }

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentStatus = tab.dataset.status;
      fetchAndRender();
    });
  });

  await fetchAndRender();
}

function renderAdminOrdersTable(orders, onRefresh) {
  const tbody = document.getElementById('admin-orders-tbody');
  const countEl = document.getElementById('admin-order-count');
  if (countEl) countEl.textContent = `${orders.length} Pesanan`;

  if (!tbody) return;

  if (orders.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" class="text-center" style="padding: 24px;">
          <div class="empty-state">
            <div class="empty-state-title">Pesanan Tidak Ditemukan</div>
            <div class="empty-state-text">Tidak ada data pesanan yang cocok dengan filter saat ini.</div>
          </div>
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = orders.map(order => `
    <tr>
      <td><strong>${WashlyValidators.escapeHtml(order.id)}</strong></td>
      <td>
        <div class="font-semibold">${WashlyValidators.escapeHtml(order.customerName)}</div>
        <div class="text-xs text-muted">${WashlyValidators.escapeHtml(order.customerPhone || '-')}</div>
      </td>
      <td>${WashlyValidators.escapeHtml(order.serviceName)}</td>
      <td>${window.WashlyApp.formatDateIndo(order.createdAt, false)}</td>
      <td>
        ${order.actualWeight !== null
          ? `<strong style="color:var(--color-primary-navy);">${order.actualWeight} ${WashlyValidators.escapeHtml(order.unit)}</strong>`
          : `<span class="badge badge-status-menunggu">Belum Ditimbang</span>`}
      </td>
      <td><strong>${window.WashlyApp.formatRupiah(order.finalCost)}</strong></td>
      <td>${window.WashlyApp.renderStatusBadge(order.status)}</td>
      <td class="text-right">
        <div class="flex items-center justify-end gap-xs">
          <a href="order-detail.php?id=${encodeURIComponent(order.id)}" class="btn btn-navy btn-sm">
            ${order.actualWeight === null ? 'Timbang & Proses' : (order.status === 'Diambil' ? 'Detail' : 'Perbarui Status')}
          </a>
          ${order.status === 'Menunggu Penyerahan' ? `
            <button type="button" class="btn btn-danger btn-sm btn-delete-order" data-order-id="${encodeURIComponent(order.id)}">
              Hapus
            </button>
          ` : ''}
        </div>
      </td>
    </tr>
  `).join('');

  attachDeleteOrderHandlers(tbody, onRefresh);
}

// --------------------------------------------------------------------------
// Admin Order Detail & Processing Page
// --------------------------------------------------------------------------
async function initAdminOrderDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const orderId = (urlParams.get('id') || '').trim();

  if (!orderId) {
    window.location.href = 'orders.php';
    return;
  }

  if (!(await ensureAdminSession(`admin/order-detail.php?id=${encodeURIComponent(orderId)}`))) {
    return;
  }

  try {
    const order = await window.WashlyAPI.orders.getById(orderId);
    renderAdminOrderDetailView(order);
  } catch (err) {
    window.WashlyApp.showToast(err.message || 'Pesanan tidak ditemukan.', 'error');
    setTimeout(() => {
      window.location.href = 'orders.php';
    }, 1200);
  }
}

function renderAdminOrderDetailView(order) {
  document.getElementById('admin-detail-order-id').textContent = order.id;
  document.getElementById('admin-detail-status-badge').innerHTML = window.WashlyApp.renderStatusBadge(order.status);
  document.getElementById('admin-detail-customer-name').textContent = order.customerName;
  document.getElementById('admin-detail-customer-phone').textContent = order.customerPhone || '-';
  document.getElementById('admin-detail-service').textContent = `${order.serviceName} (${window.WashlyApp.formatRupiah(order.pricePerUnit)} / ${order.unit})`;

  const scentEl = document.getElementById('admin-detail-scent');
  if (scentEl) {
    scentEl.textContent = order.scentPrice > 0
      ? `${order.scent} (+${window.WashlyApp.formatRupiah(order.scentPrice)})`
      : `${order.scent || 'Parfum Standar Laundry'} (Gratis)`;
  }

  const handoverEl = document.getElementById('admin-detail-handover');
  if (handoverEl) handoverEl.textContent = formatAdminHandoverLabel(order.handoverMethod);

  document.getElementById('admin-detail-notes').textContent = order.notes || 'Tidak ada catatan pelanggan.';
  document.getElementById('admin-detail-created').textContent = window.WashlyApp.formatDateIndo(order.createdAt);

  const unitLabels = document.querySelectorAll('.service-unit-label');
  unitLabels.forEach(el => el.textContent = order.unit);

  const weightInput = document.getElementById('admin-input-actual-weight');
  const isInitialWeighing = order.status === window.WASHLY_CONFIG.STATUS.MENUNGGU;
  const isCompleted = order.status === window.WASHLY_CONFIG.STATUS.DIAMBIL;

  if (weightInput) {
    weightInput.value = order.actualWeight !== null ? order.actualWeight : '';
    if (!isInitialWeighing) {
      weightInput.readOnly = true;
      const box = weightInput.closest('.weight-input-box');
      if (box && !box.querySelector('.weight-locked-hint')) {
        const hint = document.createElement('div');
        hint.className = 'text-xs text-muted mt-2xs weight-locked-hint';
        hint.textContent = 'Berat aktual telah dikunci setelah pesanan mulai diproses.';
        box.appendChild(hint);
      }
    }
  }

  const scentFee = Number(order.scentPrice || 0);

  const updateAdminCostDisplay = () => {
    const enteredWeight = weightInput ? (parseFloat(weightInput.value) || 0) : 0;
    const subtotal = Math.round(enteredWeight * order.pricePerUnit);
    const total = enteredWeight > 0 ? subtotal + scentFee : 0;

    const elSubtotal = document.getElementById('admin-calc-subtotal');
    const elTotal = document.getElementById('admin-calc-total');

    if (elSubtotal) {
      elSubtotal.textContent = scentFee > 0 && enteredWeight > 0
        ? `${window.WashlyApp.formatRupiah(subtotal)} + Parfum ${window.WashlyApp.formatRupiah(scentFee)}`
        : window.WashlyApp.formatRupiah(subtotal);
    }
    if (elTotal) {
      elTotal.textContent = enteredWeight > 0 ? window.WashlyApp.formatRupiah(total) : 'Menunggu Berat';
    }
  };

  if (weightInput) {
    weightInput.addEventListener('input', updateAdminCostDisplay);
  }
  updateAdminCostDisplay();

  renderStatusTransitions(order);
  renderAdminTimeline(order.timeline);

  const form = document.getElementById('admin-processing-form');
  const notesInput = document.getElementById('admin-processing-notes');
  const submitBtn = document.getElementById('btn-save-admin-processing');

  if (isCompleted) {
    if (notesInput) {
      const notesGroup = notesInput.closest('.form-group');
      if (notesGroup) notesGroup.style.display = 'none';
    }
    if (submitBtn) {
      submitBtn.style.display = 'none';
    }
    return;
  }

  // Add Delete Order button on detail page when order is still in 'Menunggu Penyerahan'
  if (isInitialWeighing && form && !form.querySelector('.btn-delete-order')) {
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn btn-danger mt-xs btn-delete-order';
    deleteBtn.style.width = '100%';
    deleteBtn.dataset.orderId = encodeURIComponent(order.id);
    deleteBtn.textContent = 'Hapus Pesanan Ini';
    form.appendChild(deleteBtn);

    attachDeleteOrderHandlers(form, async () => {
      setTimeout(() => {
        window.location.href = 'orders.php';
      }, 400);
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const newWeight = weightInput ? weightInput.value.trim() : null;
      const selectedRadio = document.querySelector('input[name="admin-next-status"]:checked');
      const newStatus = selectedRadio ? selectedRadio.value : order.status;
      const adminNotes = notesInput ? notesInput.value.trim() : '';

      if (!newWeight || parseFloat(newWeight) <= 0) {
        window.WashlyApp.showToast('Masukkan berat aktual pakaian terlebih dahulu.', 'error');
        if (weightInput) weightInput.focus();
        return;
      }

      if (newStatus === order.status && !adminNotes) {
        window.WashlyApp.showToast('Pilih status berikutnya atau isi catatan petugas terlebih dahulu.', 'warning');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Menyimpan...';
      }

      try {
        const updatePayload = {
          actualWeight: parseFloat(newWeight),
          newStatus: newStatus,
          adminNotes: adminNotes
        };

        const result = await window.WashlyAPI.orders.updateWeightAndStatus(order.id, updatePayload);
        window.WashlyApp.showToast(`Pesanan ${order.id} diperbarui (${result.order.status}).`, 'success');

        setTimeout(() => {
          window.location.reload();
        }, 450);
      } catch (err) {
        window.WashlyApp.showToast(err.message || 'Gagal memperbarui pesanan.', 'error');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Simpan Perubahan';
        }
      }
    });
  }
}

function renderStatusTransitions(order) {
  const container = document.getElementById('status-transition-options-container');
  if (!container) return;

  const currentStatus = order.status;
  const allowedNext = window.WASHLY_CONFIG.ALLOWED_TRANSITIONS[currentStatus] || [];

  const allStatuses = [
    window.WASHLY_CONFIG.STATUS.MENUNGGU,
    window.WASHLY_CONFIG.STATUS.DIPROSES,
    window.WASHLY_CONFIG.STATUS.SIAP_DIAMBIL,
    window.WASHLY_CONFIG.STATUS.DIAMBIL
  ];

  if (currentStatus === window.WASHLY_CONFIG.STATUS.DIAMBIL) {
    container.innerHTML = `
      <div class="order-notice" style="margin-top: 0;">
        <strong>Pesanan Telah Selesai (Diambil)</strong><br>
        Seluruh tahapan pengerjaan telah selesai dan pakaian sudah diambil pelanggan.
      </div>
    `;
    return;
  }

  container.innerHTML = allStatuses.map(st => {
    const isCurrent = st === currentStatus;
    const isAllowed = allowedNext.includes(st);
    // On 'Menunggu Penyerahan', submitting weight must advance status to 'Diproses' per backend SOP
    const canKeepCurrent = isCurrent && currentStatus !== window.WASHLY_CONFIG.STATUS.MENUNGGU;
    const isDisabled = !isAllowed && !canKeepCurrent;
    const isChecked = isAllowed;

    let helperText = '';
    if (isCurrent) helperText = canKeepCurrent ? '(Status saat ini - tambah catatan saja)' : '(Status saat ini)';
    else if (isAllowed) helperText = '(Tahap selanjutnya)';
    else helperText = '(Belum dapat dipilih)';

    return `
      <label class="status-radio-option ${isDisabled ? 'disabled' : ''} ${isChecked ? 'selected' : ''}">
        <input type="radio" name="admin-next-status" value="${WashlyValidators.escapeHtml(st)}" ${isChecked ? 'checked' : ''} ${isDisabled ? 'disabled' : ''}>
        <div>
          <strong style="color:var(--color-primary-navy);">${WashlyValidators.escapeHtml(st)}</strong>
          <span class="text-xs text-muted" style="margin-left:6px;">${helperText}</span>
        </div>
      </label>
    `;
  }).join('');

  container.querySelectorAll('.status-radio-option:not(.disabled)').forEach(opt => {
    opt.addEventListener('click', () => {
      container.querySelectorAll('.status-radio-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });
}

function renderAdminTimeline(timeline) {
  const container = document.getElementById('admin-timeline-history');
  if (!container) return;

  if (!timeline || timeline.length === 0) {
    container.innerHTML = `<p class="text-xs text-muted">Belum ada riwayat perubahan status.</p>`;
    return;
  }

  container.innerHTML = [...timeline].reverse().map((item, idx) => `
    <div class="timeline-item ${idx === 0 ? 'active' : 'completed'}">
      <div class="timeline-node"></div>
      <div>
        <div class="flex items-center justify-between mb-2xs flex-wrap gap-xs">
          <strong>${WashlyValidators.escapeHtml(item.status)}</strong>
          <span class="text-xs text-muted">${window.WashlyApp.formatDateIndo(item.timestamp)}</span>
        </div>
        <p class="text-xs text-secondary">${WashlyValidators.escapeHtml(item.note)}</p>
      </div>
    </div>
  `).join('');
}
