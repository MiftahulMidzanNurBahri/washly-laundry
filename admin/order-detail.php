<?php
$requestedOrderId = isset($_GET['id']) ? trim((string) $_GET['id']) : '';
$pageTitle = ($requestedOrderId !== '' ? "Proses {$requestedOrderId} - " : '') . 'Detail & Proses Pesanan - Admin Washly';
$pageDescription = 'Halaman input berat timbangan dan pembaruan status pesanan.';
$basePrefix = '../';
$extraCss = 'admin.css';
$pageScript = 'admin.js';
$activeNav = 'orders';
$topbarTitle = 'Proses Pesanan';
$topbarSubtitle = 'Input berat cucian dan perbarui status';

require_once __DIR__ . '/../includes/head.php';
?>

  <div class="admin-layout sidebar-open">

<?php require_once __DIR__ . '/../includes/admin-sidebar.php'; ?>

    <div class="admin-main">

<?php require_once __DIR__ . '/../includes/admin-topbar.php'; ?>

      <main class="admin-content">

        <div class="mb-md">
          <a href="orders.php" class="text-xs text-link">&larr; Kembali ke Daftar Pesanan</a>
          <div class="flex items-center gap-xs flex-wrap mt-2xs">
            <h2 id="admin-detail-order-id"><?= $requestedOrderId !== '' ? washly_e($requestedOrderId) : 'Memuat...' ?></h2>
            <div id="admin-detail-status-badge"></div>
          </div>
        </div>

        <div class="admin-processing-layout">

          <!-- Kolom Kiri: Data Pesanan & Riwayat -->
          <div>
            <div class="card mb-md">
              <div class="card-header">
                <h3 class="card-title">Data Pesanan</h3>
              </div>
              <div class="card-body">
                <div class="summary-row">
                  <span>Nama Pelanggan:</span>
                  <strong id="admin-detail-customer-name">-</strong>
                </div>
                <div class="summary-row">
                  <span>Nomor WhatsApp:</span>
                  <strong id="admin-detail-customer-phone">-</strong>
                </div>
                <div class="summary-row">
                  <span>Paket Layanan:</span>
                  <strong id="admin-detail-service">-</strong>
                </div>
                <div class="summary-row">
                  <span>Metode Penyerahan:</span>
                  <span id="admin-detail-handover">Penjemputan Kurir</span>
                </div>
                <div class="summary-row">
                  <span>Parfum:</span>
                  <span id="admin-detail-scent">Mengikuti Parfum Laundry</span>
                </div>
                <div class="summary-row">
                  <span>Waktu Dibuat:</span>
                  <span id="admin-detail-created">-</span>
                </div>

                <div class="mt-sm pt-sm" style="border-top: 1px solid var(--color-border-light);">
                  <span class="text-xs text-muted block">Catatan Pelanggan:</span>
                  <p id="admin-detail-notes" class="text-sm mt-2xs">-</p>
                </div>
              </div>
            </div>

            <div class="card">
              <div class="card-header">
                <h3 class="card-title">Riwayat Perubahan Status</h3>
              </div>
              <div class="card-body">
                <div class="timeline" id="admin-timeline-history">
                  <!-- Diisi oleh js/admin.js -->
                </div>
              </div>
            </div>
          </div>

          <!-- Kolom Kanan: Form Input Berat & Status -->
          <div>
            <div class="card">
              <div class="card-header">
                <h3 class="card-title">Form Penimbangan &amp; Status</h3>
              </div>

              <div class="card-body">
                <form id="admin-processing-form">
                  <div class="form-group">
                    <label for="admin-input-actual-weight" class="form-label">
                      Berat Cucian <span class="required">*</span>
                    </label>
                    <div class="weight-input-box">
                      <div class="weight-display-group">
                        <input
                          type="number"
                          id="admin-input-actual-weight"
                          step="0.1"
                          min="0.1"
                          max="200"
                          placeholder="0.0"
                          required
                        >
                        <span class="weight-unit service-unit-label">kg</span>
                      </div>
                    </div>
                  </div>

                  <div class="cost-calculation-panel mb-md">
                    <div class="cost-row">
                      <span>Subtotal:</span>
                      <strong id="admin-calc-subtotal">-</strong>
                    </div>
                    <div class="cost-row total">
                      <span>Total Biaya:</span>
                      <strong id="admin-calc-total">-</strong>
                    </div>
                  </div>

                  <div class="form-group">
                    <label class="form-label">Pilih Status Berikutnya:</label>
                    <div class="status-transition-selector" id="status-transition-options-container">
                      <!-- Diisi oleh js/admin.js -->
                    </div>
                  </div>

                  <div class="form-group">
                    <label for="admin-processing-notes" class="form-label">Catatan Petugas (Opsional)</label>
                    <textarea
                      id="admin-processing-notes"
                      class="form-textarea"
                      rows="2"
                      placeholder="Catatan tambahan dari petugas..."
                    ></textarea>
                  </div>

                  <button type="submit" id="btn-save-admin-processing" class="btn btn-primary" style="width: 100%;">
                    Simpan Perubahan
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>

      </main>

    </div>

  </div>

<?php require_once __DIR__ . '/../includes/scripts.php'; ?>
