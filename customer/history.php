<?php
$pageTitle = 'Riwayat Pesanan - Washly Laundry';
$pageDescription = 'Daftar riwayat pesanan pelanggan Washly Laundry.';
$basePrefix = '../';
$extraCss = 'customer.css';
$pageScript = 'customer.js';
$activeNav = 'history';

$statusFilters = [
    'Semua',
    'Menunggu Penyerahan',
    'Diproses',
    'Siap Diambil',
    'Diambil',
];

require_once __DIR__ . '/../includes/head.php';
require_once __DIR__ . '/../includes/customer-header.php';
?>

  <main class="container" style="padding-top: 20px; padding-bottom: 36px;">

    <div class="flex items-center justify-between mb-md flex-wrap gap-sm">
      <div>
        <h2>Riwayat Pesanan</h2>
        <p class="text-sm">Daftar seluruh transaksi pesanan laundry Anda.</p>
      </div>
      <a href="order.php" class="btn btn-primary btn-sm">+ Buat Pesanan Baru</a>
    </div>

    <!-- Filter & Pencarian -->
    <div class="card mb-md">
      <div class="card-body" style="padding: 12px 16px;">
        <div class="flex items-center justify-between flex-wrap gap-sm">
          <div class="flex items-center gap-xs flex-wrap">
            <?php foreach ($statusFilters as $idx => $statusLabel): ?>
            <button type="button" class="btn btn-secondary btn-sm history-filter-btn<?= $idx === 0 ? ' active' : '' ?>" data-status="<?= washly_e($statusLabel) ?>"><?= washly_e($statusLabel) ?></button>
            <?php endforeach; ?>
          </div>

          <div style="min-width: 230px;">
            <input
              type="text"
              id="history-search-input"
              class="form-control"
              placeholder="Cari kode pesanan / layanan..."
            >
          </div>
        </div>
      </div>
    </div>

    <!-- Tabel Transaksi -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Daftar Transaksi</h3>
        <span class="text-xs text-secondary" id="history-total-count">0 Pesanan</span>
      </div>

      <div class="table-container" style="border: none;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Kode Pesanan</th>
              <th>Tanggal</th>
              <th>Layanan</th>
              <th>Berat / Qty</th>
              <th>Total Biaya</th>
              <th>Status</th>
              <th class="text-right">Aksi</th>
            </tr>
          </thead>
          <tbody id="history-orders-tbody">
            <!-- Diisi oleh js/customer.js -->
          </tbody>
        </table>
      </div>
    </div>

  </main>

<?php require_once __DIR__ . '/../includes/scripts.php'; ?>
