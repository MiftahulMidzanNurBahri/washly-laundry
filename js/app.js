/**
 * Washly - Core UI Helpers (Formatters, Status Badge, Modal & Toast)
 */

const WashlyApp = (() => {
  function formatRupiah(amount) {
    if (amount === null || amount === undefined || isNaN(amount)) return 'Menunggu Penimbangan';
    return 'Rp ' + Number(amount).toLocaleString('id-ID');
  }

  function formatDateIndo(dateStr, includeTime = true) {
    if (!dateStr) return '-';
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr;

      const months = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];

      const day = date.getDate();
      const month = months[date.getMonth()];
      const year = date.getFullYear();

      if (!includeTime) {
        return `${day} ${month} ${year}`;
      }

      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');
      return `${day} ${month} ${year}, ${hours}:${minutes} WIB`;
    } catch (_e) {
      return dateStr;
    }
  }

  function renderStatusBadge(status) {
    const details = window.WASHLY_CONFIG.STATUS_DETAILS[status] || {
      badgeClass: 'badge-status-menunggu',
      label: status
    };
    return `<span class="badge ${details.badgeClass}">${details.label}</span>`;
  }

  function showToast(message, type = 'info') {
    let container = document.getElementById('washly-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'washly-toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'alert');

    toast.innerHTML = `
      <span>${WashlyValidators.escapeHtml(message)}</span>
      <button type="button" class="toast-close-btn" style="background:transparent; border:none; color:var(--color-text-muted); padding:0 4px; cursor:pointer; font-size:16px;" aria-label="Tutup">&times;</button>
    `;

    const closeToast = () => {
      if (toast.parentElement) toast.remove();
    };

    toast.querySelector('.toast-close-btn')?.addEventListener('click', closeToast);
    container.appendChild(toast);

    setTimeout(closeToast, 3500);
  }

  function highlightUpdate(_element) {
    // Kept as no-op for simple static UI
  }

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('is-open');
    }
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('is-open');
    }
  }

  return {
    formatRupiah,
    formatDateIndo,
    renderStatusBadge,
    showToast,
    highlightUpdate,
    openModal,
    closeModal
  };
})();

if (typeof window !== 'undefined') {
  window.WashlyApp = WashlyApp;
}
