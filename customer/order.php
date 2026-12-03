<?php
$pageTitle = 'Buat Pesanan Baru - Washly Laundry';
$pageDescription = 'Form pemesanan layanan laundry Washly.';
$basePrefix = '../';
$extraCss = 'customer.css';
$pageScript = 'customer.js';
$activeNav = 'order';

require_once __DIR__ . '/../includes/head.php';
require_once __DIR__ . '/../includes/customer-header.php';
?>

  <main class="container-narrow" style="padding-top: 20px; padding-bottom: 36px;">

    <div class="mb-md">
      <a href="dashboard.php" class="text-xs text-link">&larr; Kembali ke Dashboard</a>
      <h2 class="mt-2xs">Form Pemesanan Laundry</h2>
      <p class="text-sm">Pilih paket layanan dan isi alamat penjemputan pakaian oleh kurir.</p>
    </div>

    <form id="order-create-form" novalidate>
      <input type="hidden" name="handover-method" id="order-handover-method" value="jemput-kurir">

      <div class="order-layout">

        <!-- Bagian 1: Pilih Layanan -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">1. Pilih Paket Layanan</h3>
          </div>
          <div class="card-body">
            <div class="service-selection-grid" id="services-grid-container">
              <!-- Diisi oleh js/customer.js -->
            </div>
          </div>
        </div>

        <!-- Bagian 2: Data Penjemputan -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">2. Data Pelanggan &amp; Alamat Jemput</h3>
          </div>
          <div class="card-body">
            <div class="form-group">
              <label for="order-customer-name" class="form-label">Nama Pemesan</label>
              <input type="text" id="order-customer-name" class="form-control" readonly>
            </div>

            <div class="form-group">
              <label for="order-customer-phone" class="form-label">Nomor HP / WhatsApp</label>
              <input type="text" id="order-customer-phone" class="form-control" readonly>
            </div>

            <div class="form-group">
              <label for="order-customer-address" class="form-label">
                Alamat Penjemputan Kurir <span class="required">*</span>
              </label>
              <textarea
                id="order-customer-address"
                class="form-textarea"
                rows="2"
                required
                placeholder="Masukkan alamat lengkap penjemputan pakaian"
              ></textarea>
            </div>

            <div class="form-group" style="margin-bottom: 0;">
              <label for="order-notes" class="form-label">Catatan Tambahan (Opsional)</label>
              <textarea
                id="order-notes"
                class="form-textarea"
                rows="2"
                placeholder="Contoh: Rumah pagar hitam, pakaian putih dipisah, dll."
              ></textarea>
            </div>
          </div>
        </div>

        <!-- Bagian 3: Ringkasan & Konfirmasi -->
        <div class="card order-summary-card">
          <div class="card-header">
            <h3 class="card-title">3. Ringkasan Pesanan</h3>
          </div>
          <div class="card-body">
            <div class="summary-row">
              <span>Layanan Dipilih:</span>
              <strong id="summary-service-name">-</strong>
            </div>
            <div class="summary-row">
              <span>Tarif Layanan:</span>
              <strong id="summary-service-rate">-</strong>
            </div>
            <div class="summary-row">
              <span>Metode Penyerahan:</span>
              <strong>Penjemputan Kurir</strong>
            </div>
            <div class="summary-row">
              <span>Parfum:</span>
              <strong>Parfum Standar Laundry (Gratis)</strong>
            </div>
            <div class="summary-row">
              <span>Berat Cucian:</span>
              <span class="text-muted">Ditimbang di Outlet</span>
            </div>

            <div class="summary-total">
              <span class="summary-total-label">Estimasi Total:</span>
              <span class="summary-total-value" id="summary-total-estimate" style="font-size: var(--font-size-sm);">Menunggu Penimbangan</span>
            </div>

            <div class="order-notice">
              Catatan: Total biaya akhir akan dihitung setelah pakaian dijemput kurir dan ditimbang oleh petugas laundry.
            </div>

            <button type="submit" id="btn-submit-order" class="btn btn-primary mt-md" style="width: 100%;">
              Konfirmasi &amp; Buat Pesanan
            </button>
          </div>
        </div>

      </div>
    </form>

  </main>

<?php require_once __DIR__ . '/../includes/scripts.php'; ?>
