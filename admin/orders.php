<?php
$pageTitle = 'Manajemen Pesanan - Admin Washly';
$pageDescription = 'Daftar seluruh pesanan laundry di panel admin.';
$basePrefix = '../';
$extraCss = 'admin.css';
$pageScript = 'admin.js';
$activeNav = 'orders';
$topbarTitle = 'Manajemen Pesanan';
$topbarSubtitle = 'Kelola penimbangan dan status cucian';

$adminStatusTabs = [
    ['value' => 'Semua',               'label' => 'Semua'],
    ['value' => 'Menunggu Penyerahan', 'label' => 'Menunggu Penyerahan'],
    ['value' => 'Diproses',            'label' => 'Diproses'],
    ['value' => 'Siap Diambil',        'label' => 'Siap Diambil'],
    ['value' => 'Diambil',             'label' => 'Diambil'],
];

$serviceFilterOptions = [
    'Semua'        => 'Semua Layanan',
    'cuci-komplit' => 'Cuci Komplit (Reguler)',
    'cuci-kering'  => 'Cuci Kering Lipat',
    'setrika'      => 'Setrika Uap Saja',
    'express'      => 'Express Wash Kilat',
    'bedcover'     => 'Bed Cover & Selimut',
    'sepatu-tas'   => 'Deep Clean Sepatu & Tas',
];

require_once __DIR__ . '/../includes/head.php';
?>

  <div class="admin-layout sidebar-open">

<?php require_once __DIR__ . '/../includes/admin-sidebar.php'; ?>

    <div class="admin-main">

<?php require_once __DIR__ . '/../includes/admin-topbar.php'; ?>

      <main class="admin-content">

        <!-- Filter & Pencarian -->
        <div class="card mb-md">
          <div class="card-body" style="padding: 12px 16px;">
            <div class="flex items-center justify-between flex-wrap gap-sm">
              <div class="flex items-center gap-xs flex-wrap">
                <?php foreach ($adminStatusTabs as $idx => $tab): ?>
                <button type="button" class="btn btn-secondary btn-sm admin-filter-tab<?= $idx === 0 ? ' active' : '' ?>" data-status="<?= washly_e($tab['value']) ?>"><?= washly_e($tab['label']) ?></button>
                <?php endforeach; ?>
              </div>

              <div class="flex items-center gap-xs flex-wrap">
                <select id="admin-service-filter" class="form-select" style="width: auto;">
                  <?php foreach ($serviceFilterOptions as $val => $label): ?>
                  <option value="<?= washly_e($val) ?>"><?= washly_e($label) ?></option>
                  <?php endforeach; ?>
                </select>

                <input
                  type="text"
                  id="admin-order-search"
                  class="form-control"
                  placeholder="Cari ID / Nama / HP..."
                  style="width: 210px;"
                >
              </div>
            </div>
          </div>
        </div>

        <!-- Tabel Pesanan -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Daftar Pesanan</h3>
            <span class="text-xs text-secondary" id="admin-order-count">0 Pesanan</span>
          </div>

          <div class="table-container" style="border: none;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Kode Pesanan</th>
                  <th>Pelanggan</th>
                  <th>Layanan</th>
                  <th>Tanggal Masuk</th>
                  <th>Berat</th>
                  <th>Total Biaya</th>
                  <th>Status</th>
                  <th class="text-right">Aksi</th>
                </tr>
              </thead>
              <tbody id="admin-orders-tbody">
                <!-- Diisi oleh js/admin.js -->
              </tbody>
            </table>
          </div>
        </div>

      </main>

    </div>

  </div>

<?php require_once __DIR__ . '/../includes/scripts.php'; ?>
