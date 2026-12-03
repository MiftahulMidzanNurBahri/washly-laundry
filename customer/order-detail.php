<?php
$requestedOrderId = isset($_GET['id']) ? trim((string) $_GET['id']) : '';
$pageTitle = ($requestedOrderId !== '' ? "Pesanan {$requestedOrderId} - " : '') . 'Detail Pesanan - Washly Laundry';
$pageDescription = 'Detail dan status pengerjaan pesanan laundry.';
$basePrefix = '../';
$extraCss = 'customer.css';
$pageScript = 'customer.js';
$activeNav = '';

require_once __DIR__ . '/../includes/head.php';
require_once __DIR__ . '/../includes/customer-header.php';
?>

  <main class="container-narrow" style="padding-top: 20px; padding-bottom: 36px;" id="order-detail-container">

    <div class="flex items-center justify-between mb-md flex-wrap gap-xs">
      <div>
        <a href="history.php" class="text-xs text-link">&larr; Kembali ke Riwayat</a>
        <div class="flex items-center gap-xs flex-wrap mt-2xs">
          <h2 id="detail-order-code"><?= $requestedOrderId !== '' ? washly_e($requestedOrderId) : 'Memuat...' ?></h2>
          <div id="detail-status-badge"></div>
        </div>
        <p class="text-xs text-muted mt-2xs">
          Tanggal Pesan: <span id="detail-order-date">-</span>
        </p>
      </div>

      <button type="button" class="btn btn-secondary btn-sm" id="btn-print-order">Cetak Nota</button>
    </div>

    <div class="order-layout">

      <!-- Kotak 1: Status, Data Pesanan & Biaya -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Informasi &amp; Tagihan Pesanan</h3>
        </div>
        <div class="card-body">
          <div class="stepper mb-md" id="detail-stepper">
            <!-- Diisi oleh js/customer.js -->
          </div>

          <div class="summary-row">
            <span>Jenis Layanan:</span>
            <strong id="detail-service-name">-</strong>
          </div>
          <div class="summary-row">
            <span>Nama Pelanggan:</span>
            <strong id="detail-customer-name">-</strong>
          </div>
          <div class="summary-row">
            <span>Nomor Telepon:</span>
            <span id="detail-customer-phone">-</span>
          </div>
          <div class="summary-row">
            <span>Metode Penyerahan:</span>
            <span id="detail-handover-method">-</span>
          </div>
          <div class="summary-row">
            <span>Catatan:</span>
            <span id="detail-order-notes" class="text-secondary">-</span>
          </div>

          <div class="mt-md pt-sm" style="border-top: 1px solid var(--color-border);" id="detail-weight-cost-box">
            <!-- Diisi oleh js/customer.js -->
          </div>

          <p class="text-xs text-muted mt-md">
            Pengambilan Outlet: Jl. Kemang Raya No. 14, Jakarta Selatan (07:00 &ndash; 21:00 WIB). Tunjukkan kode pesanan saat mengambil pakaian.
          </p>
        </div>
      </div>

      <!-- Kotak 2: Riwayat Status -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Riwayat Status Pesanan</h3>
        </div>
        <div class="card-body">
          <div class="timeline" id="detail-timeline-list">
            <!-- Diisi oleh js/customer.js -->
          </div>
        </div>
      </div>

    </div>

  </main>

<?php require_once __DIR__ . '/../includes/scripts.php'; ?>
