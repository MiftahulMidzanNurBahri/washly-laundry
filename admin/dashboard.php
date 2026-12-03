<?php
$pageTitle = 'Dashboard Admin - Washly Laundry';
$pageDescription = 'Halaman dashboard admin Washly Laundry.';
$basePrefix = '../';
$extraCss = 'admin.css';
$pageScript = 'admin.js';
$activeNav = 'dashboard';
$topbarTitle = 'Dashboard Admin';
$topbarSubtitle = 'Ringkasan data pesanan outlet';

require_once __DIR__ . '/../includes/head.php';
?>

  <div class="admin-layout sidebar-open">

<?php require_once __DIR__ . '/../includes/admin-sidebar.php'; ?>

    <div class="admin-main">

<?php require_once __DIR__ . '/../includes/admin-topbar.php'; ?>

      <main class="admin-content">

        <!-- Ringkasan Angka Pesanan -->
        <section class="admin-metrics-grid">
          <div class="admin-metric-card">
            <div class="admin-metric-info">
              <span class="admin-metric-label">Total Pesanan</span>
              <span class="admin-metric-value" id="metric-total-orders">0</span>
            </div>
          </div>

          <div class="admin-metric-card">
            <div class="admin-metric-info">
              <span class="admin-metric-label">Perlu Ditimbang</span>
              <span class="admin-metric-value" id="metric-menunggu-count">0</span>
            </div>
          </div>

          <div class="admin-metric-card">
            <div class="admin-metric-info">
              <span class="admin-metric-label">Sedang Diproses</span>
              <span class="admin-metric-value" id="metric-diproses-count">0</span>
            </div>
          </div>

          <div class="admin-metric-card">
            <div class="admin-metric-info">
              <span class="admin-metric-label">Siap Diambil</span>
              <span class="admin-metric-value" id="metric-siap-count">0</span>
            </div>
          </div>
        </section>

        <!-- Antrean Penimbangan -->
        <section class="card mb-lg">
          <div class="card-header">
            <div>
              <h3 class="card-title">Antrean Penimbangan Pakaian</h3>
              <p class="card-subtitle">Pesanan baru yang belum memiliki data berat cucian</p>
            </div>
          </div>
          <div class="card-body" id="weighing-queue-container">
            <!-- Diisi oleh js/admin.js -->
          </div>
        </section>

        <!-- Tabel Pesanan Terbaru -->
        <section class="card">
          <div class="card-header">
            <h3 class="card-title">Pesanan Masuk Terbaru</h3>
            <a href="orders.php" class="btn btn-outline-primary btn-sm">Semua Pesanan</a>
          </div>
          <div class="table-container" style="border: none;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Kode Pesanan</th>
                  <th>Pelanggan</th>
                  <th>Layanan</th>
                  <th>Berat</th>
                  <th>Total Biaya</th>
                  <th>Status</th>
                  <th class="text-right">Aksi</th>
                </tr>
              </thead>
              <tbody id="admin-recent-orders-tbody">
                <!-- Diisi oleh js/admin.js -->
              </tbody>
            </table>
          </div>
        </section>

      </main>

    </div>

  </div>

<?php require_once __DIR__ . '/../includes/scripts.php'; ?>
