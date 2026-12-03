<?php
$pageTitle = 'Dashboard Pelanggan - Washly Laundry';
$pageDescription = 'Dashboard pelanggan Washly Laundry.';
$basePrefix = '../';
$extraCss = 'customer.css';
$pageScript = 'customer.js';
$activeNav = 'dashboard';

require_once __DIR__ . '/../includes/head.php';
require_once __DIR__ . '/../includes/customer-header.php';
?>

  <main class="container" style="padding-top: 20px; padding-bottom: 36px;">

    <!-- Header Dashboard -->
    <section class="welcome-hero">
      <div class="welcome-text">
        <h1>Dashboard Pelanggan</h1>
        <p>Pantau status pesanan cucian Anda atau buat pesanan penjemputan baru.</p>
      </div>
      <div>
        <a href="order.php" class="btn btn-primary">+ Buat Pesanan Baru</a>
      </div>
    </section>

    <!-- Ringkasan Jumlah Pesanan -->
    <section class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">Sedang Diproses</div>
        <div class="stat-value" id="stat-active-count">0</div>
      </div>

      <div class="stat-card">
        <div class="stat-label">Siap Diambil</div>
        <div class="stat-value" id="stat-ready-count">0</div>
      </div>

      <div class="stat-card">
        <div class="stat-label">Pesanan Selesai</div>
        <div class="stat-value" id="stat-completed-count">0</div>
      </div>
    </section>

    <!-- Form Lacak Cepat -->
    <section class="card mb-md">
      <div class="card-body" style="padding: 12px 16px;">
        <form id="tracking-quick-form" class="flex items-center gap-xs flex-wrap">
          <label for="tracking-input-code" class="text-sm font-semibold">Cek Kode Nota:</label>
          <input
            type="text"
            id="tracking-input-code"
            class="form-control"
            placeholder="Contoh: WSH-202610-001"
            required
            style="flex: 1; min-width: 180px; text-transform: uppercase;"
          >
          <button type="submit" class="btn btn-secondary btn-sm">Lacak Pesanan</button>
        </form>
      </div>
    </section>

    <!-- Pesanan Berjalan -->
    <section class="mb-lg">
      <div class="flex items-center justify-between mb-xs">
        <h4>Pesanan Berjalan</h4>
        <a href="history.php" class="text-xs text-link">Lihat Semua Riwayat</a>
      </div>
      <div id="ongoing-order-spotlight">
        <!-- Diisi oleh js/customer.js -->
      </div>
    </section>

    <!-- Tabel Riwayat Terbaru -->
    <section>
      <div class="flex items-center justify-between mb-xs">
        <h4>5 Pesanan Terakhir</h4>
        <a href="history.php" class="text-xs text-link">Selengkapnya</a>
      </div>

      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>Kode Pesanan</th>
              <th>Layanan</th>
              <th>Tanggal</th>
              <th>Berat / Qty</th>
              <th>Total Biaya</th>
              <th>Status</th>
              <th class="text-right">Aksi</th>
            </tr>
          </thead>
          <tbody id="recent-orders-tbody">
            <!-- Diisi oleh js/customer.js -->
          </tbody>
        </table>
      </div>
    </section>

  </main>

<?php require_once __DIR__ . '/../includes/scripts.php'; ?>
